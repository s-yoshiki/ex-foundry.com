import { BarChart3, BookOpen, Gamepad2, Wrench } from 'lucide-react';
import type { ApplicationCategory } from '../types/application';

export const CATEGORY_ICONS: Record<ApplicationCategory, typeof Wrench> = {
  data: BarChart3,
  education: BookOpen,
  entertainment: Gamepad2,
  tool: Wrench,
};
