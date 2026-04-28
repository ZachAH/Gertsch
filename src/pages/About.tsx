import { motion } from 'framer-motion';
import { PageBanner } from '../components/layout/PageBanner';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';
import { equipment } from '../data/site';

export function About() {
  return (
    <>
      <PageBanner
        eyebrow="About"
        title="A Commercial Logging Partner Ready To Mobilize Nationwide"
        description="Gertsch All Seasons LLC is positioned for commercial jobs that require reach, resilience, and disciplined execution. The focus is straightforward: get to the site, stay productive, and support the client’s larger schedule with dependable field performance."
      />

      <section className="section-padding">
        <div className="content-width grid gap-8 lg:grid-cols-[1.05fr,0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="rounded-sm border border-white/10 bg-white/[0.03] p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">Company Story</p>
            <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-white">
              Scale, Mobility, And Staying Power In The Field
            </h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-sand/80">
              <p>
                The company is built around large-acreage work where the contractor has to be ready to travel,
                coordinate, and maintain production over extended durations. That means planning for the realities
                of remote work, active jobsites, shifting conditions, and sustained output.
              </p>
              <p>
                Clients are not hiring a small local crew for a quick cleanup. They are hiring a commercial
                operator with the ability to mobilize equipment, keep people on site, and maintain momentum where
                project value, schedule, and land scale are all significant.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid gap-6 rounded-sm border border-white/10 bg-gradient-to-b from-forest-900/80 to-black/50 p-8"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">Field Capability</p>
              <h3 className="mt-4 text-2xl font-black uppercase tracking-tight text-white">
                Ready For Weeks On Site, Anywhere In The Country
              </h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-sm border border-white/10 bg-black/20 p-5">
                <p className="text-3xl font-black text-white">Nationwide</p>
                <p className="mt-2 text-sm text-sand/75">Mobilization approach built around multi-state work.</p>
              </div>
              <div className="rounded-sm border border-white/10 bg-black/20 p-5">
                <p className="text-3xl font-black text-white">Weeks+</p>
                <p className="mt-2 text-sm text-sand/75">Set up for extended on-site production when scope demands it.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="content-width">
          <SectionHeader
            eyebrow="Equipment & Fleet"
            title="Placeholder Fleet Cards Ready For Real Equipment Details"
            description="This section is structured to showcase machines, support equipment, hauling capacity, and mobilization logistics once the final fleet details are available."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {equipment.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <Card className="h-full">
                    <div className="flex h-14 w-14 items-center justify-center rounded-sm border border-ember/30 bg-ember/10">
                      <Icon className="h-6 w-6 text-ember" />
                    </div>
                    <h3 className="mt-6 text-2xl font-black uppercase tracking-tight text-white">{item.title}</h3>
                    <p className="mt-4 text-base leading-7 text-sand/80">{item.summary}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
