import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type Props = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeading({ index, eyebrow, title, description, align = 'left', className = '' }: Props) {
  return (
    <Reveal className={`${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}>
      <div className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="font-mono text-xs font-medium text-accent">/{index}</span>
        <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" aria-hidden="true" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {description && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
