import { motion } from 'framer-motion';
import { services } from '../../data/site';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';

export function ServiceCards() {
  return (
    <section className="section-padding">
      <div className="content-width">
        <SectionHeader
          eyebrow="Core Services"
          title="Built For High-Value Forestry And Clearing Work"
          description="Our work is structured around commercial scope, complex logistics, and field execution that holds up under real production demands."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <Card className="h-full border-white/12 bg-gradient-to-br from-white/[0.05] to-white/[0.02]">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-sm border border-ember/30 bg-ember/10">
                    <Icon className="h-6 w-6 text-ember" />
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white">{service.title}</h3>
                  <p className="mt-4 text-base leading-7 text-sand/80">{service.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
