import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  ChevronDown,
  Edit2,
  Loader2,
  LogIn,
  LogOut,
  Plus,
  Save,
  Settings,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { UserRole } from "../backend";
import type {
  ChurchInfo,
  EventItem,
  HeroContent,
  SermonItem,
  ServiceTimeItem,
} from "../contentTypes";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddEvent,
  useAddSermon,
  useAddServiceTime,
  useDeleteEvent,
  useDeleteSermon,
  useDeleteServiceTime,
  useGetAllEvents,
  useGetAllSermons,
  useGetAllServiceTimes,
  useGetChurchInfo,
  useGetHeroContent,
  useGetMyRole,
  useUpdateChurchInfo,
  useUpdateEvent,
  useUpdateHeroContent,
  useUpdateSermon,
  useUpdateServiceTime,
} from "../hooks/useQueries";

const HERO_FIELDS: [string, keyof HeroContent][] = [
  ["Church Name", "churchName"],
  ["Subtitle / Tagline", "subtitle"],
  ["Welcome Text", "welcomeText"],
  ["Primary Button Label", "primaryButton"],
  ["Secondary Button Label", "secondaryButton"],
];

// ─── Hero Tab ────────────────────────────────────────────────────────────────
function HeroTab() {
  const { data } = useGetHeroContent();
  const update = useUpdateHeroContent();
  const [form, setForm] = useState<HeroContent>({
    churchName: "",
    subtitle: "",
    welcomeText: "",
    primaryButton: "",
    secondaryButton: "",
  });

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  async function handleSave() {
    try {
      await update.mutateAsync(form);
      toast.success("Hero content saved!");
    } catch {
      toast.error("Failed to save hero content.");
    }
  }

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-foreground">Hero Section</h3>
      {HERO_FIELDS.map(([label, key]) => (
        <div key={key as string}>
          <Label className="text-sm font-medium mb-1 block">{label}</Label>
          <Input
            value={form[key]}
            onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
            placeholder={label}
            data-ocid="hero_edit.input"
          />
        </div>
      ))}
      <Button
        onClick={handleSave}
        disabled={update.isPending}
        className="bg-gold hover:bg-gold/90 text-white gap-2"
        data-ocid="hero_edit.save_button"
      >
        {update.isPending ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Save className="w-4 h-4" />
        )}
        Save Hero
      </Button>
    </div>
  );
}

// ─── Service Times Tab ────────────────────────────────────────────────────────
function ServiceTimesTab() {
  const { data: items, isLoading } = useGetAllServiceTimes();
  const add = useAddServiceTime();
  const update = useUpdateServiceTime();
  const del = useDeleteServiceTime();
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [editForm, setEditForm] = useState<ServiceTimeItem | null>(null);
  const [newForm, setNewForm] = useState({
    day: "",
    time: "",
    serviceName: "",
    icon: "",
  });

  function startEdit(item: ServiceTimeItem) {
    setEditingId(item.id);
    setEditForm({ ...item });
  }

  async function saveEdit() {
    if (!editForm) return;
    try {
      await update.mutateAsync(editForm);
      toast.success("Service time updated!");
      setEditingId(null);
    } catch {
      toast.error("Failed to update.");
    }
  }

  async function handleAdd() {
    if (!newForm.day || !newForm.time || !newForm.serviceName) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      await add.mutateAsync(newForm);
      toast.success("Service time added!");
      setNewForm({ day: "", time: "", serviceName: "", icon: "" });
    } catch {
      toast.error("Failed to add.");
    }
  }

  async function handleDelete(id: bigint) {
    try {
      await del.mutateAsync(id);
      toast.success("Deleted.");
    } catch {
      toast.error("Failed to delete.");
    }
  }

  return (
    <div className="space-y-6">
      <h3 className="font-semibold text-foreground">Service Times</h3>

      {isLoading ? (
        <div
          className="flex justify-center py-4"
          data-ocid="services_edit.loading_state"
        >
          <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {(items ?? []).map((item) =>
            editingId === item.id && editForm ? (
              <div
                key={String(item.id)}
                className="border border-border rounded-lg p-4 bg-card space-y-3"
              >
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-xs mb-1 block">Day</Label>
                    <Input
                      value={editForm.day}
                      onChange={(e) =>
                        setEditForm((p) =>
                          p ? { ...p, day: e.target.value } : p,
                        )
                      }
                    />
                  </div>
                  <div>
                    <Label className="text-xs mb-1 block">Time</Label>
                    <Input
                      value={editForm.time}
                      onChange={(e) =>
                        setEditForm((p) =>
                          p ? { ...p, time: e.target.value } : p,
                        )
                      }
                    />
                  </div>
                  <div>
                    <Label className="text-xs mb-1 block">Label</Label>
                    <Input
                      value={editForm.serviceName}
                      onChange={(e) =>
                        setEditForm((p) =>
                          p ? { ...p, serviceName: e.target.value } : p,
                        )
                      }
                    />
                  </div>
                  <div>
                    <Label className="text-xs mb-1 block">Icon (emoji)</Label>
                    <Input
                      value={editForm.icon}
                      onChange={(e) =>
                        setEditForm((p) =>
                          p ? { ...p, icon: e.target.value } : p,
                        )
                      }
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={saveEdit}
                    disabled={update.isPending}
                    className="bg-gold hover:bg-gold/90 text-white gap-1.5"
                    data-ocid="services_edit.save_button"
                  >
                    {update.isPending ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Save className="w-3.5 h-3.5" />
                    )}
                    Save
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setEditingId(null)}
                    data-ocid="services_edit.cancel_button"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div
                key={String(item.id)}
                className="flex items-center gap-3 border border-border rounded-lg p-3 bg-card"
              >
                <span className="text-xl">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {item.serviceName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.day} · {item.time}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => startEdit(item)}
                  className="shrink-0"
                  data-ocid="services_edit.edit_button"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDelete(item.id)}
                  disabled={del.isPending}
                  className="text-destructive hover:text-destructive shrink-0"
                  data-ocid="services_edit.delete_button"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            ),
          )}
          {(items ?? []).length === 0 && (
            <p
              className="text-sm text-muted-foreground text-center py-4"
              data-ocid="services_edit.empty_state"
            >
              No service times yet.
            </p>
          )}
        </div>
      )}

      <div className="border border-dashed border-border rounded-lg p-4 space-y-3">
        <p className="text-sm font-medium text-muted-foreground">
          Add New Service Time
        </p>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label className="text-xs mb-1 block">Day</Label>
            <Input
              placeholder="e.g. Sunday"
              value={newForm.day}
              onChange={(e) =>
                setNewForm((p) => ({ ...p, day: e.target.value }))
              }
              data-ocid="services_edit.input"
            />
          </div>
          <div>
            <Label className="text-xs mb-1 block">Time</Label>
            <Input
              placeholder="e.g. 9:00 AM"
              value={newForm.time}
              onChange={(e) =>
                setNewForm((p) => ({ ...p, time: e.target.value }))
              }
              data-ocid="services_edit.input"
            />
          </div>
          <div>
            <Label className="text-xs mb-1 block">Label</Label>
            <Input
              placeholder="e.g. Morning Mass"
              value={newForm.serviceName}
              onChange={(e) =>
                setNewForm((p) => ({ ...p, serviceName: e.target.value }))
              }
              data-ocid="services_edit.input"
            />
          </div>
          <div>
            <Label className="text-xs mb-1 block">Icon (emoji)</Label>
            <Input
              placeholder="e.g. ✝"
              value={newForm.icon}
              onChange={(e) =>
                setNewForm((p) => ({ ...p, icon: e.target.value }))
              }
              data-ocid="services_edit.input"
            />
          </div>
        </div>
        <Button
          size="sm"
          onClick={handleAdd}
          disabled={add.isPending}
          className="gap-1.5 bg-gold hover:bg-gold/90 text-white"
          data-ocid="services_edit.primary_button"
        >
          {add.isPending ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Plus className="w-3.5 h-3.5" />
          )}
          Add Service Time
        </Button>
      </div>
    </div>
  );
}

// ─── Events Tab ───────────────────────────────────────────────────────────────
function EventsTab() {
  const { data: items, isLoading } = useGetAllEvents();
  const add = useAddEvent();
  const update = useUpdateEvent();
  const del = useDeleteEvent();
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [editForm, setEditForm] = useState<EventItem | null>(null);
  const [newForm, setNewForm] = useState({
    month: "",
    day: "",
    title: "",
    timeDesc: "",
  });

  function startEdit(item: EventItem) {
    setEditingId(item.id);
    setEditForm({ ...item });
  }

  async function saveEdit() {
    if (!editForm) return;
    try {
      await update.mutateAsync(editForm);
      toast.success("Event updated!");
      setEditingId(null);
    } catch {
      toast.error("Failed to update.");
    }
  }

  async function handleAdd() {
    if (!newForm.month || !newForm.day || !newForm.title) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      await add.mutateAsync(newForm);
      toast.success("Event added!");
      setNewForm({ month: "", day: "", title: "", timeDesc: "" });
    } catch {
      toast.error("Failed to add.");
    }
  }

  async function handleDelete(id: bigint) {
    try {
      await del.mutateAsync(id);
      toast.success("Deleted.");
    } catch {
      toast.error("Failed to delete.");
    }
  }

  return (
    <div className="space-y-6">
      <h3 className="font-semibold text-foreground">Events</h3>

      {isLoading ? (
        <div
          className="flex justify-center py-4"
          data-ocid="events_edit.loading_state"
        >
          <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {(items ?? []).map((item) =>
            editingId === item.id && editForm ? (
              <div
                key={String(item.id)}
                className="border border-border rounded-lg p-4 bg-card space-y-3"
              >
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-xs mb-1 block">
                      Month (e.g. APR)
                    </Label>
                    <Input
                      value={editForm.month}
                      onChange={(e) =>
                        setEditForm((p) =>
                          p ? { ...p, month: e.target.value } : p,
                        )
                      }
                    />
                  </div>
                  <div>
                    <Label className="text-xs mb-1 block">Day</Label>
                    <Input
                      value={editForm.day}
                      onChange={(e) =>
                        setEditForm((p) =>
                          p ? { ...p, day: e.target.value } : p,
                        )
                      }
                    />
                  </div>
                  <div className="col-span-2">
                    <Label className="text-xs mb-1 block">Title</Label>
                    <Input
                      value={editForm.title}
                      onChange={(e) =>
                        setEditForm((p) =>
                          p ? { ...p, title: e.target.value } : p,
                        )
                      }
                    />
                  </div>
                  <div className="col-span-2">
                    <Label className="text-xs mb-1 block">
                      Time Description
                    </Label>
                    <Input
                      value={editForm.timeDesc}
                      onChange={(e) =>
                        setEditForm((p) =>
                          p ? { ...p, timeDesc: e.target.value } : p,
                        )
                      }
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={saveEdit}
                    disabled={update.isPending}
                    className="bg-gold hover:bg-gold/90 text-white gap-1.5"
                    data-ocid="events_edit.save_button"
                  >
                    {update.isPending ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Save className="w-3.5 h-3.5" />
                    )}
                    Save
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setEditingId(null)}
                    data-ocid="events_edit.cancel_button"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div
                key={String(item.id)}
                className="flex items-center gap-3 border border-border rounded-lg p-3 bg-card"
              >
                <div className="flex flex-col items-center w-12 shrink-0">
                  <p className="text-[10px] font-bold text-gold uppercase">
                    {item.month}
                  </p>
                  <p className="text-lg font-bold text-foreground leading-none">
                    {item.day}
                  </p>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.timeDesc}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => startEdit(item)}
                  className="shrink-0"
                  data-ocid="events_edit.edit_button"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDelete(item.id)}
                  disabled={del.isPending}
                  className="text-destructive hover:text-destructive shrink-0"
                  data-ocid="events_edit.delete_button"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            ),
          )}
          {(items ?? []).length === 0 && (
            <p
              className="text-sm text-muted-foreground text-center py-4"
              data-ocid="events_edit.empty_state"
            >
              No events yet.
            </p>
          )}
        </div>
      )}

      <div className="border border-dashed border-border rounded-lg p-4 space-y-3">
        <p className="text-sm font-medium text-muted-foreground">
          Add New Event
        </p>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label className="text-xs mb-1 block">Month</Label>
            <Input
              placeholder="e.g. APR"
              value={newForm.month}
              onChange={(e) =>
                setNewForm((p) => ({ ...p, month: e.target.value }))
              }
              data-ocid="events_edit.input"
            />
          </div>
          <div>
            <Label className="text-xs mb-1 block">Day</Label>
            <Input
              placeholder="e.g. 15"
              value={newForm.day}
              onChange={(e) =>
                setNewForm((p) => ({ ...p, day: e.target.value }))
              }
              data-ocid="events_edit.input"
            />
          </div>
          <div className="col-span-2">
            <Label className="text-xs mb-1 block">Title</Label>
            <Input
              placeholder="Event Title"
              value={newForm.title}
              onChange={(e) =>
                setNewForm((p) => ({ ...p, title: e.target.value }))
              }
              data-ocid="events_edit.input"
            />
          </div>
          <div className="col-span-2">
            <Label className="text-xs mb-1 block">Time Description</Label>
            <Input
              placeholder="e.g. 10 AM – 2 PM"
              value={newForm.timeDesc}
              onChange={(e) =>
                setNewForm((p) => ({ ...p, timeDesc: e.target.value }))
              }
              data-ocid="events_edit.input"
            />
          </div>
        </div>
        <Button
          size="sm"
          onClick={handleAdd}
          disabled={add.isPending}
          className="gap-1.5 bg-gold hover:bg-gold/90 text-white"
          data-ocid="events_edit.primary_button"
        >
          {add.isPending ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Plus className="w-3.5 h-3.5" />
          )}
          Add Event
        </Button>
      </div>
    </div>
  );
}

// ─── Sermons Tab ──────────────────────────────────────────────────────────────
function SermonsTab() {
  const { data: items, isLoading } = useGetAllSermons();
  const add = useAddSermon();
  const update = useUpdateSermon();
  const del = useDeleteSermon();
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [editForm, setEditForm] = useState<SermonItem | null>(null);
  const [newForm, setNewForm] = useState({
    title: "",
    pastor: "",
    series: "",
    date: "",
  });

  function startEdit(item: SermonItem) {
    setEditingId(item.id);
    setEditForm({ ...item });
  }

  async function saveEdit() {
    if (!editForm) return;
    try {
      await update.mutateAsync(editForm);
      toast.success("Sermon updated!");
      setEditingId(null);
    } catch {
      toast.error("Failed to update.");
    }
  }

  async function handleAdd() {
    if (!newForm.title || !newForm.pastor) {
      toast.error("Please fill in at least title and pastor.");
      return;
    }
    try {
      await add.mutateAsync(newForm);
      toast.success("Sermon added!");
      setNewForm({ title: "", pastor: "", series: "", date: "" });
    } catch {
      toast.error("Failed to add.");
    }
  }

  async function handleDelete(id: bigint) {
    try {
      await del.mutateAsync(id);
      toast.success("Deleted.");
    } catch {
      toast.error("Failed to delete.");
    }
  }

  return (
    <div className="space-y-6">
      <h3 className="font-semibold text-foreground">Sermons</h3>

      {isLoading ? (
        <div
          className="flex justify-center py-4"
          data-ocid="sermons_edit.loading_state"
        >
          <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {(items ?? []).map((item) =>
            editingId === item.id && editForm ? (
              <div
                key={String(item.id)}
                className="border border-border rounded-lg p-4 bg-card space-y-3"
              >
                <div className="grid grid-cols-2 gap-2">
                  <div className="col-span-2">
                    <Label className="text-xs mb-1 block">Title</Label>
                    <Input
                      value={editForm.title}
                      onChange={(e) =>
                        setEditForm((p) =>
                          p ? { ...p, title: e.target.value } : p,
                        )
                      }
                    />
                  </div>
                  <div>
                    <Label className="text-xs mb-1 block">Pastor</Label>
                    <Input
                      value={editForm.pastor}
                      onChange={(e) =>
                        setEditForm((p) =>
                          p ? { ...p, pastor: e.target.value } : p,
                        )
                      }
                    />
                  </div>
                  <div>
                    <Label className="text-xs mb-1 block">Series</Label>
                    <Input
                      value={editForm.series}
                      onChange={(e) =>
                        setEditForm((p) =>
                          p ? { ...p, series: e.target.value } : p,
                        )
                      }
                    />
                  </div>
                  <div className="col-span-2">
                    <Label className="text-xs mb-1 block">Date</Label>
                    <Input
                      value={editForm.date}
                      onChange={(e) =>
                        setEditForm((p) =>
                          p ? { ...p, date: e.target.value } : p,
                        )
                      }
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={saveEdit}
                    disabled={update.isPending}
                    className="bg-gold hover:bg-gold/90 text-white gap-1.5"
                    data-ocid="sermons_edit.save_button"
                  >
                    {update.isPending ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Save className="w-3.5 h-3.5" />
                    )}
                    Save
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setEditingId(null)}
                    data-ocid="sermons_edit.cancel_button"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div
                key={String(item.id)}
                className="flex items-center gap-3 border border-border rounded-lg p-3 bg-card"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.pastor} · {item.series} · {item.date}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => startEdit(item)}
                  className="shrink-0"
                  data-ocid="sermons_edit.edit_button"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDelete(item.id)}
                  disabled={del.isPending}
                  className="text-destructive hover:text-destructive shrink-0"
                  data-ocid="sermons_edit.delete_button"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            ),
          )}
          {(items ?? []).length === 0 && (
            <p
              className="text-sm text-muted-foreground text-center py-4"
              data-ocid="sermons_edit.empty_state"
            >
              No sermons yet.
            </p>
          )}
        </div>
      )}

      <div className="border border-dashed border-border rounded-lg p-4 space-y-3">
        <p className="text-sm font-medium text-muted-foreground">
          Add New Sermon
        </p>
        <div className="grid grid-cols-2 gap-2">
          <div className="col-span-2">
            <Label className="text-xs mb-1 block">Title</Label>
            <Input
              placeholder="Sermon Title"
              value={newForm.title}
              onChange={(e) =>
                setNewForm((p) => ({ ...p, title: e.target.value }))
              }
              data-ocid="sermons_edit.input"
            />
          </div>
          <div>
            <Label className="text-xs mb-1 block">Pastor</Label>
            <Input
              placeholder="Pastor Name"
              value={newForm.pastor}
              onChange={(e) =>
                setNewForm((p) => ({ ...p, pastor: e.target.value }))
              }
              data-ocid="sermons_edit.input"
            />
          </div>
          <div>
            <Label className="text-xs mb-1 block">Series</Label>
            <Input
              placeholder="Series Name"
              value={newForm.series}
              onChange={(e) =>
                setNewForm((p) => ({ ...p, series: e.target.value }))
              }
              data-ocid="sermons_edit.input"
            />
          </div>
          <div className="col-span-2">
            <Label className="text-xs mb-1 block">Date</Label>
            <Input
              placeholder="e.g. March 26, 2026"
              value={newForm.date}
              onChange={(e) =>
                setNewForm((p) => ({ ...p, date: e.target.value }))
              }
              data-ocid="sermons_edit.input"
            />
          </div>
        </div>
        <Button
          size="sm"
          onClick={handleAdd}
          disabled={add.isPending}
          className="gap-1.5 bg-gold hover:bg-gold/90 text-white"
          data-ocid="sermons_edit.primary_button"
        >
          {add.isPending ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Plus className="w-3.5 h-3.5" />
          )}
          Add Sermon
        </Button>
      </div>
    </div>
  );
}

// ─── Church Info Tab ──────────────────────────────────────────────────────────
function ChurchInfoTab() {
  const { data } = useGetChurchInfo();
  const update = useUpdateChurchInfo();
  const [form, setForm] = useState<ChurchInfo>({
    addressLine1: "",
    addressLine2: "",
    phone: "",
    email: "",
    aboutText: "",
  });

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  async function handleSave() {
    try {
      await update.mutateAsync(form);
      toast.success("Church info saved!");
    } catch {
      toast.error("Failed to save church info.");
    }
  }

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-foreground">Church Info</h3>
      <div>
        <Label className="text-sm font-medium mb-1 block">Address Line 1</Label>
        <Input
          value={form.addressLine1}
          onChange={(e) =>
            setForm((p) => ({ ...p, addressLine1: e.target.value }))
          }
          placeholder="Street address"
          data-ocid="church_edit.input"
        />
      </div>
      <div>
        <Label className="text-sm font-medium mb-1 block">Address Line 2</Label>
        <Input
          value={form.addressLine2}
          onChange={(e) =>
            setForm((p) => ({ ...p, addressLine2: e.target.value }))
          }
          placeholder="City, State ZIP"
          data-ocid="church_edit.input"
        />
      </div>
      <div>
        <Label className="text-sm font-medium mb-1 block">Phone</Label>
        <Input
          value={form.phone}
          onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
          placeholder="Phone number"
          data-ocid="church_edit.input"
        />
      </div>
      <div>
        <Label className="text-sm font-medium mb-1 block">Email</Label>
        <Input
          type="email"
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          placeholder="contact@church.org"
          data-ocid="church_edit.input"
        />
      </div>
      <div>
        <Label className="text-sm font-medium mb-1 block">About Text</Label>
        <Textarea
          value={form.aboutText}
          onChange={(e) =>
            setForm((p) => ({ ...p, aboutText: e.target.value }))
          }
          placeholder="Describe your church..."
          rows={4}
          data-ocid="church_edit.textarea"
        />
      </div>
      <Button
        onClick={handleSave}
        disabled={update.isPending}
        className="bg-gold hover:bg-gold/90 text-white gap-2"
        data-ocid="church_edit.save_button"
      >
        {update.isPending ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Save className="w-4 h-4" />
        )}
        Save Church Info
      </Button>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AdminContent() {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const isLoggedIn = !!identity;
  const isLoggingIn = loginStatus === "logging-in";
  const { data: myRole, isLoading: roleLoading } = useGetMyRole();
  const isAdmin = myRole === UserRole.admin;
  const [open, setOpen] = useState(false);

  return (
    <section className="bg-secondary/20 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <Collapsible open={open} onOpenChange={setOpen}>
          <CollapsibleTrigger
            className="w-full flex items-center justify-between py-5 group"
            data-ocid="content_admin.panel"
          >
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
              <Settings className="w-4 h-4" />
              <span>Content Manager</span>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </CollapsibleTrigger>

          <CollapsibleContent>
            <div className="pb-10">
              {!isLoggedIn ? (
                <div className="flex flex-col items-center py-8 gap-4">
                  <p className="text-sm text-muted-foreground text-center">
                    Sign in to manage website content.
                  </p>
                  <Button
                    onClick={() => login()}
                    disabled={isLoggingIn}
                    className="bg-gold hover:bg-gold/90 text-white gap-2"
                    data-ocid="content_admin.primary_button"
                  >
                    {isLoggingIn ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <LogIn className="w-4 h-4" />
                    )}
                    {isLoggingIn ? "Signing in…" : "Sign In"}
                  </Button>
                </div>
              ) : roleLoading ? (
                <div
                  className="py-8 flex justify-center"
                  data-ocid="content_admin.loading_state"
                >
                  <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                </div>
              ) : !isAdmin ? (
                <div
                  className="flex flex-col items-center py-8 gap-4"
                  data-ocid="content_admin.error_state"
                >
                  <p className="text-sm text-muted-foreground">
                    You are not authorized to manage content.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => clear()}
                    className="gap-2"
                    data-ocid="content_admin.secondary_button"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-bold text-foreground">
                      Content Manager
                    </h2>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => clear()}
                      className="gap-1.5 text-muted-foreground"
                      data-ocid="content_admin.secondary_button"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Sign Out
                    </Button>
                  </div>

                  <Tabs defaultValue="hero" className="w-full">
                    <TabsList className="flex flex-wrap h-auto gap-1 mb-6">
                      <TabsTrigger value="hero" data-ocid="content_admin.tab">
                        Hero
                      </TabsTrigger>
                      <TabsTrigger
                        value="services"
                        data-ocid="content_admin.tab"
                      >
                        Service Times
                      </TabsTrigger>
                      <TabsTrigger value="events" data-ocid="content_admin.tab">
                        Events
                      </TabsTrigger>
                      <TabsTrigger
                        value="sermons"
                        data-ocid="content_admin.tab"
                      >
                        Sermons
                      </TabsTrigger>
                      <TabsTrigger value="church" data-ocid="content_admin.tab">
                        Church Info
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="hero">
                      <div className="bg-card rounded-xl border border-border p-6">
                        <HeroTab />
                      </div>
                    </TabsContent>
                    <TabsContent value="services">
                      <div className="bg-card rounded-xl border border-border p-6">
                        <ServiceTimesTab />
                      </div>
                    </TabsContent>
                    <TabsContent value="events">
                      <div className="bg-card rounded-xl border border-border p-6">
                        <EventsTab />
                      </div>
                    </TabsContent>
                    <TabsContent value="sermons">
                      <div className="bg-card rounded-xl border border-border p-6">
                        <SermonsTab />
                      </div>
                    </TabsContent>
                    <TabsContent value="church">
                      <div className="bg-card rounded-xl border border-border p-6">
                        <ChurchInfoTab />
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              )}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </section>
  );
}
