
export default function Card({
  title,
  description,
  children,
  className = "",
}) {
  return (
    <article
      className={`group relative overflow-hidden bg-[#11111b] border border-white/10 rounded-2xl p-7 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:shadow-xl hover:shadow-purple-500/10 ${className}`}
    >
      <div className="absolute -right-16 -top-16 w-40 h-40 bg-purple-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative">
        {title && (
          <h2 className="text-2xl font-bold text-white mb-4">
            {title}
          </h2>
        )}

        {description && (
          <p className="text-gray-400 leading-relaxed mb-5">
            {description}
          </p>
        )}

        {children}
      </div>
    </article>
  );
}
