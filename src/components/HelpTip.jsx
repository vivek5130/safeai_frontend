import { Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip.jsx';

export function HelpTip({ label, children, side = 'top' }) {
  return <Tooltip>
    <TooltipTrigger asChild>
      <button className="help-tip" type="button" aria-label={label}>
        <Info size={13} aria-hidden="true" />
      </button>
    </TooltipTrigger>
    <TooltipContent side={side}>{children}</TooltipContent>
  </Tooltip>;
}
