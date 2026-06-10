import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "./utils";

function Slider({ className, ...props }) {
  return (
    <SliderPrimitive.Root className={cn("relative flex w-full touch-none select-none items-center", className)} {...props}>
      <SliderPrimitive.Track className="relative h-2 flex-1 overflow-hidden rounded-full bg-muted">
        <SliderPrimitive.Range className="absolute h-full bg-primary" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full bg-primary shadow" />
    </SliderPrimitive.Root>
  );
}

export { Slider };