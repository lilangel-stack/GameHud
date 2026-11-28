import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  readonly label: string;
  readonly path: string;
  readonly icon: LucideIcon;
  readonly badge?: string | number;
}
