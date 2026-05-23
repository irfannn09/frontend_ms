import { useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";
import { Pembicara } from "../types";
import { Plus, Pencil, Trash2, Mic2, X, Check, Loader2, ChevronDown, ChevronUp } from "lucide-react";

interface FormState {
  name: string;
  expertise: string;
  bio: string;
}

const emptyForm: FormState = { name: "", expertise: "", bio: "" };

export default function SpeakersPage() {
  const [speakers, setSpeakers] = useState<Pembicara[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editId, setEditId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [expandedBio, setExpandedBio] = useState<number | null>(null);

  const fetchSpeakers = async () => {
    try {
      const res = await api.get("/speakers");
      setSpeakers(res.data.data || []);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Gagal memuat pembicara");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpeakers();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.expertise.trim() || !form.bio.trim()) {
      toast.error("Semua field wajib diisi");
      return;
    }
    setSubmitting(true);
    try {
      if (editId !== null) {
        await api.put(`/speakers/${editId}`, form);
        toast.success("Pembicara berhasil diupdate!");
      } else {
        await api.post("/speakers", form);
        toast.success("Pembicara berhasil ditambahkan!");
      }
      setForm(emptyForm);
      setEditId(null);
      setShowForm(false);
      fetchSpeakers();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Operasi gagal");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (spk: Pembicara) => {
    setForm({ name: spk.name, expertise: spk.expertise, bio: spk.bio });
    setEditId(spk.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus pembicara ini?")) return;
    setDeletingId(id);
    try {
      await api.delete(`/speakers/${id}`);
      toast.success("Pembicara berhasil dihapus!");
      fetchSpeakers();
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

  return (
    <div className="animate-fade-in max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Mic2 size={16} className="text-violet-400" />
            <span className="text-xs font-medium text-violet-400 uppercase tracking-widest">
              Master Data
            </span>
          </div>
          <h2 className="section-title">Manajemen Pembicara</h2>
          <p className="text-slate-500 text-sm">Kelola daftar pembicara event Anda</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-primary">
            <Plus size={15} />
            Tambah
          </button>
        )}
      </div>

      {/* Form */}
      {showForm && (
        <div className="glass-card p-5 mb-6 border border-violet-500/20 animate-fade-in">
          <h3 className="font-medium text-white mb-4 flex items-center gap-2">
            {editId ? <Pencil size={15} className="text-amber-400" /> : <Plus size={15} className="text-violet-400" />}
            {editId ? "Edit Pembicara" : "Tambah Pembicara Baru"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Nama Lengkap <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Nama lengkap pembicara"
                  className="input-field"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Keahlian <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="expertise"
                  value={form.expertise}
                  onChange={handleChange}
                  placeholder="Contoh: Web Development, AI/ML"
                  className="input-field"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Bio / Deskripsi <span className="text-red-400">*</span>
              </label>
              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                placeholder="Tulis bio singkat pembicara..."
                rows={3}
                className="input-field resize-none"
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" disabled={submitting} className="btn-primary">
                {submitting ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
                {editId ? "Simpan Perubahan" : "Tambahkan"}
              </button>
              <button type="button" onClick={handleCancel} className="btn-secondary">
                <X size={15} />
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-slate-700/50">
          <span className="text-sm text-slate-400">
            Total: <span className="text-white font-medium">{speakers.length} pembicara</span>
          </span>
        </div>
        {loading ? (
          <div className="p-12 flex items-center justify-center">
            <Loader2 size={28} className="animate-spin text-violet-400" />
          </div>
        ) : speakers.length === 0 ? (
          <div className="p-12 text-center">
            <Mic2 size={40} className="text-slate-700 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">Belum ada pembicara. Tambahkan yang pertama!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800/50">
                <tr>
                  <th className="table-header w-12">No</th>
                  <th className="table-header">Nama</th>
                  <th className="table-header">Keahlian</th>
                  <th className="table-header">Bio</th>
                  <th className="table-header text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {speakers.map((spk, idx) => (
                  <tr key={spk.id} className="table-row">
                    <td className="table-cell text-slate-500 font-mono text-xs">{idx + 1}</td>
                    <td className="table-cell font-medium text-white">{spk.name}</td>
                    <td className="table-cell">
                      <span className="badge bg-violet-900/40 text-violet-300 border border-violet-500/20">
                        {spk.expertise}
                      </span>
                    </td>
                    <td className="table-cell max-w-xs">
                      <div>
                        <p className={`text-slate-400 text-xs leading-relaxed ${expandedBio === spk.id ? "" : "line-clamp-2"}`}>
                          {spk.bio}
                        </p>
                        {spk.bio.length > 80 && (
                          <button
                            onClick={() => setExpandedBio(expandedBio === spk.id ? null : spk.id)}
                            className="text-xs text-indigo-400 hover:text-indigo-300 mt-1 flex items-center gap-0.5"
                          >
                            {expandedBio === spk.id ? (
                              <><ChevronUp size={12} />Ringkas</>
                            ) : (
                              <><ChevronDown size={12} />Lihat semua</>
                            )}
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="table-cell">
                      <div className="flex items-center gap-2 justify-end">
                        <button onClick={() => handleEdit(spk)} className="btn-edit">
                          <Pencil size={11} className="inline mr-1" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(spk.id)}
                          disabled={deletingId === spk.id}
                          className="btn-danger"
                        >
                          {deletingId === spk.id ? (
                            <Loader2 size={11} className="animate-spin inline mr-1" />
                          ) : (
                            <Trash2 size={11} className="inline mr-1" />
                          )}
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
