
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#09090f] border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="flex flex-col md:flex-row justify-between gap-10">

          {/* IDENTIDADE */}
          <div className="max-w-sm">
            <Link to="/" className="text-3xl font-bold">
              Julyanne
              <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
                .
              </span>
            </Link>

            <p className="text-gray-400 mt-4 leading-relaxed">
              Estudante de ADS, apaixonada por tecnologia,
              desenvolvimento e design de interfaces.
            </p>
          </div>

          {/* NAVEGAÇÃO */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest text-purple-400 mb-5">
              NAVEGAÇÃO
            </h3>

            <div className="flex flex-col gap-3 text-gray-400">
              <Link to="/" className="hover:text-white transition">
                Início
              </Link>

              <Link to="/sobre" className="hover:text-white transition">
                Sobre mim
              </Link>

              <Link to="/projetos" className="hover:text-white transition">
                Projetos
              </Link>

              <Link to="/contato" className="hover:text-white transition">
                Contato
              </Link>
            </div>
          </div>

          {/* REDES */}
          <div>
            <h3 className="text-sm font-semibold tracking-widest text-blue-400 mb-5">
              CONECTE-SE
            </h3>

            <div className="flex flex-col gap-3 text-gray-400">
              <a
                href="https://github.com/jualves27"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>

        {/* CRÉDITOS */}
        <div className="border-t border-white/10 mt-12 pt-7 flex flex-col md:flex-row justify-between gap-3 text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} Julyanne. Todos os direitos reservados.
          </p>

          <p>
            Desenvolvido com criatividade e tecnologia ♡
          </p>
        </div>

      </div>
    </footer>
  );
}
