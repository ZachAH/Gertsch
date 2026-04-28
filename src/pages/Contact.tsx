import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import { PageBanner } from '../components/layout/PageBanner';
import { Button } from '../components/ui/Button';
import { contactDetails } from '../data/site';

const projectTypes = [
  'Commercial Logging',
  'Large Scale Land Clearing',
  'Timber Sales',
  'On-Site Project Work',
];

export function Contact() {
  return (
    <>
      <PageBanner
        eyebrow="Contact"
        title="Let’s Talk About Project Scope, Location, And Schedule"
        description="Use the form below to share project details. For commercial inquiries, we’ll respond within one business day."
      />

      <section className="section-padding">
        <div className="content-width grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="rounded-sm border border-white/10 bg-gradient-to-b from-forest-900/90 to-black/50 p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">Direct Contact</p>
            <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-white">
              Commercial Clients Can Reach Us Here
            </h2>
            <div className="mt-8 space-y-6 text-sand/80">
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 text-ember" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white">Phone</p>
                  <p className="mt-2 text-base">{contactDetails.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-5 w-5 text-ember" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white">Email</p>
                  <p className="mt-2 text-base">{contactDetails.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 text-ember" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white">Coverage</p>
                  <p className="mt-2 text-base">Available for large commercial projects anywhere in the United States.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid gap-5 rounded-sm border border-white/10 bg-white/[0.03] p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" type="text" />
              <Field label="Company" type="text" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Project Location" type="text" />
              <Field label="Estimated Acreage" type="text" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-sand/70">Project Type</span>
                <select className={inputClasses} defaultValue="">
                  <option value="" disabled>
                    Select project type
                  </option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>
              <Field label="Timeline" type="text" />
            </div>
            <label className="grid gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-sand/70">Message</span>
              <textarea
                rows={6}
                className={`${inputClasses} resize-none`}
                placeholder="Share project scope, site conditions, target schedule, and any logistical considerations."
              />
            </label>

            <div className="pt-2">
              <Button type="submit">Submit Inquiry</Button>
            </div>
          </motion.form>
        </div>
      </section>
    </>
  );
}

const inputClasses =
  'w-full rounded-sm border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition placeholder:text-sand/35 focus:border-ember/50 focus:ring-2 focus:ring-ember/20';

type FieldProps = {
  label: string;
  type: string;
};

function Field({ label, type }: FieldProps) {
  return (
    <label className="grid gap-2">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-sand/70">{label}</span>
      <input type={type} className={inputClasses} />
    </label>
  );
}
