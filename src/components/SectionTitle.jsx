
export default function SectionTitle({
  subtitle,
  title,
  description,
  light = false,
}) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      <span className="text-[#c49a55] uppercase tracking-[3px] font-bold text-xs">
        {subtitle}
      </span>

      <h2 className={`text-3xl md:text-4xl font-bold mt-3 ${
        light ? 'text-white' : 'text-[#172b3a]'
      }`}>
        {title}
      </h2>

      <p className={`mt-4 leading-relaxed ${
        light ? 'text-gray-300' : 'text-gray-500'
      }`}>
        {description}
      </p>
    </div>
  )
}
