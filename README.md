# ProcuraEscola — Comparador de Cursos Superiores em Portugal

Compara cursos universitarios e politecnicos em Portugal. Notas de corte, empregabilidade, propinas, vagas e provas de ingresso — tudo num so sitio.

## Funcionalidades

- **30 cursos** de 16 instituicoes portuguesas (universidades publicas, privadas e politecnicos)
- **Pesquisa** — por nome de curso, universidade, cidade ou tags
- **Filtros** — area cientifica, tipo de instituicao, grau (licenciatura/mestrado integrado)
- **Ordenacao** — por nota de corte, empregabilidade, vagas ou nome
- **Cards detalhados** — nota de corte, empregabilidade %, vagas, propinas, provas de ingresso
- **Stats dashboard** — contagem de cursos, instituicoes, estudantes
- **SEO em portugues** — metadata optimizada para pesquisa em PT
- **Dark theme** — interface moderna e limpa

## Dados

| Campo | Descricao |
|-------|-----------|
| Nota de corte | Ultimo colocado 2024 (escala 0-200) |
| Empregabilidade | % de emprego 12 meses apos conclusao |
| Propinas | Valor mensal em EUR |
| Vagas | Numero de vagas concurso nacional |
| Provas de ingresso | Exames nacionais exigidos |
| Tipo | Publica, Privada, Politecnico |

> **Nota**: Dados indicativos baseados em informacao publica da DGES. Consultar sempre o site oficial para dados definitivos.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 15](https://nextjs.org) App Router |
| Language | TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Fonts | Geist Sans via `next/font` |

## Getting Started

```bash
git clone https://github.com/SoldergG/procura-escola.git
cd procura-escola
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Roadmap

- [ ] Supabase backend com admin panel para actualizar dados
- [ ] Paginas individuais por curso com graficos historicos de notas
- [ ] Comparador lado-a-lado (max 3 cursos)
- [ ] Mapa interactivo das instituicoes
- [ ] Dados DGES via scraper automatico

## License

MIT

---

Built by [Lucas Salvador](https://github.com/SoldergG) · Portugal
