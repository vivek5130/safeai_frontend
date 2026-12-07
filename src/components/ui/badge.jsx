import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils.js';

const badgeVariants = cva('ui-badge', {
  variants: { variant: { default: 'ui-badge-default', secondary: 'ui-badge-secondary', warning: 'ui-badge-warning', outline: 'ui-badge-outline' } },
  defaultVariants: { variant: 'default' }
});

export function Badge({ className, variant, ...props }) { return <span className={cn(badgeVariants({ variant }), className)} {...props} />; }
