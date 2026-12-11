import { useState } from 'react';
import { Activity, Cpu, Globe, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

const CATEGORY_ICONS = {
  tools: Terminal,
  domains: Activity,
  protocols: Globe,
  analytical: Cpu,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [ref, isVisible] = useReveal();

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="border-t border-[#1F2028] bg-[#090A0D] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Skills & Technologies"
          title="Tools, protocols, and analytical foundations."
          subtitle="Technologies and concepts studied and practiced through coursework, security training, and hands-on labs."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-lg border px-4 py-2 text-xs font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'border-red-500/60 bg-red-600/15 text-red-300'
                : 'border-[#1F2028] bg-[#0F1014] text-[#A1A1AA] hover:border-red-500/35 hover:text-[#F5F5F7]'
            }`}
          >
            All Categories
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-lg border px-4 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-red-500/60 bg-red-600/15 text-red-300'
                    : 'border-[#1F2028] bg-[#0F1014] text-[#A1A1AA] hover:border-red-500/35 hover:text-[#F5F5F7]'
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Category Grid */}
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} grid gap-6 ${
            visibleCategories.length === 1 ? 'grid-cols-1' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Terminal;
            const isRedPrimary = category.accent === 'emerald';

            return (
              <div key={category.id} className="dark-card-hover p-6 sm:p-8">
                <div className="flex items-start gap-3.5 border-b border-[#1F2028] pb-5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1F2028] bg-[#060608] ${
                      isRedPrimary ? 'text-red-400' : 'text-[#E4E4E7]'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#FAFAFA]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#A1A1AA]">{category.description}</p>
                  </div>
                </div>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-lg border border-[#1F2028] bg-[#060608]/85 px-3.5 py-2.5"
                    >
                      <p className="text-sm font-medium text-[#E4E4E7]">{item.name}</p>
                      <p className="mt-0.5 text-xs text-[#71717A]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
