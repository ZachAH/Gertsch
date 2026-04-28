import { Link } from 'react-router-dom';
import { contactDetails } from '../../data/site';

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40">
      <div className="content-width grid gap-12 px-6 py-14 sm:px-8 lg:grid-cols-[1.4fr,1fr,1fr] lg:px-12">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">Gertsch All Seasons LLC</p>
          <h3 className="mt-4 text-2xl font-black uppercase tracking-tight text-white">
            Large Scale. Any Location. Any Distance.
          </h3>
          <p className="mt-4 text-sm leading-7 text-sand/75">
            Commercial logging and land clearing partner for timber companies, developers,
            municipalities, and major landowners who need proven field execution across the United States.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-white">Quick Links</p>
          <div className="mt-5 flex flex-col gap-3">
            {footerLinks.map((link) => (
              <Link key={link.to} to={link.to} className="text-sm text-sand/80 transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-white">Contact</p>
          <div className="mt-5 space-y-3 text-sm text-sand/80">
            <p>{contactDetails.phone}</p>
            <p>{contactDetails.email}</p>
            <p>Serving commercial projects nationwide</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
