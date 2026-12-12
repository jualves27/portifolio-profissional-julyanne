
import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(() => {
    return localStorage.getItem("tema") || "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", tema === "dark");
    document.documentElement.classList.toggle("light", tema === "light");

    localStorage.setItem("tema", tema);
  }, [tema]);

  function alternarTema() {
    setTema((temaAtual) =>
      temaAtual === "dark" ? "light" : "dark"
    );
  }

  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const contexto = useContext(ThemeContext);

  if (!contexto) {
    throw new Error("useTheme deve ser usado dentro de ThemeProvider");
  }

  return contexto;
}
