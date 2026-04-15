import React from 'react';
import { Button } from 'heroui-native/button';
import { tv, type VariantProps } from 'tailwind-variants';

const appButtonRootStyles = tv({
  base: 'w-full',
  variants: {
    tone: {
      brand: 'bg-accent',
      neutral: 'bg-default',
      subtle: 'bg-surface',
    },
  },
  defaultVariants: {
    tone: 'brand',
  },
});

const appButtonLabelStyles = tv({
  base: 'font-semibold',
  variants: {
    tone: {
      // HeroUI composition note: text classes go on `Button.Label`.
      brand: 'text-accent-foreground',
      neutral: 'text-default-foreground',
      subtle: 'text-surface-foreground',
    },
  },
  defaultVariants: {
    tone: 'brand',
  },
});

type AppButtonToneProps = VariantProps<typeof appButtonRootStyles>;

type HeroButtonProps = React.ComponentProps<typeof Button>;

type AppButtonProps = Omit<HeroButtonProps, 'children'> &
  AppButtonToneProps & {
    label: string;
  };

export function AppButton({ label, tone, className, ...props }: AppButtonProps) {
  const buttonProps = {
    ...props,
    className: appButtonRootStyles({ tone, className }),
  } as HeroButtonProps;

  return (
    <Button {...buttonProps}>
      <Button.Label className={appButtonLabelStyles({ tone })}>
        {label}
      </Button.Label>
    </Button>
  );
}
