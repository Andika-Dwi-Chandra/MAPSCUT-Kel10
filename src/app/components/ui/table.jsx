import { cn } from "./utils";

function Table({ className, ...props }) {
  return <div className={cn("w-full overflow-hidden rounded-md border", className)} {...props} />;
}

function TableHeader({ className, ...props }) {
  return <div className={cn("border-b bg-muted px-4 py-2 text-left text-sm font-semibold text-foreground", className)} {...props} />;
}

function TableBody({ className, ...props }) {
  return <div className={cn("divide-y border-b", className)} {...props} />;
}

function TableRow({ className, ...props }) {
  return <div className={cn("flex items-center px-4 py-2", className)} {...props} />;
}

function TableHead({ className, ...props }) {
  return <div className={cn("flex-1 text-sm font-semibold text-foreground", className)} {...props} />;
}

function TableCell({ className, ...props }) {
  return <div className={cn("flex-1 text-sm text-muted-foreground", className)} {...props} />;
}

function TableCaption({ className, ...props }) {
  return <div className={cn("px-4 py-2 text-xs text-muted-foreground", className)} {...props} />;
}

export { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow };