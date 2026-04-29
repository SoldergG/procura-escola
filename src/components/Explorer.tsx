"use client";

import { useState, useMemo } from "react";
import { courses, universities, areas } from "@/lib/data";
import CourseCard from "./CourseCard";

type SortKey = "cutoff" | "employment" | "vacancies" | "name";

export default function Explorer() {
  const [search, setSearch] = useState("");
  const [areaFilter, setAreaFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [degreeFilter, setDegreeFilter] = useState("all");
  const [sortBy, setSortBy] = useState<SortKey>("cutoff");

  const filtered = useMemo(() => {
    let result = courses;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((c) => {
        const uni = universities.find((u) => u.id === c.universityId);
        return (
          c.name.toLowerCase().includes(q) ||
          uni?.name.toLowerCase().includes(q) ||
          uni?.shortName.toLowerCase().includes(q) ||
          uni?.city.toLowerCase().includes(q) ||
          c.tags.some((t) => t.includes(q))
        );
      });
    }

    if (areaFilter !== "all") {
      result = result.filter((c) => c.area === areaFilter);
    }

    if (typeFilter !== "all") {
      result = result.filter((c) => {
        const uni = universities.find((u) => u.id === c.universityId);
        return uni?.type === typeFilter;
      });
    }

    if (degreeFilter !== "all") {
      result = result.filter((c) => c.degree === degreeFilter);
    }

    // Sort
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case "cutoff":
          return b.lastCutoff - a.lastCutoff;
        case "employment":
          return b.employmentRate - a.employmentRate;
        case "vacancies":
          return b.vacancies - a.vacancies;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return result;
  }, [search, areaFilter, typeFilter, degreeFilter, sortBy]);

  return (
    <div>
      {/* Search */}
      <div className="relative max-w-lg mb-6">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Procurar curso, universidade, cidade..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-white/20 focus:outline-none focus:border-blue-500/40 transition-colors text-sm"
        />
      </div>

      {/* Filters row */}
      <div className="flex flex-wrap gap-3 mb-6">
        {/* Area */}
        <select
          value={areaFilter}
          onChange={(e) => setAreaFilter(e.target.value)}
          className="text-xs px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/60 focus:outline-none focus:border-blue-500/40 appearance-none cursor-pointer"
        >
          <option value="all">Todas as areas</option>
          {areas.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>

        {/* Type */}
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="text-xs px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/60 focus:outline-none focus:border-blue-500/40 appearance-none cursor-pointer"
        >
          <option value="all">Todos os tipos</option>
          <option value="publica">Publica</option>
          <option value="privada">Privada</option>
          <option value="politecnico">Politecnico</option>
        </select>

        {/* Degree */}
        <select
          value={degreeFilter}
          onChange={(e) => setDegreeFilter(e.target.value)}
          className="text-xs px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/60 focus:outline-none focus:border-blue-500/40 appearance-none cursor-pointer"
        >
          <option value="all">Todos os graus</option>
          <option value="licenciatura">Licenciatura</option>
          <option value="mestrado_integrado">Mestrado Integrado</option>
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortKey)}
          className="text-xs px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/60 focus:outline-none focus:border-blue-500/40 appearance-none cursor-pointer"
        >
          <option value="cutoff">Ordenar: Nota de Corte</option>
          <option value="employment">Ordenar: Empregabilidade</option>
          <option value="vacancies">Ordenar: Vagas</option>
          <option value="name">Ordenar: Nome A-Z</option>
        </select>
      </div>

      {/* Results count */}
      <p className="text-sm text-white/25 mb-6">
        {filtered.length} curso{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-white/30">
          <p className="text-4xl mb-4">🔍</p>
          <p className="text-lg font-medium mb-2">Nenhum curso encontrado</p>
          <p className="text-sm">Tenta outros filtros ou termos de pesquisa</p>
        </div>
      )}
    </div>
  );
}
