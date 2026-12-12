
const projetos = [
  {
    numero: "01",
    titulo: "PokeBusca",
    categoria: "DESENVOLVIMENTO WEB",
    descricao:
      "Aplicação interativa para pesquisar Pokémon e consultar informações utilizando uma API pública.",
    tecnologias: ["React", "JavaScript", "API"],
    link: "https://github.com/jualves27/pokebusca-da-Ju",
    cor: "purple",
  },
  {
    numero: "02",
    titulo: "Carrinho de compras",
    categoria: "APLICAÇÃO WEB",
    descricao:
      "Loja virtual com gerenciamento de produtos, adição e remoção de itens, cálculo de valores e finalização de compra.",
    tecnologias: ["React", "Tailwind CSS", "JavaScript"],
    link: "https://github.com/jualves27/meu-carrinho-de-compras",
    cor: "blue",
  },
  {
    numero: "03",
    titulo: "Biblioteca UI",
    categoria: "DESIGN DE INTERFACES",
    descricao:
      "Biblioteca de componentes reutilizáveis para construção de interfaces, com botões, cards, campos e alertas.",
    tecnologias: ["React", "Tailwind CSS"],
    link: "https://github.com/jualves27/semana-2---react",
    cor: "pink",
  },
  {
    numero: "04",
    titulo: "VerifAI",
    categoria: "PROJETO DE DESIGN",
    descricao:
      "Projeto desenvolvido durante meus estudos, explorando a conexão entre design, tecnologia e soluções digitais.",
    tecnologias: ["Design", "Prototipação"],
    link: "https://github.com/jualves27/Atividade-Design",
    cor: "purple",
  },
];

const cores = {
  purple: "group-hover:border-purple-400/40 group-hover:shadow-purple-500/10 text-purple-400",
  blue: "group-hover:border-blue-400/40 group-hover:shadow-blue-500/10 text-blue-400",
  pink: "group-hover:border-pink-400/40 group-hover:shadow-pink-500/10 text-pink-400",
};

export default function Projects() {
  return (
    <main className="bg-[#09090f] text-white min-h-screen">

      {/* INTRODUÇÃO */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-16">
        <p className="text-sm font-semibold tracking-[0.3em] text-purple-400 mb-5">
          MEU TRABALHO
        </p>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Projetos que
              <span className="block bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
                ganham vida.
              </span>
            </h1>

            <p className="text-gray-400 text-lg max-w-2xl">
              Uma seleção de projetos desenvolvidos durante minha
              jornada de aprendizado em tecnologia, programação
              e design de interfaces.
            </p>
          </div>

          <div className="border-l border-white/10 pl-6">
            <p className="text-4xl font-bold">04</p>
            <p className="text-sm text-gray-500 mt-1">
              Projetos apresentados
            </p>
          </div>
        </div>
      </section>

      {/* LISTA DE PROJETOS */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 gap-6">
          {projetos.map((projeto) => (
            <article
              key={projeto.numero}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#11111b] p-7 md:p-9 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${cores[projeto.cor]}`}
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-purple-500/10 to-blue-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="flex justify-between items-center mb-10">
                  <span className="text-sm font-mono text-gray-500">
                    / {projeto.numero}
                  </span>

                  <span className="text-xs tracking-widest text-gray-500">
                    {projeto.categoria}
                  </span>
                </div>

                <h2 className="text-3xl font-bold text-white mb-4">
                  {projeto.titulo}
                </h2>

                <p className="text-gray-400 leading-relaxed min-h-[80px]">
                  {projeto.descricao}
                </p>

                <div className="flex flex-wrap gap-2 mt-7 mb-9">
                  {projeto.tecnologias.map((tecnologia) => (
                    <span
                      key={tecnologia}
                      className="text-xs text-gray-300 bg-white/[0.05] border border-white/10 rounded-full px-3 py-2"
                    >
                      {tecnologia}
                    </span>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-6">
                  <a
                    href={projeto.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 text-sm font-semibold text-white hover:text-purple-300 transition-colors"
                  >
                    Explorar no GitHub
                    <span className="text-lg">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FINAL */}
      <section className="border-t border-white/10 bg-[#0e0e17] py-20 px-6 text-center">
        <p className="text-pink-400 text-sm font-semibold tracking-widest mb-4">
          EM CONSTANTE EVOLUÇÃO
        </p>

        <h2 className="text-3xl md:text-4xl font-bold mb-5">
          Isso é só o começo.
        </h2>

        <p className="text-gray-400 max-w-xl mx-auto">
          Cada projeto representa uma nova experiência,
          um novo aprendizado e mais um passo na minha
          trajetória em tecnologia.
        </p>
      </section>

    </main>
  );
}
