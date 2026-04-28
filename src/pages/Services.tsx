import { motion } from 'framer-motion';
import { PageBanner } from '../components/layout/PageBanner';
import { ServiceCards } from '../components/sections/ServiceCards';
import { Button } from '../components/ui/Button';

export function Services() {
  return (
    <>
      <PageBanner
        eyebrow="Services"
        title="Commercial Forestry Services Structured For Serious Scope"
        description="From harvesting and timber sale execution to broad-acre clearing and extended on-site operations, our services are built for industrial schedules, multi-party coordination, and projects where production pace matters."
      />

      <ServiceCards />

      <section className="section-padding pt-0">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="content-width rounded-sm border border-white/10 bg-gradient-to-r from-forest-900 to-black px-8 py-10 lg:flex lg:items-center lg:justify-between lg:px-10"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">Operational Fit</p>
            <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-white">
              We’re Built For Complex Jobsites, Not Small One-Off Work
            </h2>
            <p className="mt-4 text-base leading-7 text-sand/80">
              Our team is structured around commercial expectations: mobilization planning, field endurance,
              equipment depth, and communication that keeps owners, developers, and project partners informed.
            </p>
          </div>
          <Button to="/contact" className="mt-6 lg:mt-0">
            Start A Project Conversation
          </Button>
        </motion.div>
      </section>
    </>
  );
}
