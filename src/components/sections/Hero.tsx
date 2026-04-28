import { motion } from 'framer-motion';
import { MapPinned } from 'lucide-react';
import heroImage from '../../assets/images/hero_1.png';
import { Button } from '../ui/Button';

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Commercial logging site" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,8,5,0.88)_0%,rgba(3,8,5,0.7)_42%,rgba(3,8,5,0.5)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,160,23,0.16),transparent_24%)]" />
      </div>

      <div className="content-width relative flex min-h-screen items-end px-6 pb-20 pt-32 sm:px-8 lg:px-12 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-sm border border-white/15 bg-black/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-sand">
            <MapPinned className="h-4 w-4 text-ember" />
            Multi-State Commercial Operations
          </div>
          <h1 className="max-w-5xl text-5xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Commercial Logging & Large Scale Land Clearing. We Go Where the Work Is.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-sand/85 sm:text-xl">
            Gertsch All Seasons LLC supports major timber, clearing, and on-site project work across the
            United States with the crew capacity, field endurance, and mobilization discipline large jobs demand.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button to="/contact">Discuss Your Project</Button>
            <Button to="/portfolio" variant="secondary">
              View Project Portfolio
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
