import {
  Activity,
  Building2,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  ListChecks,
  Plane,
  Sparkles,
  Stethoscope,
  UsersRound,
} from "lucide-react";

const icons = {
  Activity,
  Building2,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  ListChecks,
  Plane,
  Sparkles,
  Stethoscope,
  UsersRound,
};

export function IconMapper({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = icons[name as keyof typeof icons] ?? Sparkles;
  return <Icon size={size} />;
}
