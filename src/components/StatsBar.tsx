import { universities, courses } from "@/lib/data";

export default function StatsBar() {
  const publicCount = universities.filter((u) => u.type === "publica").length;
  const privateCount = universities.filter((u) => u.type === "privada").length;
  const polyCount = universities.filter((u) => u.type === "politecnico").length;
  const totalStudents = universities.reduce((sum, u) => sum + u.students, 0);

  const stats = [
    { label: "Cursos", value: courses.length, icon: "📚" },
    { label: "Instituicoes", value: universities.length, icon: "🏛️" },
    { label: "Publicas", value: publicCount, icon: "🟢" },
    { label: "Privadas", value: privateCount, icon: "🟣" },
    { label: "Politecnicos", value: polyCount, icon: "🟠" },
    { label: "Estudantes", value: `${(totalStudents / 1000).toFixed(0)}k`, icon: "👥" },
  ];

  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-10">
      {stats.map((s) => (
        <div
          key={s.label}
          className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]"
        >
          <span className="text-lg">{s.icon}</span>
          <p className="text-lg font-bold text-white mt-1">{s.value}</p>
          <p className="text-[10px] text-white/30 uppercase tracking-wider">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
