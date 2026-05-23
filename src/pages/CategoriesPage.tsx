import { useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";
import { CategoryEvent } from "../types";
import { Plus, Pencil, Trash2, Tag, X, Check, Loader2 } from "lucide-react";

interface FormState {
  name: string;
}

const emptyForm: FormState = { name: "" };

export default function CategoriesPage() {
  const [categories, setCategories] = useState<CategoryEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editId, setEditId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetchCategories = async () => {
    try {
      const res = await api.get("/categories");
      setCategories(res.data.data || []);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Gagal memuat kategori");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Nama kategori wajib diisi");
      return;
    }
    setSubmitting(true);
    try {
      if (editId !== null) {
        await api.put(`/categories/${editId}`, form);
        toast.success("Kategori berhasil diupdate!");
      } else {
        await api.post("/categories", form);
        toast.success("Kategori berhasil ditambahkan!");
      }
      setForm(emptyForm);
      setEditId(null);
      setShowForm(false);
      fetchCategories();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Operasi gagal");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (cat: CategoryEvent) => {
    setForm({ name: cat.name });
    setEditId(cat.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Yakin ingin menghapus kategori ini? Event terkait juga akan terhapus.")) return;
    setDeletingId(id);
    try {
      await api.delete(`/categories/${id}`);
      toast.success("Kategori berhasil dihapus!");
      fetchCategories();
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
    <div className="animate-fade-in max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Tag size={16} className="text-indigo-400" />
            <span className="text-xs font-medium text-indigo-400 uppercase tracking-widest">
              Master Data
            </span>
          </div>
          <h2 className="section-title">Manajemen Kategori</h2>
          <p className="text-slate-500 text-sm">Kelola kategori untuk event Anda</p>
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
        <div className="glass-card p-5 mb-6 border border-indigo-500/20 animate-fade-in">
          <h3 className="font-medium text-white mb-4 flex items-center gap-2">
            {editId ? <Pencil size={15} className="text-amber-400" /> : <Plus size={15} className="text-indigo-400" />}
            {editId ? "Edit Kategori" : "Tambah Kategori Baru"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Nama Kategori <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ name: e.target.value })}
                placeholder="Contoh: Seminar Teknologi"
                className="input-field"
                autoFocus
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
        <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
          <span className="text-sm text-slate-400">
            Total: <span className="text-white font-medium">{categories.length} kategori</span>
          </span>
        </div>
        {loading ? (
          <div className="p-12 flex items-center justify-center">
            <Loader2 size={28} className="animate-spin text-indigo-400" />
          </div>
        ) : categories.length === 0 ? (
          <div className="p-12 text-center">
            <Tag size={40} className="text-slate-700 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">Belum ada kategori. Tambahkan yang pertama!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800/50">
                <tr>
                  <th className="table-header w-16">No</th>
                  <th className="table-header">Nama Kategori</th>
                  <th className="table-header">Jumlah Event</th>
                  <th className="table-header text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat, idx) => (
                  <tr key={cat.id} className="table-row">
                    <td className="table-cell text-slate-500 font-mono text-xs">{idx + 1}</td>
                    <td className="table-cell">
                      <span className="badge bg-indigo-900/40 text-indigo-300 border border-indigo-500/20">
                        {cat.name}
                      </span>
                    </td>
                    <td className="table-cell">
                      <span className="text-slate-400">{cat.events?.length ?? 0} event</span>
                    </td>
                    <td className="table-cell">
                      <div className="flex items-center gap-2 justify-end">
                        <button onClick={() => handleEdit(cat)} className="btn-edit">
                          <Pencil size={11} className="inline mr-1" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(cat.id)}
                          disabled={deletingId === cat.id}
                          className="btn-danger"
                        >
                          {deletingId === cat.id ? (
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
