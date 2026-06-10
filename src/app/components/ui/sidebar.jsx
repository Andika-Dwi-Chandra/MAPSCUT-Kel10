import { cn } from "./utils";

function Sidebar({ className, children, ...props }) {
  return (
    <aside className={cn("flex h-full flex-col bg-background text-foreground", className)} {...props}>
      {children}
    </aside>
  );
}

function SidebarProvider({ children }) {
  return <>{children}</>;
}

export { Sidebar, SidebarProvider };