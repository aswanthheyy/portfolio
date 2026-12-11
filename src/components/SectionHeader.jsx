import { useReveal } from '../hooks/useReveal';

export default function SectionHeader({ eyebrow, title, subtitle }) {
  const [ref, isVisible] = useReveal(0.05);

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} mb-12 border-b border-[#1F2028] pb-6`}
    >
      <p className="font-mono text-xs font-medium tracking-widest text-red-400 uppercase">
        {eyebrow}
      </p>
      <div className="mt-2.5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <h2 className="font-serif text-3xl font-medium tracking-tight text-[#FAFAFA] sm:text-4xl">
          {title}
        </h2>
        {subtitle && (
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
