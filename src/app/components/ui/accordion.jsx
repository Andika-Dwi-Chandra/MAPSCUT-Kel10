import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { cn } from "./utils";

function Accordion({ className, ...props }) {
  return <AccordionPrimitive.Root className={cn("space-y-2", className)} {...props} />;
}

function AccordionItem({ className, ...props }) {
  return <AccordionPrimitive.Item className={cn("overflow-hidden rounded-md border", className)} {...props} />;
}

function AccordionTrigger({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger className={cn("flex flex-1 items-center justify-between px-4 py-2 text-left", className)} {...props}>
        {children}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Content className={cn("overflow-hidden data-[state=open]:animate-slide-down", className)} {...props}>
      <div className="pb-4 pt-0">{children}</div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };