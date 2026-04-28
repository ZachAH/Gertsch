import { forwardRef, type ButtonHTMLAttributes, type ReactNode, type Ref } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type ButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary';
};

type ButtonAsButton = ButtonProps & ButtonHTMLAttributes<HTMLButtonElement> & { to?: never };
type ButtonAsLink = ButtonProps & LinkProps & { to: string };

const baseStyles =
  'inline-flex items-center justify-center rounded-sm border px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] transition duration-300 focus:outline-none focus:ring-2 focus:ring-ember/60 focus:ring-offset-2 focus:ring-offset-forest-950';

const variants = {
  primary:
    'border-ember bg-ember text-black hover:border-[#efbc32] hover:bg-[#efbc32] hover:shadow-[0_0_30px_rgba(212,160,23,0.2)]',
  secondary:
    'border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10',
};

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonAsButton | ButtonAsLink>(
  ({ children, className = '', variant = 'primary', ...props }, ref) => {
    const styles = `${baseStyles} ${variants[variant]} ${className}`;

    if ('to' in props && props.to) {
      const linkProps = props as ButtonAsLink;
      return (
        <Link ref={ref as Ref<HTMLAnchorElement>} className={styles} {...linkProps}>
          {children}
        </Link>
      );
    }

    const buttonProps = props as ButtonAsButton;

    return (
      <button ref={ref as Ref<HTMLButtonElement>} className={styles} {...buttonProps}>
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
