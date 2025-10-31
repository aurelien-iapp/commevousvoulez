"use client";

import { useEffect, useState } from "react";
import { Mail, UserPlus, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";

interface Child {
  id: string;
  name: string;
  color: string;
}

interface Invitation {
  id: string;
  inviter_id: string;
  invitee_email: string;
  child_id: string;
  status: string;
  created_at: string;
  children: Child;
}

export default function SettingsPage() {
  const [children, setChildren] = useState<Child[]>([]);
  const [sentInvitations, setSentInvitations] = useState<Invitation[]>([]);
  const [receivedInvitations, setReceivedInvitations] = useState<Invitation[]>([]);
  const [inviteEmail, setInviteEmail] = useState("");
  const [selectedChild, setSelectedChild] = useState("");
  const [user, setUser] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser();

    if (!currentUser) return;
    setUser(currentUser);

    // Load children
    const { data: relationships } = await supabase
      .from("family_relationships")
      .select("*, children(*)")
      .eq("parent_id", currentUser.id);

    if (relationships) {
      const childrenData = relationships.map((rel) => rel.children);
      setChildren(childrenData);
      if (childrenData.length > 0 && !selectedChild) {
        setSelectedChild(childrenData[0].id);
      }
    }

    // Load sent invitations
    const { data: sent } = await supabase
      .from("invitations")
      .select("*, children(*)")
      .eq("inviter_id", currentUser.id);

    if (sent) setSentInvitations(sent);

    // Load received invitations
    const { data: received } = await supabase
      .from("invitations")
      .select("*, children(*)")
      .eq("invitee_email", currentUser.email)
      .eq("status", "pending");

    if (received) setReceivedInvitations(received);
  }

  async function handleSendInvitation(e: React.FormEvent) {
    e.preventDefault();

    if (!user) return;

    const { error } = await supabase.from("invitations").insert({
      inviter_id: user.id,
      invitee_email: inviteEmail,
      child_id: selectedChild,
      status: "pending",
    });

    if (!error) {
      setInviteEmail("");
      loadData();
    }
  }

  async function handleAcceptInvitation(invitationId: string, childId: string) {
    if (!user) return;

    // Create relationship
    await supabase.from("family_relationships").insert({
      parent_id: user.id,
      child_id: childId,
      role: "coparent",
    });

    // Update invitation status
    await supabase
      .from("invitations")
      .update({ status: "accepted" })
      .eq("id", invitationId);

    loadData();
  }

  async function handleDeclineInvitation(invitationId: string) {
    await supabase
      .from("invitations")
      .update({ status: "declined" })
      .eq("id", invitationId);

    loadData();
  }

  if (children.length === 0) {
    return (
      <div className="max-w-4xl">
        <Card className="border-2 border-dashed border-violet-200 bg-gradient-to-br from-violet-50 to-purple-50">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Ajoutez d'abord vos enfants
            </h3>
            <p className="text-slate-600 mb-6 max-w-md">
              Vous devez ajouter vos enfants avant d'inviter un coparent
            </p>
            <Button
              className="bg-gradient-to-r from-violet-600 to-purple-600"
              onClick={() => (window.location.href = "/children")}
            >
              Ajouter un enfant
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Paramètres</h1>
        <p className="text-slate-600 mt-2">
          Gérez les invitations et les paramètres de votre compte
        </p>
      </div>

      {/* Received Invitations */}
      {receivedInvitations.length > 0 && (
        <Card className="border-2 border-violet-200">
          <CardHeader>
            <CardTitle>Invitations reçues</CardTitle>
            <CardDescription>
              Vous avez des invitations en attente
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {receivedInvitations.map((invitation) => (
                <div
                  key={invitation.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-violet-50 border border-violet-200"
                >
                  <div>
                    <p className="font-semibold text-slate-900">
                      Invitation pour {invitation.children.name}
                    </p>
                    <p className="text-sm text-slate-600">
                      Envoyée le{" "}
                      {new Date(invitation.created_at).toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() =>
                        handleAcceptInvitation(invitation.id, invitation.child_id)
                      }
                    >
                      <Check className="w-4 h-4 mr-1" />
                      Accepter
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDeclineInvitation(invitation.id)}
                    >
                      <X className="w-4 h-4 mr-1" />
                      Refuser
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Send Invitation */}
      <Card>
        <CardHeader>
          <CardTitle>Inviter un coparent</CardTitle>
          <CardDescription>
            Partagez le planning d'un enfant avec l'autre parent
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSendInvitation} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="child">Enfant</Label>
              <select
                id="child"
                value={selectedChild}
                onChange={(e) => setSelectedChild(e.target.value)}
                className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm"
                required
              >
                {children.map((child) => (
                  <option key={child.id} value={child.id}>
                    {child.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email du coparent</Label>
              <Input
                id="email"
                type="email"
                placeholder="coparent@example.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
            >
              <Mail className="w-4 h-4 mr-2" />
              Envoyer l'invitation
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Sent Invitations */}
      {sentInvitations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Invitations envoyées</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sentInvitations.map((invitation) => (
                <div
                  key={invitation.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-slate-200"
                >
                  <div>
                    <p className="font-medium text-slate-900">
                      {invitation.invitee_email}
                    </p>
                    <p className="text-sm text-slate-600">
                      Pour {invitation.children.name}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      invitation.status === "accepted"
                        ? "bg-green-100 text-green-700"
                        : invitation.status === "declined"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {invitation.status === "accepted"
                      ? "Acceptée"
                      : invitation.status === "declined"
                      ? "Refusée"
                      : "En attente"}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* User Profile */}
      {user && (
        <Card>
          <CardHeader>
            <CardTitle>Profil</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label>Nom</Label>
                <p className="text-slate-900 mt-1">
                  {user.user_metadata?.full_name || "Non renseigné"}
                </p>
              </div>
              <div>
                <Label>Email</Label>
                <p className="text-slate-900 mt-1">{user.email}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

