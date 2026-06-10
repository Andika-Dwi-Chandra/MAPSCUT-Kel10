import { cn } from "./utils";

function Alert({ className, variant = "default", ...props }) {
  return (
    <div
      className={cn(
        "rounded-lg border p-4 text-sm",
        variant === "default" && "bg-background text-foreground border-border",
        variant === "destructive" && "bg-destructive/10 text-destructive border-destructive",
        className,
      )}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }) {
  return <h4 className={cn("mb-1 font-medium leading-none", className)} {...props} />;
}

function AlertDescription({ className, ...props }) {
  return <p className={cn("text-sm leading-snug text-muted-foreground", className)} {...props} />;
}

export { Alert, AlertDescription, AlertTitle };