import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { cn } from '../../lib/utils.js';

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export function TooltipContent({ className, sideOffset = 6, ...props }) {
  return <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content className={cn('ui-tooltip-content', className)} sideOffset={sideOffset} {...props} />
  </TooltipPrimitive.Portal>;
}
