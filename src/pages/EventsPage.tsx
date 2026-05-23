import { useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";
import { Event, CategoryEvent, Pembicara } from "../types";
import {
  Plus, Pencil, Trash2, CalendarDays, X, Check,
  Loader2, MapPin, Calendar, Tag, Mic2,
} from "lucide-react";

interface FormState {
  title: string;
  description: string;
  date: string;
  location: string;
  categoryId: string;
  pembicaraId: string;
}

const emptyForm: FormState = {
  title: "",
  description: "",
  date: "",
  location: "",
  categoryId: "",
  pembicaraId: "",
};

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [categories, setCategories] = useState<CategoryEvent[]>([]);
  const [speakers, setSpeakers] = useState<Pembicara[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editId, setEditId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchAll = async () => {
    try {
      const [evtRes, catRes, spkRes] = await Promise.all([
        api.get("/events"),
        api.get("/categories"),
        api.get("/speakers"),
      ]);
      setEvents(evtRes.data.data || []);
      setCategories(catRes.data.data || []);
      setSpeakers(spkRes.data.data || []);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Gagal memuat data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { title, description, date, location, categoryId, pembicaraId } = form;
    if (!title.trim() || !description.trim() || !date || !location.trim() || !categoryId || !pembicaraId) {
      toast.error("Semua field wajib diisi");
      return;
    }
    setSubmitting(true);
    try {
      if (editId !== null) {
        await api.put(`/events/${editId}`, form);
        toast.success("Event berhasil diupdate!");
      } else {
        await api.post("/events", form);
        toast.success("Event berhasil ditambahkan!");
      }
      setForm(emptyForm);
      setEditId(null);
      setShowForm(false);
      fetchAll();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Operasi gagal");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (evt: Event) => {
    setForm({
      title: evt.title,
      description: evt.description,
      date: new Date(evt.date).toISOString().slice(0, 16),
      location: evt.location,
      categoryId: String(evt.categoryId),
      pembicaraId: String(evt.pembicaraId),
    });
    setEditId(evt.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus event ini?")) return;
    setDeletingId(id);
    try {
      await api.delete(`/events/${id}`);
      toast.success("Event berhasil dihapus!");
      fetchAll();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Gagal menghapus");
    } finally {
      setDeletingId(null);
    }
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("id-ID", {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="animate-fade-in max-w-5xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CalendarDays size={16} className="text-sky-400" />
            <span className="text-xs font-medium text-sky-400 uppercase tracking-widest">
              Manajemen
            </span>
          </div>
          <h2 className="section-title">Daftar Event</h2>
          <p className="text-slate-500 text-sm">Kelola seluruh event yang terdaftar</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-primary">
            <Plus size={15} />
            Tambah Event
          </button>
        )}
      </div>

      {/* Form */}
      {showForm && (
        <div className="glass-card p-5 mb-6 border border-sky-500/20 animate-fade-in">
          <h3 className="font-medium text-white mb-4 flex items-center gap-2">
            {editId ? <Pencil size={15} className="text-amber-400" /> : <Plus size={15} className="text-sky-400" />}
            {editId ? "Edit Event" : "Tambah Event Baru"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Row 1: Title + Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Judul Event <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Judul event"
                  className="input-field"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Lokasi <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Gedung / Kota"
                  className="input-field"
                />
              </div>
            </div>

            {/* Row 2: Date */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Tanggal & Waktu <span className="text-red-400">*</span>
              </label>
              <input
                type="datetime-local"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="input-field"
              />
            </div>

            {/* Row 3: Category & Speaker dropdowns (DYNAMIC dari API) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  <Tag size={13} className="inline mr-1 text-indigo-400" />
                  Kategori <span className="text-red-400">*</span>
                </label>
                <select
                  name="categoryId"
                  value={form.categoryId}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">— Pilih Kategori —</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                {categories.length === 0 && (
                  <p className="text-xs text-amber-400 mt-1">
                    Belum ada kategori. Tambahkan di halaman Kategori terlebih dahulu.
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  <Mic2 size={13} className="inline mr-1 text-violet-400" />
                  Pembicara <span className="text-red-400">*</span>
                </label>
                <select
                  name="pembicaraId"
                  value={form.pembicaraId}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">— Pilih Pembicara —</option>
                  {speakers.map((spk) => (
                    <option key={spk.id} value={spk.id}>
                      {spk.name} — {spk.expertise}
                    </option>
                  ))}
                </select>
                {speakers.length === 0 && (
                  <p className="text-xs text-amber-400 mt-1">
                    Belum ada pembicara. Tambahkan di halaman Pembicara terlebih dahulu.
                  </p>
                )}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Deskripsi <span className="text-red-400">*</span>
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Deskripsi lengkap event..."
                rows={3}
                className="input-field resize-none"
              />
            </div>

            <div className="flex gap-2">
              <button type="submit" disabled={submitting} className="btn-primary">
                {submitting ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
                {editId ? "Simpan Perubahan" : "Tambahkan Event"}
              </button>
              <button type="button" onClick={handleCancel} className="btn-secondary">
                <X size={15} />
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Event Cards / Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-slate-700/50">
          <span className="text-sm text-slate-400">
            Total: <span className="text-white font-medium">{events.length} event</span>
          </span>
        </div>
        {loading ? (
          <div className="p-12 flex items-center justify-center">
            <Loader2 size={28} className="animate-spin text-sky-400" />
          </div>
        ) : events.length === 0 ? (
          <div className="p-12 text-center">
            <CalendarDays size={40} className="text-slate-700 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">Belum ada event. Tambahkan yang pertama!</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-700/50">
            {events.map((evt, idx) => (
              <div key={evt.id} className="p-4 hover:bg-slate-700/20 transition-colors animate-fade-in">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    {/* Index + Title */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-mono text-slate-600 w-5 flex-shrink-0">{idx + 1}.</span>
                      <h4 className="font-semibold text-white text-base truncate">{evt.title}</h4>
                    </div>

                    {/* Meta row */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mb-2 ml-7">
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <Calendar size={11} className="text-sky-400" />
                        {formatDate(evt.date)}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <MapPin size={11} className="text-rose-400" />
                        {evt.location}
                      </span>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2 mb-2 ml-7">
                      {evt.category && (
                        <span className="badge bg-indigo-900/40 text-indigo-300 border border-indigo-500/20">
                          <Tag size={10} className="mr-1" />
                          {evt.category.name}
                        </span>
                      )}
                      {evt.pembicara && (
                        <span className="badge bg-violet-900/40 text-violet-300 border border-violet-500/20">
                          <Mic2 size={10} className="mr-1" />
                          {evt.pembicara.name}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-500 leading-relaxed ml-7 line-clamp-2">
                      {evt.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 flex-shrink-0">
                    <button onClick={() => handleEdit(evt)} className="btn-edit">
                      <Pencil size={11} className="inline mr-1" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(evt.id)}
                      disabled={deletingId === evt.id}
                      className="btn-danger"
                    >
                      {deletingId === evt.id ? (
                        <Loader2 size={11} className="animate-spin inline mr-1" />
                      ) : (
                        <Trash2 size={11} className="inline mr-1" />
                      )}
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
