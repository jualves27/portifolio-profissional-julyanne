
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const { tema, alternarTema } = useTheme();

  const links = [
    { nome: "Início", caminho: "/" },
    { nome: "Sobre mim", caminho: "/sobre" },
    { nome: "Projetos", caminho: "/projetos" },
    { nome: "Contato", caminho: "/contato" },
  ];

  const fecharMenu = () => setMenuAberto(false);

  return (
    <header className="sticky top-0 z-50 bg-[#09090f]/95 backdrop-blur-xl border-b border-white/[0.08]">
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" onClick={fecharMenu} className="text-2xl font-bold">
          <span className="text-white">Julyanne</span>
          <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
            .
          </span>
        </Link>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.caminho}
              to={link.caminho}
              end={link.caminho === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive
                    ? "text-purple-300"
                    : "text-gray-400 hover:text-white"
                }`
              }
            >
              {link.nome}
            </NavLink>
          ))}
        </div>

        {/* AÇÕES */}
        <div className="flex items-center gap-3">

          {/* BOTÃO DE TEMA */}
          <button
            type="button"
            onClick={alternarTema}
            aria-label="Alternar tema"
            title="Alternar tema"
            className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition text-lg"
          >
            {tema === "dark" ? "🌙" : "☀️"}
          </button>

          {/* CONTATO DESKTOP */}
          <Link
            to="/contato"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold hover:-translate-y-0.5 transition"
          >
            Vamos conversar ↗
          </Link>

          {/* MENU MOBILE */}
          <button
            type="button"
            onClick={() => setMenuAberto(!menuAberto)}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            className="md:hidden text-white text-2xl p-2"
          >
            {menuAberto ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* NAVEGAÇÃO MOBILE */}
      {menuAberto && (
        <div className="md:hidden border-t border-white/10 bg-[#11111b] px-6 py-6">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <NavLink
                key={link.caminho}
                to={link.caminho}
                end={link.caminho === "/"}
                onClick={fecharMenu}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive
                      ? "text-purple-300"
                      : "text-gray-400 hover:text-white"
                  }`
                }
              >
                {link.nome}
              </NavLink>
            ))}

            <Link
              to="/contato"
              onClick={fecharMenu}
              className="text-center mt-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold"
            >
              Vamos conversar ↗
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
