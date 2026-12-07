import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/utils.js';

const buttonVariants = cva('ui-button', {
  variants: {
    variant: { default: 'ui-button-primary', outline: 'ui-button-outline', ghost: 'ui-button-ghost', secondary: 'ui-button-secondary' },
    size: { default: 'ui-button-md', sm: 'ui-button-sm', icon: 'ui-button-icon' }
  },
  defaultVariants: { variant: 'default', size: 'default' }
});

export const Button = React.forwardRef(function Button(
  { asChild = false, className, variant, size, type = 'button', ...props },
  ref
) {
  const Component = asChild ? Slot : 'button';
  return <Component ref={ref} type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
});
