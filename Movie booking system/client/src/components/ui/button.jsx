import { cn } from "@/lib/utils";

const buttonVariants = ({ variant = "default", size = "default" } = {}) => {
  const base =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    default: "bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-600/30 active:scale-[0.98]",
    outline: "border border-gray-200 bg-transparent text-gray-700 hover:bg-gray-50 hover:border-gray-300",
    ghost: "text-gray-700 hover:bg-gray-100 hover:text-gray-900",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
    destructive: "bg-red-600 text-white hover:bg-red-700",
    link: "text-red-600 underline-offset-4 hover:underline",
    dark: "bg-gray-900 text-white hover:bg-gray-800",
  };

  const sizes = {
    default: "px-4 py-2.5",
    sm: "px-3 py-1.5 text-xs",
    lg: "px-6 py-3 text-base",
    icon: "p-2 w-9 h-9",
  };

  return cn(base, variants[variant] || variants.default, sizes[size] || sizes.default);
};

const Button = ({ className, variant = "default", size = "default", ...props }) => (
  <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
);

export { Button, buttonVariants };
