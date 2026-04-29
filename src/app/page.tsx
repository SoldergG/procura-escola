import StatsBar from "@/components/StatsBar";
import Explorer from "@/components/Explorer";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <header className="pt-16 pb-10 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center text-xl">
              🎓
            </div>
            <span className="text-sm font-medium text-blue-400/80 tracking-wide uppercase">
              ProcuraEscola
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Encontra o teu{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              curso ideal
            </span>
          </h1>

          <p className="text-lg text-white/40 max-w-2xl leading-relaxed mb-8">
            Compara cursos universitarios e politecnicos em Portugal. Notas de
            corte, empregabilidade, propinas, vagas e provas de ingresso — tudo
            num so sitio.
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-white/25">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Dados 2024/2025
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              Fonte: DGES
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              Gratuito
            </span>
          </div>
        </div>
      </header>

      {/* Stats */}
      <section className="px-6">
        <div className="max-w-6xl mx-auto">
          <StatsBar />
        </div>
      </section>

      {/* Explorer */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <Explorer />
        </div>
      </section>

      {/* Disclaimer + Footer */}
      <footer className="border-t border-white/[0.06] py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-white/20 mb-4">
            Nota: Os dados apresentados sao indicativos e baseados em informacao publica da DGES
            e das proprias instituicoes. Consulta sempre o site oficial da DGES para dados
            definitivos. Este site nao e afiliado a DGES nem ao Ministerio da Educacao.
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/25">
            <p>
              Built by{" "}
              <a
                href="https://github.com/SoldergG"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-white/70 transition-colors"
              >
                Lucas Salvador
              </a>
            </p>
            <a
              href="https://github.com/SoldergG/procura-escola"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/30 hover:text-white/60 transition-colors"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              Source on GitHub
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
