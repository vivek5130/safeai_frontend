import * as PopoverPrimitive from '@radix-ui/react-popover';
import { cn } from '../../lib/utils.js';

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverContent = ({ className, align = 'start', sideOffset = 8, ...props }) => (
  <PopoverPrimitive.Portal><PopoverPrimitive.Content className={cn('ui-popover-content', className)} align={align} sideOffset={sideOffset} {...props} /></PopoverPrimitive.Portal>
);
