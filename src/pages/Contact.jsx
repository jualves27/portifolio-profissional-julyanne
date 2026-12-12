
export default function Contact() {
  return (
    <main className="min-h-screen bg-[#09090f] text-white">

      {/* APRESENTAÇÃO */}
      <section className="relative overflow-hidden px-6 pt-24 pb-16">
        <div className="absolute top-10 right-0 w-80 h-80 bg-purple-600/10 blur-[120px] rounded-full" />

        <div className="relative max-w-7xl mx-auto">
          <p className="text-purple-400 text-sm font-semibold tracking-[0.3em] mb-5">
            VAMOS CONVERSAR?
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-7">
            Toda boa ideia
            <span className="block bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
              começa com uma conversa.
            </span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            Gostou dos meus projetos ou deseja conversar sobre
            tecnologia, desenvolvimento ou uma possível colaboração?
            Será um prazer conhecer sua ideia!
          </p>
        </div>
      </section>

      {/* CONTATOS */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 gap-6">

          {/* GITHUB */}
          <article className="group relative overflow-hidden bg-[#11111b] border border-white/10 rounded-2xl p-8 md:p-10 hover:border-purple-400/40 transition-all duration-300">
            <div className="absolute -right-16 -top-16 w-48 h-48 bg-purple-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition" />

            <div className="relative">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-purple-500/10 border border-purple-400/20 text-2xl text-purple-300 mb-8">
                &lt;/&gt;
              </div>

              <p className="text-purple-400 text-xs font-semibold tracking-widest mb-3">
                MEUS PROJETOS
              </p>

              <h2 className="text-3xl font-bold mb-4">
                GitHub
              </h2>

              <p className="text-gray-400 leading-relaxed mb-9">
                Explore meus repositórios, conheça os projetos
                que desenvolvi e acompanhe minha evolução
                na programação.
              </p>

              <a
                href="https://github.com/jualves27"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 font-semibold hover:scale-105 transition"
              >
                Acessar meu GitHub
                <span>↗</span>
              </a>
            </div>
          </article>

          {/* LINKEDIN */}
          <article className="group relative overflow-hidden bg-[#11111b] border border-white/10 rounded-2xl p-8 md:p-10 hover:border-blue-400/40 transition-all duration-300">
            <div className="absolute -right-16 -top-16 w-48 h-48 bg-blue-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition" />

            <div className="relative">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-500/10 border border-blue-400/20 text-2xl font-bold text-blue-300 mb-8">
                in
              </div>

              <p className="text-blue-400 text-xs font-semibold tracking-widest mb-3">
                MINHA TRAJETÓRIA
              </p>

              <h2 className="text-3xl font-bold mb-4">
                LinkedIn
              </h2>

              <p className="text-gray-400 leading-relaxed mb-9">
                Conheça minha trajetória acadêmica, acompanhe
                meus aprendizados e conecte-se comigo
                profissionalmente.
              </p>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-xl border border-white/15 font-semibold hover:bg-white/5 transition"
              >
                Acessar meu LinkedIn
                <span>↗</span>
              </a>
            </div>
          </article>

        </div>
      </section>

      {/* MENSAGEM FINAL */}
      <section className="border-t border-white/10 bg-[#0e0e17] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-pink-400 text-sm font-semibold tracking-[0.3em] mb-5">
            ATÉ A PRÓXIMA!
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Vamos construir algo interessante?
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed">
            Estou sempre aberta a aprender, trocar experiências
            e descobrir novas possibilidades no universo da tecnologia.
          </p>
        </div>
      </section>

    </main>
  );
}
