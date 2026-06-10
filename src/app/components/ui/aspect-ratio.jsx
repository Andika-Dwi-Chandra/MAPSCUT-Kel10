import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";

function AspectRatio({ ratio = 4 / 3, ...props }) {
  return <AspectRatioPrimitive.Root ratio={ratio} {...props} />;
}

export { AspectRatio };