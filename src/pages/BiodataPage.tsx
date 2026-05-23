import { User, GraduationCap, Hash, School, BookOpen, Award, Code2 } from "lucide-react";

const biodata = {
  nama: "Irfan Maulan Saputra",
  nim: "24090107",
  universitas: "Universitas Harkat Negeri",
  prodi: "D-4 Teknik Informatika",
  email: "irfan.maulan@mahasiswa.uhn.ac.id",
  semester: "Semester 2",
  tahunAngkatan: "2024",
};

const skills = [
  "React.js", "TypeScript", "Node.js", "Express.js",
  "Prisma ORM", "PostgreSQL", "Tailwind CSS", "Zustand",
];

const achievements = [
  { icon: Code2, label: "Project UAS", desc: "Event Management System Full-Stack" },
  { icon: Award, label: "Stack", desc: "React + Express + Prisma + Supabase" },
  { icon: BookOpen, label: "Program Studi", desc: "D-4 Teknik Informatika" },
];

export default function BiodataPage() {
  return (
    <div className="animate-fade-in max-w-3xl">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <User size={16} className="text-emerald-400" />
          <span className="text-xs font-medium text-emerald-400 uppercase tracking-widest">Profil</span>
        </div>
        <h2 className="section-title">Biodata Mahasiswa</h2>
        <p className="text-slate-500 text-sm">Informasi lengkap identitas pemilik sistem</p>
      </div>

      {/* Main card */}
      <div className="glass-card p-6 mb-6 border border-emerald-500/15">
        {/* Avatar area */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6 pb-6 border-b border-slate-700/50">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-900/40">
            <span className="font-display text-2xl font-bold text-white">IM</span>
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-white mb-1">{biodata.nama}</h3>
            <p className="text-slate-400 text-sm mb-2">{biodata.prodi} · {biodata.universitas}</p>
            <div className="flex flex-wrap gap-2">
              <span className="badge bg-indigo-900/40 text-indigo-300 border border-indigo-500/20">
                {biodata.semester}
              </span>
              <span className="badge bg-emerald-900/40 text-emerald-300 border border-emerald-500/20">
                Angkatan {biodata.tahunAngkatan}
              </span>
            </div>
          </div>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: User, label: "Nama Lengkap", value: biodata.nama },
            { icon: Hash, label: "NIM", value: biodata.nim, mono: true },
            { icon: School, label: "Universitas", value: biodata.universitas },
            { icon: GraduationCap, label: "Program Studi", value: biodata.prodi },
          ].map((item) => (
            <div key={item.label} className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/30">
              <div className="flex items-center gap-2 mb-1">
                <item.icon size={14} className="text-indigo-400 flex-shrink-0" />
                <span className="text-xs text-slate-500 font-medium">{item.label}</span>
              </div>
              <p className={`text-white font-medium ${item.mono ? "font-mono text-indigo-300" : ""}`}>
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="glass-card p-5 mb-6">
        <h4 className="font-display text-lg font-semibold text-white mb-4">
          Teknologi yang Digunakan dalam Project
        </h4>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-sm text-slate-300 font-mono hover:border-indigo-500/40 hover:text-indigo-300 transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Project info */}
      <div className="glass-card p-5">
        <h4 className="font-display text-lg font-semibold text-white mb-4">Informasi Project</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {achievements.map((item) => (
            <div
              key={item.label}
              className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/30 text-center"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/20 flex items-center justify-center mx-auto mb-3">
                <item.icon size={18} className="text-indigo-400" />
              </div>
              <p className="text-sm font-semibold text-white mb-1">{item.label}</p>
              <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-indigo-900/20 border border-indigo-500/20 rounded-lg">
          <p className="text-xs text-indigo-300 text-center">
            Project UAS — Event Management System · Full-Stack · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}
