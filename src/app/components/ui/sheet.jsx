import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "./utils";

function Sheet({ children, ...props }) {
  return <DialogPrimitive.Root {...props}>{children}</DialogPrimitive.Root>;
}

function SheetTrigger(props) {
  return <DialogPrimitive.Trigger {...props} />;
}

function SheetClose(props) {
  return <DialogPrimitive.Close {...props} />;
}

function SheetPortal(props) {
  return <DialogPrimitive.Portal {...props} />;
}

function SheetOverlay({ className, ...props }) {
  return <DialogPrimitive.Overlay className={cn("fixed inset-0 bg-black/50", className)} {...props} />;
}

function SheetContent({ className, children, ...props }) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <DialogPrimitive.Content className={cn("fixed right-0 top-0 h-full w-[min(100vw,420px)] overflow-y-auto bg-background p-6 shadow-lg", className)} {...props}>
        {children}
      </DialogPrimitive.Content>
    </SheetPortal>
  );
}

function SheetHeader({ className, ...props }) {
  return <div className={cn("flex flex-col gap-1.5 p-4", className)} {...props} />;
}

function SheetFooter({ className, ...props }) {
  return <div className={cn("mt-auto flex flex-col gap-2 p-4", className)} {...props} />;
}

function SheetTitle({ className, ...props }) {
  return <DialogPrimitive.Title className={cn("text-lg font-semibold", className)} {...props} />;
}

function SheetDescription({ className, ...props }) {
  return <DialogPrimitive.Description className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
};