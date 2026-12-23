import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { darkThemeToken } from '@/styles/theme';

import type { ThemeTokenValue, TypographyScheme, TypographyStruct, TypographyType } from '@zidian-ui/token';

const initialState: {
  mode: 'dark' | 'light' | 'system';
  fontFamily: string;
  themeToken: Partial<ThemeTokenValue>;
} = {
  mode: 'dark',
  fontFamily: 'Geist',
  themeToken: darkThemeToken,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setFontFamily(state, action: PayloadAction<string>) {
      state.fontFamily = action.payload;
    },
    setTypography(
      state,
      action: PayloadAction<{
        scope: keyof TypographyScheme<string>;
        tokenValue: Record<TypographyStruct, TypographyType<string>>;
      }>,
    ) {
      const { scope, tokenValue } = action.payload;
      state.themeToken.typography![scope] = tokenValue;
    },
  },
});

export const { setFontFamily, setTypography } = themeSlice.actions;
export default themeSlice.reducer;
