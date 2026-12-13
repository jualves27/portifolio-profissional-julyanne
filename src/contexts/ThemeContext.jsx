import { useEffect, useState } from "react";
import { ThemeContext } from "./ThemeContext";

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