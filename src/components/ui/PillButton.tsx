import React from 'react';

interface PillButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: 'white' | 'gradient' | 'outline' | 'dark';
  showDot?: boolean;
  className?: string;
  type?: 'button' | 'submit';
  icon?: React.ReactNode;
}

export const PillButton: React.FC<PillButtonProps> = ({
  label,
  onClick,
  href,
  target,
  rel,
  variant = 'white',
  showDot = true,
  className = '',
  type = 'button',
  icon,
}) => {
  const variantStyles = {
    white: 'bg-white text-[#111111] hover:bg-[#F4EFE9]',
    gradient: 'accent-gradient text-white shadow-[0_10px_30px_rgba(241,107,13,0.28)]',
    outline:
      'bg-white/10 text-white border border-white/25 backdrop-blur-md hover:bg-white/20 hover:border-white/50',
    dark: 'bg-[#161616] text-white border border-white/20 hover:border-[#F16B0D]',
  }[variant];

  const dotColor = {
    white: 'bg-[#070707]',
    gradient: 'bg-white',
    outline: 'bg-[#F16B0D]',
    dark: 'bg-[#F16B0D]',
  }[variant];

  const content = (
    <span className="inline-flex items-center gap-2.5">
      {showDot && (
        <span
          className={`inline-block w-2 h-2 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-125 ${dotColor}`}
        />
      )}
      <span className="inline-flex items-center" aria-label={label}>
        {label.split('').map((char, idx) => (
          <span key={idx} className="roll-char-wrap" aria-hidden="true">
            <span
              className="roll-char"
              style={{
                transitionDelay: `${Math.min(idx * 14, 220)}ms`,
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          </span>
        ))}
      </span>
      {icon && <span className="inline-flex items-center ml-0.5">{icon}</span>}
    </span>
  );

  const baseClasses = `group roll-link inline-flex items-center justify-center rounded-full px-6 py-3.5 md:px-7 md:py-3.5 text-sm md:text-[15px] font-medium tracking-[-0.01em] transition-all duration-300 cursor-pointer select-none ${variantStyles} ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={baseClasses}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses}>
      {content}
    </button>
  );
};
