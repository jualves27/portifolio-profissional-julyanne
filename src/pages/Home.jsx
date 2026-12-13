
import { Link } from "react-router-dom";
import PokemonSection from "../components/PokemonSection";

export default function Home() {
  return (
    <div className="bg-[#09090f] text-white overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-[85vh] flex items-center">
        <div className="absolute top-20 right-0 w-64 h-64 md:w-80 md:h-80 bg-purple-600/10 blur-[100px] md:blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 md:w-80 md:h-80 bg-blue-500/10 blur-[100px] md:blur-[120px] rounded-full pointer-events-none" />

        <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-6 py-16 sm:py-20 md:py-24 grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">

          {/* TEXTO */}
          <div className="min-w-0">
            <div className="inline-flex max-w-full items-center gap-3 border border-white/10 rounded-full px-4 py-2 mb-7 md:mb-8 bg-white/[0.03]">
              <span className="w-2 h-2 shrink-0 rounded-full bg-purple-400 animate-pulse" />
              <span className="text-xs sm:text-sm text-gray-300">
                Estudante de ADS · Desenvolvedora em formação
              </span>
            </div>

            <p className="text-purple-400 font-semibold tracking-[0.2em] md:tracking-[0.25em] text-xs sm:text-sm mb-5">
              OLÁ, EU SOU JULYANNE
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.12] tracking-tight mb-7">
              Criatividade que
              <span className="block bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
                ganha vida
              </span>
              através da tecnologia.
            </h1>

            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mb-8 md:mb-9">
              Estudo e desenvolvo experiências digitais unindo
              programação, design e criatividade. Meu foco é
              transformar ideias em interfaces funcionais,
              intuitivas e visualmente interessantes.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                to="/projetos"
                className="w-full sm:w-auto text-center px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 font-semibold hover:scale-105 transition"
              >
                Explorar projetos ↗
              </Link>

              <Link
                to="/contato"
                className="w-full sm:w-auto text-center px-7 py-3.5 rounded-xl border border-white/15 hover:bg-white/5 font-semibold transition"
              >
                Vamos conversar
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-5 mt-12 md:mt-14">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white">ADS</p>
                <p className="text-sm text-gray-500">Formação</p>
              </div>

              <div>
                <p className="text-xl sm:text-2xl font-bold text-white">Front-end</p>
                <p className="text-sm text-gray-500">Área de interesse</p>
              </div>

              <div>
                <p className="text-xl sm:text-2xl font-bold text-white">UI/UX</p>
                <p className="text-sm text-gray-500">Design</p>
              </div>
            </div>
          </div>

          {/* PAINEL VISUAL */}
          <div className="relative min-w-0 mt-4 lg:mt-0">
            <div className="absolute -inset-3 md:-inset-5 bg-gradient-to-br from-purple-600/20 via-blue-500/10 to-pink-500/20 blur-3xl rounded-full pointer-events-none" />

            <div className="relative bg-[#11111b] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">

              <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b border-white/10">
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-400" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400" />
                  <span className="w-3 h-3 rounded-full bg-green-400" />
                </div>

                <span className="text-xs text-gray-500">
                  julyanne.jsx
                </span>

                <span className="text-xs text-purple-400">
                  React
                </span>
              </div>

              <div className="p-5 sm:p-7 md:p-9 pb-12 md:pb-20 font-mono text-xs sm:text-sm leading-7 sm:leading-8 overflow-x-auto">
                <p className="text-gray-500">// um pouco sobre mim</p>

                <p>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-300">julyanne</span> = {"{"}
                </p>

                <p className="pl-4 sm:pl-6">
                  <span className="text-pink-300">formacao</span>:{" "}
                  <span className="text-green-300">'ADS'</span>,
                </p>

                <p className="pl-4 sm:pl-6">
                  <span className="text-pink-300">interesses</span>: [
                </p>

                <p className="pl-7 sm:pl-10 text-green-300">'Desenvolvimento Web',</p>
                <p className="pl-7 sm:pl-10 text-green-300">'UI/UX Design',</p>
                <p className="pl-7 sm:pl-10 text-green-300">'Tecnologia'</p>

                <p className="pl-4 sm:pl-6">],</p>

                <p className="pl-4 sm:pl-6">
                  <span className="text-pink-300">objetivo</span>:{" "}
                  <span className="text-green-300">'Criar e evoluir'</span>
                </p>

                <p>{"}"}</p>

                <div className="mt-10 md:mt-14 border-t border-white/10 pt-7 md:pt-8">
                  <p className="text-gray-500 mb-3">
                    // construindo meu próximo projeto...
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="w-2 h-2 shrink-0 rounded-full bg-purple-400 animate-pulse" />
                    <span className="text-purple-300">
                      Sempre aprendendo, sempre criando.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* FOCO ATUAL */}
            <div className="absolute -bottom-8 left-3 md:-bottom-10 md:-left-10 bg-[#191927] border border-white/10 rounded-xl p-4 shadow-xl">
              <p className="text-xs text-gray-500 mb-1">
                FOCO ATUAL
              </p>

              <p className="text-sm font-semibold">
                <span className="text-blue-400">React</span> +{" "}
                <span className="text-pink-400">Design</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ÁREAS DE INTERESSE */}
      <section className="border-t border-white/10 bg-[#0e0e17] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <p className="text-purple-400 text-sm font-semibold tracking-widest mb-3">
            O QUE ME MOVE
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-9 md:mb-12">
            Tecnologia com propósito e criatividade.
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">

            <div className="p-6 sm:p-7 rounded-2xl bg-[#151521] border border-white/10 hover:border-purple-400/50 transition">
              <span className="text-3xl text-purple-400">⌘</span>
              <h3 className="text-xl font-bold mt-5 mb-3">
                Desenvolvimento
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Construção de sites e aplicações com foco em
                funcionalidade, organização e experiência.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#151521] border border-white/10 hover:border-blue-400/50 transition">
              <span className="text-3xl text-blue-400">✳</span>
              <h3 className="text-xl font-bold mt-5 mb-3">
                Design de interfaces
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Interesse em criar interfaces intuitivas,
                organizadas e visualmente consistentes.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#151521] border border-white/10 hover:border-pink-400/50 transition sm:col-span-2 md:col-span-1">
              <span className="text-3xl text-pink-400">↗</span>
              <h3 className="text-xl font-bold mt-5 mb-3">
                Aprendizado contínuo
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Evolução constante por meio de estudos,
                experimentação e projetos práticos.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* DEMONSTRAÇÃO DA API */}
      <PokemonSection />

      {/* CHAMADA FINAL */}
      <section className="py-16 md:py-24 text-center px-5 sm:px-6">
        <p className="text-purple-400 text-sm font-semibold tracking-widest mb-4">
          VAMOS CRIAR?
        </p>

        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-6">
          Ideias se tornam possibilidades.
        </h2>

        <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto mb-8 md:mb-9 leading-relaxed">
          Conheça meus projetos e acompanhe minha evolução
          no universo da tecnologia.
        </p>

        <Link
          to="/projetos"
          className="inline-block w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 font-semibold hover:scale-105 transition"
        >
          Conhecer projetos ↗
        </Link>
      </section>

    </div>
  );
}
