"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Edit2, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek, parseISO } from "date-fns";
import { fr } from "date-fns/locale";

interface Child {
  id: string;
  name: string;
  color: string;
}

interface Event {
  id: string;
  title: string;
  description: string | null;
  start_date: string;
  end_date: string;
  location: string | null;
  child_id: string;
  children?: Child;
}

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [children, setChildren] = useState<Child[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [selectedChildFilter, setSelectedChildFilter] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    start_date: "",
    start_time: "",
    end_date: "",
    end_time: "",
    location: "",
    child_id: "",
  });
  const supabase = createClient();

  useEffect(() => {
    loadChildren();
    loadEvents();

    // Subscribe to realtime changes
    const channel = supabase
      .channel("events_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "events" },
        () => {
          loadEvents();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentMonth]);

  async function loadChildren() {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { data: relationships } = await supabase
      .from("family_relationships")
      .select("*, children(*)")
      .eq("parent_id", user.id);

    if (relationships) {
      const childrenData = relationships.map((rel) => rel.children);
      setChildren(childrenData);
      if (childrenData.length > 0 && !formData.child_id) {
        setFormData((prev) => ({ ...prev, child_id: childrenData[0].id }));
      }
    }
  }

  async function loadEvents() {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);

    const { data } = await supabase
      .from("events")
      .select("*, children(id, name, color)")
      .gte("start_date", start.toISOString())
      .lte("start_date", end.toISOString())
      .order("start_date", { ascending: true });

    if (data) {
      setEvents(data);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const startDateTime = new Date(
      `${formData.start_date}T${formData.start_time}:00`
    );
    const endDateTime = new Date(`${formData.end_date}T${formData.end_time}:00`);

    const eventData = {
      title: formData.title,
      description: formData.description || null,
      start_date: startDateTime.toISOString(),
      end_date: endDateTime.toISOString(),
      location: formData.location || null,
      child_id: formData.child_id,
      created_by: user.id,
    };

    if (editingEvent) {
      await supabase.from("events").update(eventData).eq("id", editingEvent.id);
    } else {
      await supabase.from("events").insert(eventData);
    }

    resetForm();
    loadEvents();
  }

  async function handleDelete(eventId: string) {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet événement ?")) return;
    await supabase.from("events").delete().eq("id", eventId);
    loadEvents();
  }

  function resetForm() {
    setFormData({
      title: "",
      description: "",
      start_date: "",
      start_time: "",
      end_date: "",
      end_time: "",
      location: "",
      child_id: children[0]?.id || "",
    });
    setShowEventForm(false);
    setEditingEvent(null);
    setSelectedDate(null);
  }

  function openAddEventForm(date: Date) {
    setSelectedDate(date);
    const dateStr = format(date, "yyyy-MM-dd");
    setFormData({
      ...formData,
      start_date: dateStr,
      end_date: dateStr,
      start_time: "09:00",
      end_time: "10:00",
    });
    setShowEventForm(true);
  }

  function startEdit(event: Event) {
    setEditingEvent(event);
    const startDate = parseISO(event.start_date);
    const endDate = parseISO(event.end_date);
    setFormData({
      title: event.title,
      description: event.description || "",
      start_date: format(startDate, "yyyy-MM-dd"),
      start_time: format(startDate, "HH:mm"),
      end_date: format(endDate, "yyyy-MM-dd"),
      end_time: format(endDate, "HH:mm"),
      location: event.location || "",
      child_id: event.child_id,
    });
    setShowEventForm(true);
  }

  // Calendar grid generation
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart, { locale: fr });
  const calendarEnd = endOfWeek(monthEnd, { locale: fr });
  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  const filteredEvents = selectedChildFilter
    ? events.filter((e) => e.child_id === selectedChildFilter)
    : events;

  function getEventsForDay(date: Date) {
    return filteredEvents.filter((event) =>
      isSameDay(parseISO(event.start_date), date)
    );
  }

  if (children.length === 0) {
    return (
      <div className="max-w-4xl">
        <Card className="border-2 border-dashed border-violet-200 bg-gradient-to-br from-violet-50 to-purple-50">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              Aucun enfant trouvé
            </h3>
            <p className="text-slate-600 mb-6 max-w-md">
              Ajoutez d'abord vos enfants pour commencer à planifier des activités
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
    <div className="space-y-6 max-w-7xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Calendrier</h1>
          <p className="text-slate-600 mt-2">Gérez les activités de vos enfants</p>
        </div>
        <Button
          onClick={() => openAddEventForm(new Date())}
          className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
        >
          <Plus className="w-5 h-5 mr-2" />
          Ajouter un événement
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        <Button
          variant={selectedChildFilter === null ? "default" : "outline"}
          onClick={() => setSelectedChildFilter(null)}
          className={selectedChildFilter === null ? "bg-gradient-to-r from-violet-600 to-purple-600" : ""}
        >
          Tous
        </Button>
        {children.map((child) => (
          <Button
            key={child.id}
            variant={selectedChildFilter === child.id ? "default" : "outline"}
            onClick={() => setSelectedChildFilter(child.id)}
            className={selectedChildFilter === child.id ? "bg-gradient-to-r from-violet-600 to-purple-600" : ""}
            style={
              selectedChildFilter === child.id
                ? { backgroundColor: child.color, borderColor: child.color }
                : {}
            }
          >
            {child.name}
          </Button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>
                {format(currentMonth, "MMMM yyyy", { locale: fr })}
              </CardTitle>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"].map((day) => (
                <div
                  key={day}
                  className="text-center text-sm font-medium text-slate-600 py-2"
                >
                  {day}
                </div>
              ))}
              {calendarDays.map((day, index) => {
                const dayEvents = getEventsForDay(day);
                const isCurrentMonth = isSameMonth(day, currentMonth);
                const isToday = isSameDay(day, new Date());

                return (
                  <div
                    key={index}
                    onClick={() => isCurrentMonth && openAddEventForm(day)}
                    className={`min-h-20 p-2 rounded-lg border cursor-pointer transition-colors ${
                      isToday
                        ? "border-violet-500 bg-violet-50"
                        : isCurrentMonth
                        ? "border-slate-200 hover:bg-slate-50"
                        : "border-slate-100 bg-slate-50 text-slate-400"
                    }`}
                  >
                    <div className="text-sm font-medium mb-1">
                      {format(day, "d")}
                    </div>
                    <div className="space-y-1">
                      {dayEvents.slice(0, 2).map((event) => (
                        <div
                          key={event.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            startEdit(event);
                          }}
                          className="text-xs px-1 py-0.5 rounded truncate"
                          style={{
                            backgroundColor: event.children?.color + "20",
                            color: event.children?.color,
                          }}
                        >
                          {event.title}
                        </div>
                      ))}
                      {dayEvents.length > 2 && (
                        <div className="text-xs text-slate-500">
                          +{dayEvents.length - 2} autre(s)
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Event Form or Events List */}
        <div>
          {showEventForm ? (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    {editingEvent ? "Modifier" : "Nouvel"} événement
                  </CardTitle>
                  <Button variant="ghost" size="icon" onClick={resetForm}>
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Titre</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="child">Enfant</Label>
                    <select
                      id="child"
                      value={formData.child_id}
                      onChange={(e) =>
                        setFormData({ ...formData, child_id: e.target.value })
                      }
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

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="start_date">Date début</Label>
                      <Input
                        id="start_date"
                        type="date"
                        value={formData.start_date}
                        onChange={(e) =>
                          setFormData({ ...formData, start_date: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="start_time">Heure</Label>
                      <Input
                        id="start_time"
                        type="time"
                        value={formData.start_time}
                        onChange={(e) =>
                          setFormData({ ...formData, start_time: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="end_date">Date fin</Label>
                      <Input
                        id="end_date"
                        type="date"
                        value={formData.end_date}
                        onChange={(e) =>
                          setFormData({ ...formData, end_date: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="end_time">Heure</Label>
                      <Input
                        id="end_time"
                        type="time"
                        value={formData.end_time}
                        onChange={(e) =>
                          setFormData({ ...formData, end_time: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Lieu (optionnel)</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Notes (optionnel)</Label>
                    <textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      className="w-full min-h-20 rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-violet-600 to-purple-600"
                    >
                      {editingEvent ? "Mettre à jour" : "Créer"}
                    </Button>
                    {editingEvent && (
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={() => handleDelete(editingEvent.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Événements à venir</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {filteredEvents.slice(0, 10).map((event) => (
                    <div
                      key={event.id}
                      onClick={() => startEdit(event)}
                      className="p-3 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="w-3 h-3 rounded-full mt-1"
                          style={{ backgroundColor: event.children?.color }}
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm text-slate-900 truncate">
                            {event.title}
                          </h4>
                          <p className="text-xs text-slate-600">
                            {event.children?.name}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            {format(parseISO(event.start_date), "dd/MM à HH:mm", {
                              locale: fr,
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {filteredEvents.length === 0 && (
                    <p className="text-sm text-slate-500 text-center py-8">
                      Aucun événement ce mois-ci
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

