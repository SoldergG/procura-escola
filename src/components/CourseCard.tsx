"use client";

import type { Course } from "@/lib/data";
import { getUniversity } from "@/lib/data";

export default function CourseCard({ course }: { course: Course }) {
  const uni = getUniversity(course.universityId);
  if (!uni) return null;

  const cutoffColor =
    course.lastCutoff >= 175
      ? "text-red-400"
      : course.lastCutoff >= 150
        ? "text-orange-400"
        : course.lastCutoff >= 120
          ? "text-yellow-400"
          : "text-green-400";

  return (
    <div className="group p-5 rounded-2xl border border-white/[0.06] bg-[#13131a]/80 hover:border-white/[0.12] transition-all duration-300">
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <span className="text-2xl">{uni.logo}</span>
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-white group-hover:text-blue-300 transition-colors truncate">
            {course.name}
          </h3>
          <p className="text-xs text-white/40 truncate">
            {uni.shortName} · {uni.city}
          </p>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        <span className="text-[10px] px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20">
          {course.degree === "mestrado_integrado" ? "Mestrado Integrado" : "Licenciatura"}
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] text-white/30 border border-white/[0.06]">
          {course.duration} anos
        </span>
        <span className={`text-[10px] px-2 py-0.5 rounded-md border border-white/[0.06] ${
          uni.type === "publica"
            ? "bg-green-500/10 text-green-400"
            : uni.type === "privada"
              ? "bg-purple-500/10 text-purple-400"
              : "bg-orange-500/10 text-orange-400"
        }`}>
          {uni.type === "publica" ? "Publica" : uni.type === "privada" ? "Privada" : "Politecnico"}
        </span>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {course.lastCutoff > 0 && (
          <div>
            <p className="text-[10px] text-white/25 uppercase tracking-wider">Nota Corte</p>
            <p className={`text-lg font-bold ${cutoffColor}`}>
              {course.lastCutoff.toFixed(1)}
            </p>
          </div>
        )}
        <div>
          <p className="text-[10px] text-white/25 uppercase tracking-wider">Empregabilidade</p>
          <p className="text-lg font-bold text-white/80">{course.employmentRate}%</p>
        </div>
        <div>
          <p className="text-[10px] text-white/25 uppercase tracking-wider">Vagas</p>
          <p className="text-sm font-semibold text-white/60">{course.vacancies}</p>
        </div>
        <div>
          <p className="text-[10px] text-white/25 uppercase tracking-wider">Propina</p>
          <p className="text-sm font-semibold text-white/60">
            {course.monthlyFee > 100 ? `${course.monthlyFee}` : course.monthlyFee.toFixed(1)}&euro;/mes
          </p>
        </div>
      </div>

      {/* Exams */}
      {course.exams.length > 0 && (
        <div>
          <p className="text-[10px] text-white/25 uppercase tracking-wider mb-1.5">Provas de Ingresso</p>
          <div className="flex flex-wrap gap-1">
            {course.exams.map((exam) => (
              <span
                key={exam}
                className="text-[10px] px-2 py-0.5 rounded bg-white/[0.03] text-white/30"
              >
                {exam}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
