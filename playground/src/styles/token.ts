import type { ThemePayload } from '@zidian-ui/token';

const sharedTokens: Pick<
  ThemePayload,
  'state' | 'shape' | 'motion' | 'typescale' | 'measurement'
> = {
  state: {
    hoverStateLayerOpacity: '0.08',
    focusStateLayerOpacity: '0.10',
    pressedStateLayerOpacity: '0.12',
    draggedStateLayerOpacity: '0.16',
    disabledContainerOpacity: '0.12',
    disabledContentOpacity: '0.38',
  },
  shape: {
    cornerNone: '0px',
    cornerExtraSmall: '4px',
    cornerSmall: '8px',
    cornerMedium: '12px',
    cornerLarge: '16px',
    cornerExtraLarge: '28px',
    cornerFull: '9999px',
  },
  motion: {
    easing: {
      standard: 'cubic-bezier(0.2, 0, 0, 1)',
      standardDecelerate: 'cubic-bezier(0, 0, 0, 1)',
      standardAccelerate: 'cubic-bezier(0.3, 0, 1, 1)',
      emphasizedDecelerate: 'cubic-bezier(0.05, 0.7, 0.1, 1)',
      emphasizedAccelerate: 'cubic-bezier(0.3, 0, 0.8, 0.15)',
    },
    duration: {
      short1: '50ms',
      short2: '100ms',
      medium1: '250ms',
      medium2: '300ms',
      long1: '450ms',
      long2: '500ms',
    },
  },
  typescale: {
    fontBrand: 'Inter, system-ui, sans-serif',
    fontPlain: 'Inter, system-ui, sans-serif',
    labelLarge: {
      size: '14px',
      lineHeight: '20px',
      weight: '500',
      tracking: '0.1px',
    },
    bodyMedium: {
      size: '14px',
      lineHeight: '20px',
      weight: '400',
      tracking: '0.25px',
    },
  },
  measurement: {
    space0: '0px',
    space25: '2px',
    space50: '4px',
    space75: '6px',
    space100: '8px',
    space125: '10px',
    space150: '12px',
    space200: '16px',
    space250: '20px',
    space300: '24px',
    space400: '32px',
    space450: '36px',
    space500: '40px',
    space600: '48px',
    space700: '56px',
    space800: '64px',
    space900: '72px',
  },
};

export const darkTheme: ThemePayload = {
  ...sharedTokens,
  color: {
    primary: '#97D945',
    onPrimary: '#1F3700',
    primaryContainer: '#2F4F00',
    onPrimaryContainer: '#B2F55F',

    secondary: '#B1D188',
    onSecondary: '#1F3700',
    secondaryContainer: '#365016',
    onSecondaryContainer: '#CDEDA2',

    tertiary: '#5DDCB0',
    onTertiary: '#003828',
    tertiaryContainer: '#00513B',
    onTertiaryContainer: '#7CF9CB',

    error: '#FFB4AB',
    onError: '#690005',
    errorContainer: '#93000A',
    onErrorContainer: '#FFDAD6',

    success: '#A5D6A7',
    onSuccess: '#00390A',
    successContainer: '#005312',
    onSuccessContainer: '#C8E6C9',

    warning: '#FFCC80',
    onWarning: '#4A2800',
    warningContainer: '#6B3C00',
    onWarningContainer: '#FFE0B2',

    info: '#90CAF9',
    onInfo: '#003258',
    infoContainer: '#004A77',
    onInfoContainer: '#CFE5FF',

    surface: '#11150B',
    surfaceDim: '#11150B',
    surfaceBright: '#363B2F',
    surfaceContainerLowest: '#0B0F07',
    surfaceContainerLow: '#191D13',
    surfaceContainer: '#1D2117',
    surfaceContainerHigh: '#272B21',
    surfaceContainerHighest: '#32362B',
    onSurface: '#E0E4D4',
    onSurfaceVariant: '#C2CAB2',

    outline: '#8C947E',
    outlineVariant: '#424937',

    inverseSurface: '#E0E4D4',
    inverseOnSurface: '#2E3227',
    inversePrimary: '#3F6900',

    scrim: '#000000',
    shadow: '#000000',
  },
  elevation: {
    level0: 'none',
    level1: '0 1px 2px 0 rgb(0 0 0 / 60%), 0 1px 3px 1px rgb(0 0 0 / 30%)',
    level2: '0 1px 2px 0 rgb(0 0 0 / 60%), 0 2px 6px 2px rgb(0 0 0 / 30%)',
    level3: '0 1px 3px 0 rgb(0 0 0 / 60%), 0 4px 8px 3px rgb(0 0 0 / 30%)',
    level4: '0 2px 3px 0 rgb(0 0 0 / 60%), 0 6px 10px 4px rgb(0 0 0 / 30%)',
    level5: '0 4px 4px 0 rgb(0 0 0 / 60%), 0 8px 12px 6px rgb(0 0 0 / 30%)',
  },
};

export const lightTheme: ThemePayload = {
  ...sharedTokens,
  color: {
    primary: '#3F6900',
    onPrimary: '#FFFFFF',
    primaryContainer: '#B2F55F',
    onPrimaryContainer: '#102000',

    secondary: '#4C662B',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#CDEDA2',
    onSecondaryContainer: '#102000',

    tertiary: '#006B50',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#7CF9CB',
    onTertiaryContainer: '#002116',

    error: '#BA1A1A',
    onError: '#FFFFFF',
    errorContainer: '#FFDAD6',
    onErrorContainer: '#410002',

    success: '#1B6D2B',
    onSuccess: '#FFFFFF',
    successContainer: '#C8E6C9',
    onSuccessContainer: '#002204',

    warning: '#8A5100',
    onWarning: '#FFFFFF',
    warningContainer: '#FFE0B2',
    onWarningContainer: '#2D1600',

    info: '#0061A4',
    onInfo: '#FFFFFF',
    infoContainer: '#D1E4FF',
    onInfoContainer: '#001D36',

    surface: '#F8FBF0',
    surfaceDim: '#D9DCD1',
    surfaceBright: '#F8FBF0',
    surfaceContainerLowest: '#FFFFFF',
    surfaceContainerLow: '#F2F5EA',
    surfaceContainer: '#ECEFE4',
    surfaceContainerHigh: '#E6E9DF',
    surfaceContainerHighest: '#E0E4D9',
    onSurface: '#191D13',
    onSurfaceVariant: '#424937',

    outline: '#737966',
    outlineVariant: '#C2CAB2',

    inverseSurface: '#2E3227',
    inverseOnSurface: '#F0F2E7',
    inversePrimary: '#97D945',

    scrim: '#000000',
    shadow: '#000000',
  },
  elevation: {
    level0: 'none',
    level1: '0 1px 2px 0 rgb(0 0 0 / 30%), 0 1px 3px 1px rgb(0 0 0 / 15%)',
    level2: '0 1px 2px 0 rgb(0 0 0 / 30%), 0 2px 6px 2px rgb(0 0 0 / 15%)',
    level3: '0 1px 3px 0 rgb(0 0 0 / 30%), 0 4px 8px 3px rgb(0 0 0 / 15%)',
    level4: '0 2px 3px 0 rgb(0 0 0 / 30%), 0 6px 10px 4px rgb(0 0 0 / 15%)',
    level5: '0 4px 4px 0 rgb(0 0 0 / 30%), 0 8px 12px 6px rgb(0 0 0 / 15%)',
  },
};
