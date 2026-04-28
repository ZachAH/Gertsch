import { motion } from 'framer-motion';
import { stats } from '../../data/site';

export function StatsBar() {
  return (
    <section className="relative z-10 -mt-12 px-6 pb-10 sm:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6 }}
        className="content-width grid gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 shadow-panel backdrop-blur-md sm:grid-cols-3"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="bg-forest-900/90 px-6 py-8 text-center">
            <p className="text-3xl font-black uppercase text-white sm:text-4xl">{stat.value}</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-sand/70">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
