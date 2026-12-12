
export default function Button({
  children,
  onClick,
  variant = "primary",
  type = "button",
}) {
  const estilos = {
    primary:
      "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg hover:shadow-purple-500/20",
    secondary:
      "border border-white/15 text-white hover:bg-white/10",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-0.5 ${estilos[variant] || estilos.primary}`}
    >
      {children}
    </button>
  );
}
