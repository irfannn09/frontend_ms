import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { Tag, Mic2, CalendarDays, ArrowRight, TrendingUp } from "lucide-react";

interface Stats {
  categories: number;
  speakers: number;
  events: number;
}

export default function HomePage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats>({ categories: 0, speakers: 0, events: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [catRes, spkRes, evtRes] = await Promise.all([
          api.get("/categories"),
          api.get("/speakers"),
          api.get("/events"),
        ]);
        setStats({
          categories: catRes.data.data?.length || 0,
          speakers: spkRes.data.data?.length || 0,
          events: evtRes.data.data?.length || 0,
        });
      } catch {
        // silently handle
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    {
      label: "Total Kategori",
      value: stats.categories,
      icon: Tag,
      color: "from-indigo-600/20 to-indigo-800/10",
      border: "border-indigo-500/20",
      iconColor: "text-indigo-400",
      path: "/dashboard/categories",
    },
    {
      label: "Total Pembicara",
      value: stats.speakers,
      icon: Mic2,
      color: "from-violet-600/20 to-violet-800/10",
      border: "border-violet-500/20",
      iconColor: "text-violet-400",
      path: "/dashboard/speakers",
    },
    {
      label: "Total Event",
      value: stats.events,
      icon: CalendarDays,
      color: "from-sky-600/20 to-sky-800/10",
      border: "border-sky-500/20",
      iconColor: "text-sky-400",
      path: "/dashboard/events",
    },
  ];

  return (
    <div className="animate-fade-in max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <TrendingUp size={18} className="text-indigo-400" />
          <span className="text-xs font-medium text-indigo-400 uppercase tracking-widest">Overview</span>
        </div>
        <h2 className="font-display text-3xl font-bold text-white mb-2">Dashboard</h2>
        <p className="text-slate-400 text-sm">
          Selamat datang di EventHub! Kelola event, kategori, dan pembicara dari sini.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {cards.map((card) => (
          <button
            key={card.label}
            onClick={() => navigate(card.path)}
            className={`glass-card p-5 bg-gradient-to-br ${card.color} border ${card.border} text-left group hover:scale-[1.02] transition-transform duration-200`}
          >
            <div className={`inline-flex p-2.5 rounded-xl bg-slate-800/60 mb-3 ${card.iconColor}`}>
              <card.icon size={20} />
            </div>
            <div className="text-3xl font-display font-bold text-white mb-1">
              {loading ? (
                <div className="w-10 h-8 bg-slate-700 rounded animate-pulse" />
              ) : (
                card.value
              )}
            </div>
            <p className="text-sm text-slate-400">{card.label}</p>
            <div className="flex items-center gap-1 mt-3 text-xs text-slate-500 group-hover:text-slate-300 transition-colors">
              Kelola data <ArrowRight size={12} />
            </div>
          </button>
        ))}
      </div>

      {/* Quick actions */}
      <div className="glass-card p-6">
        <h3 className="font-display text-lg font-semibold text-white mb-4">Aksi Cepat</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: "Tambah Kategori", path: "/dashboard/categories", icon: Tag },
            { label: "Tambah Pembicara", path: "/dashboard/speakers", icon: Mic2 },
            { label: "Tambah Event", path: "/dashboard/events", icon: CalendarDays },
          ].map((action) => (
            <button
              key={action.label}
              onClick={() => navigate(action.path)}
              className="btn-secondary justify-center py-3 border border-slate-600"
            >
              <action.icon size={15} />
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
