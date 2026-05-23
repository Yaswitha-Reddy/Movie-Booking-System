import { cn } from "@/lib/utils";

const badgeVariants = {
  default: "bg-gray-100 text-gray-700 border-transparent",
  destructive: "bg-red-100 text-red-700 border-red-200",
  success: "bg-green-100 text-green-700 border-green-200",
  warning: "bg-amber-100 text-amber-700 border-amber-200",
  outline: "bg-transparent border-gray-200 text-gray-600",
  red: "bg-red-600 text-white border-red-700",
};

const Badge = ({ className, variant = "default", ...props }) => (
  <div
    className={cn(
      "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
      badgeVariants[variant] || badgeVariants.default,
      className
    )}
    {...props}
  />
);

export { Badge, badgeVariants };
