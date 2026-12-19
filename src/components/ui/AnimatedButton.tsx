import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface AnimatedButtonProps {
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline';
  showArrow?: boolean;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

export function AnimatedButton({
  to,
  onClick,
  type = 'button',
  variant = 'primary',
  showArrow = true,
  disabled = false,
  className = '',
  children,
}: AnimatedButtonProps) {
  const variantClasses =
    variant === 'primary'
      ? 'bg-muted-blue text-pure-white hover:bg-charcoal border border-transparent'
      : variant === 'secondary'
      ? 'bg-pure-white text-charcoal border border-charcoal hover:bg-soft-off-white hover:border-muted-blue hover:text-muted-blue'
      : 'bg-transparent text-charcoal border border-charcoal hover:bg-muted-blue hover:border-muted-blue hover:text-pure-white';

  const baseClasses = `group inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm uppercase font-label text-label-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${variantClasses} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (to) {
    return (
      <motion.div
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block"
      >
        <Link to={to} className={baseClasses}>
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className={baseClasses}
    >
      {content}
    </motion.button>
  );
}
