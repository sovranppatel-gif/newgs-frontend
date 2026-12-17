import {
  Bot,
  Briefcase,
  Building2,
  CloudCog,
  Code2,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  LifeBuoy,
  MessageSquare,
  Network,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Smartphone,
  Target,
  Truck,
} from "lucide-react";

const iconMap = {
  Code2,
  Globe,
  Smartphone,
  Bot,
  Layers,
  CloudCog,
  HeartPulse,
  ShoppingBag,
  Landmark,
  GraduationCap,
  Factory,
  Truck,
  Building2,
  Briefcase,
  Target,
  Sliders,
  MessageSquare,
  Network,
  ShieldCheck,
  LifeBuoy,
};

export default function IconResolver({ name, className = "h-5 w-5" }) {
  const IconComponent = iconMap[name] || Code2;
  return <IconComponent className={className} aria-hidden="true" />;
}
