import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "./utils";

function Drawer({ children, ...props }) {
  return <DialogPrimitive.Root {...props}>{children}</DialogPrimitive.Root>;
}

function DrawerTrigger(props) {
  return <DialogPrimitive.Trigger {...props} />;
}

function DrawerContent({ className, children, ...props }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className={cn("fixed inset-0 bg-black/50")} />
      <DialogPrimitive.Content className={cn("fixed left-0 top-0 h-full w-[min(100vw,320px)] overflow-y-auto bg-background p-6 shadow-lg", className)} {...props}>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

function DrawerClose(props) {
  return <DialogPrimitive.Close {...props} />;
}

export { Drawer, DrawerClose, DrawerContent, DrawerTrigger };