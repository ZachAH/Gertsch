import { motion } from 'framer-motion';

type PageBannerProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageBanner({ eyebrow, title, description }: PageBannerProps) {
  return (
    <section className="section-padding pt-32 lg:pt-36">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="content-width"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">{eyebrow}</p>
        <h1 className="mt-5 max-w-5xl text-4xl font-black uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-sand/80">{description}</p>
      </motion.div>
    </section>
  );
}
