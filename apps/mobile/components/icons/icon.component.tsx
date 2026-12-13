import * as Icons from "lucide-react-native";

export function IconComponent({
  icon,
  size = 24,
  color = "#fff",
}: {
  icon: string;
  size?: number;
  color?: string;
}) {
  const LucideIcon = (Icons as any)[icon] || Icons.HelpCircle;
  return <LucideIcon size={size} color={color} />;
}
