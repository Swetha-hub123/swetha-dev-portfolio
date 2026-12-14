import {
  Cloud,
  Database,
  Gamepad2,
  GitBranch,
  LayoutTemplate,
  Server,
  ShieldCheck,
  type LucideProps,
} from "lucide-react";

const icons = {
  server: Server,
  shield: ShieldCheck,
  database: Database,
  git: GitBranch,
  gamepad: Gamepad2,
  layout: LayoutTemplate,
  cloud: Cloud,
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: LucideProps & { name: IconName }) {
  const Cmp = icons[name];
  return <Cmp aria-hidden {...props} />;
}
