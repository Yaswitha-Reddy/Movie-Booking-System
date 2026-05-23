import { cn } from "@/lib/utils";

// ── Card ────────────────────────────────────────────────────
const Card = ({ className, ...props }) => (
  <div className={cn("rounded-xl border border-gray-200 bg-white shadow-sm", className)} {...props} />
);

const CardHeader = ({ className, ...props }) => (
  <div className={cn("flex flex-col space-y-1.5 p-5", className)} {...props} />
);

const CardTitle = ({ className, ...props }) => (
  <h3 className={cn("font-bold leading-tight tracking-tight text-gray-900", className)} {...props} />
);

const CardContent = ({ className, ...props }) => (
  <div className={cn("p-5 pt-0", className)} {...props} />
);

const CardFooter = ({ className, ...props }) => (
  <div className={cn("flex items-center p-5 pt-0", className)} {...props} />
);

export { Card, CardHeader, CardTitle, CardContent, CardFooter };
