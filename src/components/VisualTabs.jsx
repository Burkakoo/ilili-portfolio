import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const TAB_DEFS = [
  { id: 'floorPlans', label: 'Floor Plans', isCad: true },
  { id: 'renders', label: '3D Renders', isCad: false },
  { id: 'elevations', label: 'Elevations & Sections', isCad: true },
];

export default function VisualTabs({ visuals, onOpenLightbox }) {
  const [activeTab, setActiveTab] = useState('floorPlans');

  const currentTabDef = TAB_DEFS.find((t) => t.id === activeTab) || TAB_DEFS[0];
  const items = visuals?.[activeTab] || [];

  return (
    <section aria-labelledby="project-drawings-heading">
      <div className="flex flex-col gap-5 border-b border-border-subtle pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
            Technical &amp; Visual Documentation
          </span>
          <h2
            id="project-drawings-heading"
            className="mt-1 font-serif text-[28px] md:text-[40px] font-medium leading-[1.2] text-text-primary"
          >
            Project Drawings
          </h2>
        </div>

        {/* Visual Tabs Bar */}
        <div
          role="tablist"
          aria-label="Project visual categories"
          className="flex flex-wrap items-center gap-6"
        >
          {TAB_DEFS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[44px] pb-2 text-sm sm:text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold rounded-sm ${
                  isActive
                    ? 'text-text-primary font-semibold'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="visual-tab-indicator"
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-accent-gold"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gallery Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className={`mt-8 grid gap-6 ${
            items.length === 1
              ? 'grid-cols-1 max-w-4xl'
              : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {items.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() =>
                onOpenLightbox({
                  items: items.map((x) => ({ ...x, isCad: currentTabDef.isCad })),
                  index: idx,
                })
              }
              className="group relative flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-bg-surface text-left transition-all duration-200 hover:border-accent-gold/70 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
            >
              {/* CAD Drawing Protection Rule: crisp white paper framing even in Dark Mode */}
              {currentTabDef.isCad ? (
                <div className="relative w-full bg-bg-surface-alt p-3 sm:p-4">
                  <div className="relative overflow-hidden rounded-xl bg-white p-4 sm:p-6 ring-1 ring-black/5 dark:ring-white/10">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-bg-primary/90 text-accent-gold shadow-sm ring-1 ring-border-subtle transition-transform duration-200 group-hover:scale-110">
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-surface-alt">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-3.5 top-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-xs transition-transform duration-200 group-hover:scale-110">
                    <ZoomIn className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                </div>
              )}

              <div className="p-5">
                <h3 className="font-sans text-base sm:text-lg font-semibold text-text-primary group-hover:text-accent-gold transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-text-secondary">{item.caption}</p>
              </div>
            </button>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
