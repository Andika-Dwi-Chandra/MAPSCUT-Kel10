import * as CommandPrimitive from "cmdk";

function Command({ children, ...props }) {
  return <CommandPrimitive.Command {...props}>{children}</CommandPrimitive.Command>;
}

function CommandInput(props) {
  return <CommandPrimitive.CommandInput {...props} />;
}

function CommandList(props) {
  return <CommandPrimitive.CommandList {...props} />;
}

function CommandEmpty(props) {
  return <CommandPrimitive.CommandEmpty {...props} />;
}

function CommandItem(props) {
  return <CommandPrimitive.CommandItem {...props} />;
}

export { Command, CommandEmpty, CommandInput, CommandItem, CommandList };