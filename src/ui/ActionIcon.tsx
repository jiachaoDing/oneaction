import { 
  LayoutTemplate, 
  GlassWater, 
  Activity, 
  PenLine, 
  BookOpen, 
  Circle, 
  Send, 
  Move, 
  Monitor, 
  MailX, 
  Sprout, 
  Layers, 
  Trash2, 
  Disc, 
  Package, 
  Calendar, 
  MailMinus, 
  Smartphone, 
  Music, 
  Wind,
  type LucideProps
} from 'lucide-react';
import type { ComponentType } from 'react';

const iconMap: Record<string, ComponentType<LucideProps>> = {
  LayoutTemplate,
  GlassWater,
  Activity,
  PenLine,
  BookOpen,
  Circle,
  Send,
  Move,
  Monitor,
  MailX,
  Sprout,
  Layers,
  Trash2,
  Disc,
  Package,
  Calendar,
  MailMinus,
  Smartphone,
  Music,
  Wind
};

interface ActionIconProps extends LucideProps {
  name: string;
}

export function ActionIcon({ name, ...props }: ActionIconProps) {
  const IconComponent = iconMap[name];

  if (!IconComponent) {
    return null;
  }

  return <IconComponent {...props} />;
}
