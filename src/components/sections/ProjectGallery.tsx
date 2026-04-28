import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/site';
import { SectionHeader } from '../ui/SectionHeader';

type ProjectGalleryProps = {
  showHeader?: boolean;
  limit?: number;
};

const filterLabels = ['All', 'Commercial Logging', 'Large Scale Land Clearing', 'Timber Sales', 'On-Site Project Work'];

export function ProjectGallery({ showHeader = true, limit }: ProjectGalleryProps) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = projects.filter((project) =>
    activeFilter === 'All' ? true : project.type === activeFilter,
  );

  const visibleProjects = typeof limit === 'number' ? filteredProjects.slice(0, limit) : filteredProjects;

  return (
    <section className="section-padding">
      <div className="content-width">
        {showHeader ? (
          <SectionHeader
            eyebrow="Selected Work"
            title="Projects That Signal Range, Scale, And Operational Depth"
            description="A commercial client should be able to scan the portfolio and immediately understand that the company can mobilize, execute, and stay productive across diverse regions and project profiles."
          />
        ) : null}

        <div className={`${showHeader ? 'mt-10' : ''} flex flex-wrap gap-3`}>
          {filterLabels.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setActiveFilter(label)}
              className={`rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                activeFilter === label
                  ? 'border-ember bg-ember text-black'
                  : 'border-white/10 bg-white/[0.03] text-sand/80 hover:border-white/30 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="group overflow-hidden rounded-sm border border-white/10 bg-white/[0.03]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute left-5 top-5">
                  <span className="rounded-sm border border-white/10 bg-black/35 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-sand">
                    {project.type}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">{project.location}</p>
                    <h3 className="mt-3 text-xl font-black uppercase tracking-tight text-white">{project.title}</h3>
                  </div>
                  <ArrowUpRight className="h-5 w-5 flex-none text-sand/60 transition group-hover:text-ember" />
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-sm text-sand/75">
                  <span>Acreage</span>
                  <span className="font-semibold text-white">{project.acreage}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
