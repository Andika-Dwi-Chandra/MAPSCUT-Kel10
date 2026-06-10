import * as AvatarPrimitive from "@radix-ui/react-avatar";

function Avatar({ className, ...props }) {
  return <AvatarPrimitive.Root className={className} {...props} />;
}

function AvatarImage({ className, ...props }) {
  return <AvatarPrimitive.Image className={className} {...props} />;
}

function AvatarFallback({ className, ...props }) {
  return <AvatarPrimitive.Fallback className={className} {...props} />;
}

export { Avatar, AvatarFallback, AvatarImage };