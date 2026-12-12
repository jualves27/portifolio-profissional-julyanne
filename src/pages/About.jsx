
const conhecimentos = [
  {
    numero: "01",
    titulo: "Desenvolvimento Front-end",
    descricao: "HTML, CSS, JavaScript e construção de interfaces com React.",
    cor: "text-purple-400",
  },
  {
    numero: "02",
    titulo: "UI/UX Design",
    descricao: "Hierarquia visual, tipografia, cores, usabilidade e experiência do usuário.",
    cor: "text-blue-400",
  },
  {
    numero: "03",
    titulo: "Ferramentas e tecnologias",
    descricao: "Figma, Tailwind CSS, Git e GitHub.",
    cor: "text-pink-400",
  },
  {
    numero: "04",
    titulo: "Lógica e programação",
    descricao: "Fundamentos de JavaScript, Python e resolução de problemas.",
    cor: "text-purple-400",
  },
];

const cursos = [
  {
    nome: "UX/UI: Fundamentos para o Design de Interface",
    instituicao: "Coursera",
    status: "Concluído",
  },
  {
    nome: "JavaScript Basics",
    instituicao: "University of California, Davis",
    status: "Estudos em andamento",
  },
  {
    nome: "Python Basics",
    instituicao: "University of Michigan",
    status: "Estudos em andamento",
  },
  {
    nome: "Crie designs e protótipos de alta fidelidade no Figma",
    instituicao: "Google",
    status: "Trilha de aprendizado",
  },
];

export default function About() {
  return (
    <main className="bg-[#09090f] text-white min-h-screen">

      {/* APRESENTAÇÃO */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-20">
        <p className="text-purple-400 text-sm font-semibold tracking-[0.3em] mb-5">
          ALÉM DO CÓDIGO
        </p>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-12">
          Conheça quem está
          <span className="block bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
            por trás dos projetos.
          </span>
        </h1>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-start">

          <div className="bg-[#11111b] border border-white/10 rounded-2xl p-8 md:p-10">
            <p className="text-purple-400 text-sm font-semibold mb-5">
              OLÁ, EU SOU JULYANNE.
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mb-7">
              Tecnologia, criatividade e vontade de criar.
            </h2>

            <p className="text-gray-400 mb-5">
              Sou estudante de Análise e Desenvolvimento de Sistemas,
              interessada em tecnologia, desenvolvimento front-end
              e design de interfaces.
            </p>

            <p className="text-gray-400 mb-5">
              Atualmente, construo minha trajetória por meio da
              faculdade, cursos complementares e projetos práticos.
              Gosto de explorar ferramentas, aprender novas tecnologias
              e transformar ideias em soluções digitais.
            </p>

            <p className="text-gray-400">
              Tenho especial interesse na criação de sites,
              aplicativos e experiências digitais que unam
              funcionalidade, organização visual e criatividade.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              <span className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-400/20 text-purple-300 text-sm">
                Front-end
              </span>
              <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-sm">
                UI/UX Design
              </span>
              <span className="px-4 py-2 rounded-full bg-pink-500/10 border border-pink-400/20 text-pink-300 text-sm">
                Tecnologia
              </span>
            </div>
          </div>

          {/* PAINEL DE PERFIL */}
          <div className="space-y-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#13131e] p-8">
              <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-purple-500/10 blur-3xl" />

              <p className="relative text-gray-500 text-xs tracking-[0.25em] mb-7">
                MEU PERFIL
              </p>

              <div className="relative space-y-6">
                <div>
                  <p className="text-gray-500 text-sm mb-1">Formação</p>
                  <p className="font-semibold text-lg">
                    Análise e Desenvolvimento de Sistemas
                  </p>
                  <p className="text-gray-500 text-sm">Graduação em andamento</p>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="text-gray-500 text-sm mb-1">Interesse principal</p>
                  <p className="font-semibold text-lg">Desenvolvimento Web</p>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="text-gray-500 text-sm mb-1">Também exploro</p>
                  <p className="font-semibold text-lg">Design de Interfaces</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-purple-600/15 via-[#11111b] to-blue-600/10 p-8">
              <p className="text-sm text-purple-300 mb-3">
                MINHA VISÃO
              </p>
              <p className="text-xl font-semibold leading-relaxed">
                Aprender, experimentar e transformar conhecimento em projetos reais.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONHECIMENTOS */}
      <section className="bg-[#0e0e17] border-y border-white/10 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-blue-400 text-sm font-semibold tracking-[0.3em] mb-4">
            MINHA BASE
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            Conhecimentos em desenvolvimento.
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            {conhecimentos.map((item) => (
              <article
                key={item.numero}
                className="bg-[#13131e] border border-white/10 rounded-2xl p-7 hover:border-purple-400/30 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-7">
                  <span className={`font-mono text-sm ${item.cor}`}>
                    / {item.numero}
                  </span>
                  <span className="text-gray-600">✳</span>
                </div>

                <h3 className="text-2xl font-bold mb-3">
                  {item.titulo}
                </h3>

                <p className="text-gray-400">
                  {item.descricao}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FORMAÇÃO E CURSOS */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <p className="text-pink-400 text-sm font-semibold tracking-[0.3em] mb-4">
          APRENDIZADO CONTÍNUO
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-5">
          Formação e cursos.
        </h2>

        <p className="text-gray-400 max-w-2xl mb-12">
          Minha evolução acontece por meio da formação acadêmica,
          de cursos complementares e da prática em projetos.
        </p>

        <div className="space-y-4">
          {cursos.map((curso, index) => (
            <article
              key={curso.nome}
              className="grid md:grid-cols-[70px_1fr_auto] gap-4 items-center p-6 md:p-7 rounded-2xl bg-[#11111b] border border-white/10 hover:border-purple-400/30 transition"
            >
              <span className="text-purple-400 font-mono text-sm">
                0{index + 1}
              </span>

              <div>
                <h3 className="text-lg md:text-xl font-semibold mb-2">
                  {curso.nome}
                </h3>
                <p className="text-gray-500 text-sm">
                  {curso.instituicao}
                </p>
              </div>

              <span className="text-xs text-blue-300 bg-blue-400/10 border border-blue-400/20 px-3 py-2 rounded-full w-fit">
                {curso.status}
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* OBJETIVOS */}
      <section className="bg-[#0e0e17] border-t border-white/10 py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-purple-400 text-sm font-semibold tracking-[0.3em] mb-5">
            PRÓXIMOS PASSOS
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-7">
            Ainda tenho muito a construir.
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
            Quero continuar aprimorando minhas habilidades em
            desenvolvimento front-end e design de interfaces,
            criar projetos cada vez mais completos e conquistar
            experiência para construir minha carreira na tecnologia.
          </p>
        </div>
      </section>

    </main>
  );
}
