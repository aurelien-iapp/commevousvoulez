import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Calendar, Users, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = await createClient();
  
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch user's children
  const { data: relationships } = await supabase
    .from("family_relationships")
    .select("*, children(*)")
    .eq("parent_id", user.id);

  const children = relationships?.map((rel) => rel.children) || [];

  // Fetch upcoming events
  const today = new Date().toISOString();
  const { data: events } = await supabase
    .from("events")
    .select("*, children(name, color)")
    .gte("start_date", today)
    .order("start_date", { ascending: true })
    .limit(5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Bonjour, {user.user_metadata?.full_name || ""}
        </h1>
        <p className="text-slate-600 mt-2">
          Voici un aperçu de votre planning familial
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">
              Enfants
            </CardTitle>
            <Users className="w-5 h-5 text-violet-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">
              {children.length}
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Inscrits dans votre famille
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">
              Événements à venir
            </CardTitle>
            <Calendar className="w-5 h-5 text-violet-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">
              {events?.length || 0}
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Dans les prochains jours
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">
              Prochain événement
            </CardTitle>
            <Clock className="w-5 h-5 text-violet-600" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-slate-900">
              {events && events.length > 0
                ? new Date(events[0].start_date).toLocaleDateString("fr-FR", {
                    day: "numeric",
                    month: "short",
                  })
                : "Aucun"}
            </div>
            <p className="text-xs text-slate-500 mt-2">
              {events && events.length > 0 ? events[0].title : "Pas d'événement prévu"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Actions rapides</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <Button
              className="h-auto flex-col items-start p-4 bg-gradient-to-br from-violet-50 to-purple-50 text-violet-700 hover:from-violet-100 hover:to-purple-100 border border-violet-200"
              asChild
            >
              <Link href="/calendar">
                <Calendar className="w-6 h-6 mb-2" />
                <span className="font-semibold">Voir le calendrier</span>
                <span className="text-xs text-violet-600 mt-1">
                  Consultez tous vos événements
                </span>
              </Link>
            </Button>

            <Button
              className="h-auto flex-col items-start p-4 bg-gradient-to-br from-purple-50 to-pink-50 text-purple-700 hover:from-purple-100 hover:to-pink-100 border border-purple-200"
              asChild
            >
              <Link href="/children">
                <Users className="w-6 h-6 mb-2" />
                <span className="font-semibold">Gérer les enfants</span>
                <span className="text-xs text-purple-600 mt-1">
                  Ajouter ou modifier
                </span>
              </Link>
            </Button>

            <Button
              className="h-auto flex-col items-start p-4 bg-gradient-to-br from-pink-50 to-rose-50 text-pink-700 hover:from-pink-100 hover:to-rose-100 border border-pink-200"
              asChild
            >
              <Link href="/settings">
                <Clock className="w-6 h-6 mb-2" />
                <span className="font-semibold">Inviter un coparent</span>
                <span className="text-xs text-pink-600 mt-1">
                  Partager le planning
                </span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Events */}
      {events && events.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Événements à venir</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="flex items-start gap-4 p-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors"
                >
                  <div
                    className="w-3 h-3 rounded-full mt-1.5"
                    style={{ backgroundColor: event.children?.color || "#8b5cf6" }}
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900">{event.title}</h4>
                    <p className="text-sm text-slate-600">
                      {event.children?.name}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {new Date(event.start_date).toLocaleDateString("fr-FR", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Welcome message if no children */}
      {children.length === 0 && (
        <Card className="border-2 border-dashed border-violet-200 bg-gradient-to-br from-violet-50 to-purple-50">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <Users className="w-16 h-16 text-violet-600 mb-4" />
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Bienvenue sur CoParent !
            </h3>
            <p className="text-slate-600 mb-6 max-w-md">
              Commencez par ajouter vos enfants pour créer votre planning familial
            </p>
            <Button
              className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
              asChild
            >
              <Link href="/children">Ajouter un enfant</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

