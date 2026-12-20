import {
  Activity,
  BarChart3,
  Binary,
  Code2,
  Coffee,
  Database,
  FileCode2,
  Globe,
  Sparkles,
  SquareTerminal,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

type IconConfig = {
  label: string;
  icon?: LucideIcon;
  tone: string;
};

const CONFIG: Record<string, IconConfig> = {
  c: { label: 'C', tone: 'border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300' },
  cpp: { label: 'C++', tone: 'border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300' },
  java: { label: 'Java', icon: Coffee, tone: 'border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300' },
  python: { label: 'Py', tone: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' },
  html: { label: 'HTML', icon: FileCode2, tone: 'border-orange-500/25 bg-orange-500/10 text-orange-700 dark:text-orange-300' },
  data: { label: 'Data', icon: BarChart3, tone: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300' },
  vscode: { label: 'VS Code', icon: SquareTerminal, tone: 'border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300' },
  claude: { label: 'Claude', icon: Sparkles, tone: 'border-orange-500/25 bg-orange-500/10 text-orange-700 dark:text-orange-300' },
  code: { label: 'Code', icon: Code2, tone: 'border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300' },
  globe: { label: 'Web', icon: Globe, tone: 'border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300' },
  chart: { label: 'Data', icon: BarChart3, tone: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300' },
  wrench: { label: 'Tools', icon: Wrench, tone: 'border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300' },
  sparkles: { label: 'AI', icon: Sparkles, tone: 'border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300' },
  database: { label: 'Data', icon: Database, tone: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300' },
  binary: { label: 'Logic', icon: Binary, tone: 'border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300' },
  activity: { label: 'Alarm', icon: Activity, tone: 'border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300' },
};

type Props = {
  name: string;
  className?: string;
};

/** Renders a consistent technology mark: a simple icon or a short typographic label. */
export function TechIcon({ name, className = 'h-11 w-11 text-lg' }: Props) {
  const config = CONFIG[name] ?? CONFIG.code;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-xl border font-display font-bold leading-none ${config.tone} ${className}`}
      aria-hidden="true"
    >
      {Icon ? (
        <Icon className="h-[46%] w-[46%]" strokeWidth={2} />
      ) : (
        <span className={name === 'html' ? 'text-[9px] tracking-tight' : 'tracking-tight'}>{config.label}</span>
      )}
    </span>
  );
}

export function toneFor(name: string) {
  return CONFIG[name]?.tone ?? CONFIG.code.tone;
}
