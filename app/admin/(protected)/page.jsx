
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/client";
import {
  Megaphone,
  CalendarDays,
  Images,
  Trash2,
  LogOut,
  Plus,
  Upload,
  Loader2,
} from "lucide-react";

export default function AdminDashboard() {
  const [supabase] = useState(() => createClient());
  const [section, setSection] = useState("announcements");
  const [announcements, setAnnouncements] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("announcement");
  const [eventDate, setEventDate] = useState("");
  const [image, setImage] = useState(null);

  const [photoTitle, setPhotoTitle] = useState("");
  const [photoFile, setPhotoFile] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);

    const [announcementsResult, photosResult] = await Promise.all([
      supabase
        .from("announcements")
        .select("*")
        .order("created_at", { ascending: false }),

      supabase
        .from("gallery_photos")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);

    if (announcementsResult.error || photosResult.error) {
      setMessage(
        announcementsResult.error?.message ||
        photosResult.error?.message ||
        "Σφάλμα φόρτωσης."
      );
    } else {
      setAnnouncements(announcementsResult.data || []);
      setPhotos(photosResult.data || []);
    }

    setLoading(false);
  }

  async function uploadImage(file) {
    if (!file) return null;

    const extension = file.name.split(".").pop();
    const path = `${crypto.randomUUID()}.${extension}`;

    const { error } = await supabase.storage
      .from("media")
      .upload(path, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) throw error;

    return path;
  }

  async function addAnnouncement(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      // Έλεγχος ενεργής σύνδεσης
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      if (!session) {
        throw new Error(
          "Δεν υπάρχει ενεργή σύνδεση διαχειριστή. Κάνε αποσύνδεση και ξανασυνδέσου."
        );
      }

      // Στην ενότητα εκδηλώσεων αποθηκεύουμε πάντα event
      const selectedType =
        section === "events" ? "event" : type;

      const imagePath = await uploadImage(image);

      const { error } = await supabase
        .from("announcements")
        .insert({
          title,
          description,
          type: selectedType,
          image_path: imagePath,
          event_date:
            selectedType === "event" && eventDate
              ? new Date(eventDate).toISOString()
              : null,
          published: true,
        });

      if (error) throw error;

      setTitle("");
      setDescription("");
      setType("announcement");
      setEventDate("");
      setImage(null);
      e.target.reset();

      setMessage("Η δημοσίευση προστέθηκε επιτυχώς!");
      await loadData();

    } catch (error) {
      console.error("Announcement error:", error);
      setMessage("Σφάλμα: " + error.message);

    } finally {
      setSaving(false);
    }
  }

  async function addPhoto(e) {
    e.preventDefault();

    if (!photoFile) return;

    setSaving(true);
    setMessage("");

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      if (!session) {
        throw new Error(
          "Δεν υπάρχει ενεργή σύνδεση διαχειριστή. Κάνε αποσύνδεση και ξανασυνδέσου."
        );
      }

      const imagePath = await uploadImage(photoFile);

      const { error } = await supabase
        .from("gallery_photos")
        .insert({
          title: photoTitle,
          image_path: imagePath,
          published: true,
        });

      if (error) throw error;

      setPhotoTitle("");
      setPhotoFile(null);
      e.target.reset();

      setMessage("Η φωτογραφία ανέβηκε επιτυχώς!");
      await loadData();

    } catch (error) {
      console.error("Photo upload error:", error);
      setMessage("Σφάλμα: " + error.message);

    } finally {
      setSaving(false);
    }
  }

  async function deleteItem(table, item) {
    if (!confirm("Είσαι σίγουρος ότι θέλεις να το διαγράψεις;")) {
      return;
    }

    setMessage("");

    const { error } = await supabase
      .from(table)
      .delete()
      .eq("id", item.id);

    if (error) {
      setMessage("Σφάλμα: " + error.message);
      return;
    }

    if (item.image_path) {
      const { error: storageError } = await supabase.storage
        .from("media")
        .remove([item.image_path]);

      if (storageError) {
        console.error("Storage deletion error:", storageError);
      }
    }

    setMessage("Η διαγραφή ολοκληρώθηκε.");
    await loadData();
  }

  async function togglePublished(table, item) {
    const { error } = await supabase
      .from(table)
      .update({ published: !item.published })
      .eq("id", item.id);

    if (error) {
      setMessage("Σφάλμα: " + error.message);
      return;
    }

    await loadData();
  }

  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/admin/login";
  }

  function imageUrl(path) {
    if (!path) return null;

    return supabase.storage
      .from("media")
      .getPublicUrl(path).data.publicUrl;
  }

  const menu = [
    {
      id: "announcements",
      label: "Ανακοινώσεις",
      icon: Megaphone,
    },
    {
      id: "events",
      label: "Εκδηλώσεις",
      icon: CalendarDays,
    },
    {
      id: "photos",
      label: "Φωτογραφίες",
      icon: Images,
    },
  ];

  const displayedAnnouncements = announcements.filter((item) =>
    section === "events"
      ? item.type === "event"
      : item.type === "announcement"
  );

  return (
    <main className="min-h-screen bg-[#F8F5EC] text-[#17191B]">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-[#123C56] px-6 py-5 text-white md:px-10">
        <div>
          <p className="text-sm text-white/70">Ο Ψηλορείτης</p>
          <h1 className="text-2xl font-bold">
            Πίνακας Διαχείρισης
          </h1>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 rounded-lg border border-white/30 px-4 py-2 hover:bg-white/10"
        >
          <LogOut size={18} />
          Αποσύνδεση
        </button>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setSection(item.id);
                  setMessage("");
                }}
                className={`flex items-center gap-3 rounded-xl border p-5 text-left transition ${
                  section === item.id
                    ? "border-[#123C56] bg-[#123C56] text-white"
                    : "border-gray-200 bg-white hover:border-[#123C56]"
                }`}
              >
                <Icon size={25} />
                <span className="font-semibold">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {message && (
          <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 text-sm">
            {message}
          </div>
        )}

        {section !== "photos" ? (
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-xl font-bold text-[#123C56]">
                <Plus className="mr-2 inline" size={21} />
                Νέα {section === "events" ? "εκδήλωση" : "ανακοίνωση"}
              </h2>

              <form
                onSubmit={addAnnouncement}
                className="space-y-4"
              >
                {section === "announcements" && (
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Κατηγορία
                    </label>

                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full rounded-lg border p-3"
                    >
                      <option value="announcement">
                        Ανακοίνωση
                      </option>
                      <option value="event">
                        Εκδήλωση
                      </option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Τίτλος
                  </label>

                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-lg border p-3"
                    placeholder="Τίτλος δημοσίευσης"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Περιγραφή
                  </label>

                  <textarea
                    rows={5}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-lg border p-3"
                    placeholder="Γράψε τις πληροφορίες..."
                  />
                </div>

                {(section === "events" || type === "event") && (
                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Ημερομηνία εκδήλωσης
                    </label>

                    <input
                      type="datetime-local"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full rounded-lg border p-3"
                    />
                  </div>
                )}

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Φωτογραφία (προαιρετικά)
                  </label>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={(e) =>
                      setImage(e.target.files?.[0] || null)
                    }
                    className="w-full text-sm"
                  />
                </div>

                <button
                  disabled={saving}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123C56] p-3 font-semibold text-white hover:bg-[#9E2638] disabled:opacity-50"
                >
                  {saving ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <Plus />
                  )}
                  Δημοσίευση
                </button>
              </form>
            </section>

            <section>
              <h2 className="mb-5 text-xl font-bold text-[#123C56]">
                Οι δημοσιεύσεις μου
              </h2>

              {loading ? (
                <p>Φόρτωση...</p>
              ) : displayedAnnouncements.length === 0 ? (
                <p className="rounded-xl bg-white p-6 text-gray-500">
                  Δεν υπάρχουν δημοσιεύσεις.
                </p>
              ) : (
                <div className="space-y-4">
                  {displayedAnnouncements.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-xl bg-white p-4 shadow-sm"
                    >
                      <div className="flex gap-4">
                        {item.image_path && (
                          <img
                            src={imageUrl(item.image_path)}
                            alt={item.title}
                            className="h-20 w-24 rounded-lg object-cover"
                          />
                        )}

                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold">
                            {item.title}
                          </h3>

                          <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                            {item.description}
                          </p>

                          <p className="mt-2 text-xs text-gray-400">
                            {item.event_date
                              ? new Date(item.event_date).toLocaleString("el-GR")
                              : new Date(item.created_at).toLocaleDateString("el-GR")}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                        <button
                          onClick={() =>
                            togglePublished("announcements", item)
                          }
                          className="text-sm font-medium text-[#123C56]"
                        >
                          {item.published ? "Απόκρυψη" : "Δημοσίευση"}
                        </button>

                        <button
                          onClick={() =>
                            deleteItem("announcements", item)
                          }
                          className="flex items-center gap-1 text-sm text-red-600"
                        >
                          <Trash2 size={16} />
                          Διαγραφή
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-xl font-bold text-[#123C56]">
                <Upload className="mr-2 inline" size={21} />
                Ανέβασμα φωτογραφίας
              </h2>

              <form
                onSubmit={addPhoto}
                className="space-y-4"
              >
                <input
                  value={photoTitle}
                  onChange={(e) => setPhotoTitle(e.target.value)}
                  placeholder="Τίτλος φωτογραφίας (προαιρετικά)"
                  className="w-full rounded-lg border p-3"
                />

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  required
                  onChange={(e) =>
                    setPhotoFile(e.target.files?.[0] || null)
                  }
                  className="w-full text-sm"
                />

                <button
                  disabled={saving}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123C56] p-3 font-semibold text-white hover:bg-[#9E2638] disabled:opacity-50"
                >
                  {saving ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <Upload />
                  )}
                  Ανέβασμα φωτογραφίας
                </button>
              </form>
            </section>

            <section>
              <h2 className="mb-5 text-xl font-bold text-[#123C56]">
                Φωτογραφίες συλλόγου ({photos.length})
              </h2>

              {loading ? (
                <p>Φόρτωση...</p>
              ) : photos.length === 0 ? (
                <p className="rounded-xl bg-white p-6 text-gray-500">
                  Δεν υπάρχουν φωτογραφίες.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  {photos.map((photo) => (
                    <article
                      key={photo.id}
                      className="overflow-hidden rounded-xl bg-white shadow-sm"
                    >
                      <img
                        src={imageUrl(photo.image_path)}
                        alt={photo.title || "Φωτογραφία συλλόγου"}
                        className="aspect-square w-full object-cover"
                      />

                      <div className="p-3">
                        <p className="mb-3 truncate text-sm font-medium">
                          {photo.title || "Φωτογραφία"}
                        </p>

                        <div className="flex justify-between gap-2">
                          <button
                            onClick={() =>
                              togglePublished("gallery_photos", photo)
                            }
                            className="text-xs font-medium text-[#123C56]"
                          >
                            {photo.published ? "Απόκρυψη" : "Δημοσίευση"}
                          </button>

                          <button
                            onClick={() =>
                              deleteItem("gallery_photos", photo)
                            }
                            className="text-red-600"
                            aria-label="Διαγραφή φωτογραφίας"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
