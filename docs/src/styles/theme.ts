import type { ThemeTokenValue } from '@zidian-ui/token';

const shared = {
  typography: {
    display: {
      large: { fontSize: '57px', fontWeight: 400 },
      medium: { fontSize: '45px', fontWeight: 400 },
      small: { fontSize: '36px', fontWeight: 400 },
    },
    headline: {
      large: { fontSize: '32px', fontWeight: 400 },
      medium: { fontSize: '28px', fontWeight: 400 },
      small: { fontSize: '24px', fontWeight: 400 },
    },
    title: {
      large: { fontSize: '22px', fontWeight: 400 },
      medium: { fontSize: '16px', fontWeight: 500 },
      small: { fontSize: '14px', fontWeight: 500 },
    },
    body: {
      large: { fontSize: '16px', fontWeight: 400 },
      medium: { fontSize: '14px', fontWeight: 400 },
      small: { fontSize: '12px', fontWeight: 400 },
    },
    label: {
      large: { fontSize: '14px', fontWeight: 500 },
      medium: { fontSize: '12px', fontWeight: 500 },
      small: { fontSize: '11px', fontWeight: 500 },
    },
  },

  space: {
    none: '0px',
    xxs: '4px',
    xs: '8px',
    sm: '12px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
    xxxl: '64px',
  },

  state: {
    hovered: '0.08',
    focused: '0.1',
    pressed: '0.12',
    dragged: '0.16',
  },

  elevation: {
    level0: 'none',
    level1: '0 1px 2px 0 rgba(0,0,0,.60), 0 1px 3px 1px rgba(0,0,0,.30)',
    level2: '0 1px 2px 0 rgba(0,0,0,.60), 0 2px 6px 2px rgba(0,0,0,.30)',
    level3: '0 1px 3px 0 rgba(0,0,0,.60), 0 4px 8px 3px rgba(0,0,0,.30)',
    level4: '0 2px 3px 0 rgba(0,0,0,.60), 0 6px 10px 4px rgba(0,0,0,.30)',
    level5: '0 4px 4px 0 rgba(0,0,0,.60), 0 8px 12px 6px rgba(0,0,0,.30)',
  },
} satisfies Omit<ThemeTokenValue, 'color'>;

export const lightThemeToken: ThemeTokenValue = {
  ...shared,
  color: {
    primary: {
      base: '#5C7A10',
      onBase: '#FFFFFF',
      baseContainer: '#D1EF87',
      onBaseContainer: '#1A2400',
    },
    secondary: {
      base: '#5B6237',
      onBase: '#FFFFFF',
      baseContainer: '#DFE8B8',
      onBaseContainer: '#191E05',
    },
    tertiary: {
      base: '#00696F',
      onBase: '#FFFFFF',
      baseContainer: '#9DF0F7',
      onBaseContainer: '#002022',
    },
    warn: {
      base: '#8A5000',
      onBase: '#FFFFFF',
      baseContainer: '#FFDDB6',
      onBaseContainer: '#2C1600',
    },
    danger: {
      base: '#BA1A1A',
      onBase: '#FFFFFF',
      baseContainer: '#FFDAD6',
      onBaseContainer: '#410002',
    },
    success: {
      base: '#1F6B34',
      onBase: '#FFFFFF',
      baseContainer: '#A6F2B8',
      onBaseContainer: '#00210D',
    },
    info: {
      base: '#00629B',
      onBase: '#FFFFFF',
      baseContainer: '#CFE5FF',
      onBaseContainer: '#001D33',
    },
    surface: {
      surface: '#FDFCF7',
      surfaceDim: '#DDDCD2',
      surfaceBright: '#FDFCF7',
      surfaceContainerLowest: '#FFFFFF',
      surfaceContainerLow: '#F7F6EF',
      surfaceContainer: '#F1F0E8',
      surfaceContainerHigh: '#ECEBE2',
      surfaceContainerHighest: '#E6E5DC',
      onSurface: '#1B1C17',
      onSurfaceVariant: '#45483C',
      outline: '#767A6B',
      outlineVariant: '#C6C8B7',
    },
    inverse: {
      inverseSurface: '#303128',
      inverseOnSurface: '#F2F1E7',
      inversePrimary: '#B4CF6A',
    },
    elevated: {
      scrim: '#000000',
      shadow: '#000000',
    },
  },
};

export const darkThemeToken: ThemeTokenValue = {
  ...shared,
  color: {
    primary: {
      base: '#97D945',
      onBase: '#1F3700',
      baseContainer: '#64A104',
      onBaseContainer: '#192F00',
    },
    secondary: {
      base: '#B1D188',
      onBase: '#1F3700',
      baseContainer: '#365016',
      onBaseContainer: '#A3C37B',
    },
    tertiary: {
      base: '#5DDCB0',
      onBase: '#003828',
      baseContainer: '#05A47C',
      onBaseContainer: '#002F21',
    },
    warn: {
      base: '#FFCC80',
      onBase: '#4A2800',
      baseContainer: '#6B3C00',
      onBaseContainer: '#FFE0B2',
    },
    danger: {
      base: '#FFB4AB',
      onBase: '#690005',
      baseContainer: '#93000A',
      onBaseContainer: '#FFDAD6',
    },
    success: {
      base: '#A5D6A7',
      onBase: '#00390A',
      baseContainer: '#005312',
      onBaseContainer: '#C8E6C9',
    },
    info: {
      base: '#90CAF9',
      onBase: '#003258',
      baseContainer: '#004A77',
      onBaseContainer: '#CFE5FF',
    },
    surface: {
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
    },
    inverse: {
      inverseSurface: '#E0E4D4',
      inverseOnSurface: '#2E3227',
      inversePrimary: '#3F6900',
    },
    elevated: {
      scrim: '#000000',
      shadow: '#000000',
    },
  },
};
