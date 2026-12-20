import { Download } from 'lucide-react';
import { profile } from '../data/profile';
import { useToast } from './Toast';

type Props = {
  className?: string;
  label?: string;
  variant?: 'primary' | 'ghost';
  onClick?: () => void;
};

/**
 * Downloads the resume when profile.resumeUrl is set.
 * Until then it explains the real status instead of opening a broken link.
 */
export function ResumeButton({ className = '', label = 'Resume', variant = 'ghost', onClick }: Props) {
  const showToast = useToast();
  const classes = `btn btn-sm ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} ${className}`;

  if (profile.resumeUrl) {
    return (
      <a
        href={profile.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
        aria-label={`Download ${profile.name} resume (PDF)`}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        {label}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      onClick={() => {
        onClick?.();
        showToast('Resume is not uploaded yet. It will be available here soon.');
      }}
      title="Resume PDF will be added soon"
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      {label}
    </button>
  );
}
