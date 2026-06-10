import { cn } from "./utils";

function Breadcrumb({ className, ...props }) {
  return <nav aria-label="Breadcrumb" className={cn("flex text-sm", className)} {...props} />;
}

function BreadcrumbItem({ className, ...props }) {
  return <div className={cn("flex items-center", className)} {...props} />;
}

function BreadcrumbLink({ className, ...props }) {
  return <a className={cn("text-sm text-muted-foreground hover:text-foreground", className)} {...props} />;
}

function BreadcrumbSeparator({ className, ...props }) {
  return <span className={cn("mx-2 text-muted-foreground", className)} {...props} />;
}

export { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator };