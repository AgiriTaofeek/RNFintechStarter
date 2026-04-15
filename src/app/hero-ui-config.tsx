import type { HeroUINativeConfig } from 'heroui-native/provider';

export const heroUiConfig: HeroUINativeConfig = {
  textProps: {
    // Global text defaults from Provider handbook.
    allowFontScaling: true,
    adjustsFontSizeToFit: false,
    maxFontSizeMultiplier: 1.5,
    minimumFontScale: 0.9,
  },
  devInfo: {
    // Keep HeroUI guidance visible in development.
    stylingPrinciples: true,
  },
  toast: {
    // Starter defaults so team members can use `useToast()` immediately.
    defaultProps: {
      variant: 'default',
      placement: 'top',
      isSwipeable: true,
      animation: true,
    },
    insets: {
      top: 0,
      bottom: 6,
      left: 12,
      right: 12,
    },
    maxVisibleToasts: 3,
    disableFullWindowOverlay: false,
    // Optional: keep toast above keyboard.
    // contentWrapper: (children) => (
    //   <KeyboardAvoidingView
    //     behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    //     className="flex-1"
    //   >
    //     {children}
    //   </KeyboardAvoidingView>
    // ),
  },
  // Optional: disable all animations globally for accessibility/perf tests.
  // animation: 'disable-all',
};
