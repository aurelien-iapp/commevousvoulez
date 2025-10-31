"use client";

import { useEffect, useState } from "react";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";

interface Child {
  id: string;
  name: string;
  birth_date: string | null;
  color: string;
}

const colors = [
  "#8b5cf6", // violet
  "#a855f7", // purple
  "#ec4899", // pink
  "#f43f5e", // rose
  "#f97316", // orange
  "#eab308", // yellow
  "#22c55e", // green
  "#14b8a6", // teal
  "#06b6d4", // cyan
  "#3b82f6", // blue
];

export default function ChildrenPage() {
  const [children, setChildren] = useState<Child[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingChild, setEditingChild] = useState<Child | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    birth_date: "",
    color: colors[0],
  });
  const supabase = createClient();

  useEffect(() => {
    loadChildren();
  }, []);

  async function loadChildren() {
    setLoading(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data: relationships } = await supabase
      .from("family_relationships")
      .select("*, children(*)")
      .eq("parent_id", user.id);

    if (relationships) {
      setChildren(relationships.map((rel) => rel.children));
    }
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    if (editingChild) {
      // Update existing child
      await supabase
        .from("children")
        .update({
          name: formData.name,
          birth_date: formData.birth_date || null,
          color: formData.color,
        })
        .eq("id", editingChild.id);
    } else {
      // Create new child
      const { data: newChild } = await supabase
        .from("children")
        .insert({
          name: formData.name,
          birth_date: formData.birth_date || null,
          color: formData.color,
        })
        .select()
        .single();

      if (newChild) {
        // Create relationship
        await supabase.from("family_relationships").insert({
          parent_id: user.id,
          child_id: newChild.id,
          role: "parent",
        });
      }
    }

    setFormData({ name: "", birth_date: "", color: colors[0] });
    setShowAddForm(false);
    setEditingChild(null);
    loadChildren();
  }

  async function handleDelete(childId: string) {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet enfant ?")) return;

    await supabase.from("children").delete().eq("id", childId);
    loadChildren();
  }

  function startEdit(child: Child) {
    setEditingChild(child);
    setFormData({
      name: child.name,
      birth_date: child.birth_date || "",
      color: child.color,
    });
    setShowAddForm(true);
  }

  function cancelForm() {
    setFormData({ name: "", birth_date: "", color: colors[0] });
    setShowAddForm(false);
    setEditingChild(null);
  }

  if (loading) {
    return <div>Chargement...</div>;
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Mes enfants</h1>
          <p className="text-slate-600 mt-2">
            Gérez les informations de vos enfants
          </p>
        </div>
        {!showAddForm && (
          <Button
            onClick={() => setShowAddForm(true)}
            className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
          >
            <Plus className="w-5 h-5 mr-2" />
            Ajouter un enfant
          </Button>
        )}
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <Card className="border-2 border-violet-200">
          <CardHeader>
            <CardTitle>
              {editingChild ? "Modifier l'enfant" : "Ajouter un enfant"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Prénom</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Emma"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="birth_date">Date de naissance (optionnel)</Label>
                <Input
                  id="birth_date"
                  type="date"
                  value={formData.birth_date}
                  onChange={(e) =>
                    setFormData({ ...formData, birth_date: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Couleur</Label>
                <div className="flex gap-2 flex-wrap">
                  {colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setFormData({ ...formData, color })}
                      className={`w-10 h-10 rounded-lg transition-transform ${
                        formData.color === color
                          ? "ring-2 ring-offset-2 ring-slate-900 scale-110"
                          : "hover:scale-105"
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button type="submit" className="bg-gradient-to-r from-violet-600 to-purple-600">
                  {editingChild ? "Mettre à jour" : "Ajouter"}
                </Button>
                <Button type="button" variant="outline" onClick={cancelForm}>
                  Annuler
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Children List */}
      <div className="grid md:grid-cols-2 gap-6">
        {children.map((child) => (
          <Card key={child.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-xl"
                  style={{ backgroundColor: child.color }}
                >
                  {child.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-900">
                    {child.name}
                  </h3>
                  {child.birth_date && (
                    <p className="text-sm text-slate-600 mt-1">
                      Né(e) le{" "}
                      {new Date(child.birth_date).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => startEdit(child)}
                    className="text-violet-600 hover:text-violet-700 hover:bg-violet-50"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(child.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {children.length === 0 && !showAddForm && (
        <Card className="border-2 border-dashed border-slate-200">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center mb-4">
              <Plus className="w-8 h-8 text-violet-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Aucun enfant ajouté
            </h3>
            <p className="text-slate-600 mb-6 max-w-md">
              Commencez par ajouter vos enfants pour organiser leur planning
            </p>
            <Button
              onClick={() => setShowAddForm(true)}
              className="bg-gradient-to-r from-violet-600 to-purple-600"
            >
              <Plus className="w-5 h-5 mr-2" />
              Ajouter mon premier enfant
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

