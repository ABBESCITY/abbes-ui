export const DisplayContract = {
  large: { fontSize: null, fontWeight: null },
  medium: { fontSize: null, fontWeight: null },
  small: { fontSize: null, fontWeight: null },
};
export const HeadlineContract = {
  large: { fontSize: null, fontWeight: null },
  medium: { fontSize: null, fontWeight: null },
  small: { fontSize: null, fontWeight: null },
};
export const TitleContract = {
  large: { fontSize: null, fontWeight: null },
  medium: { fontSize: null, fontWeight: null },
  small: { fontSize: null, fontWeight: null },
};
export const BodyContract = {
  large: { fontSize: null, fontWeight: null },
  medium: { fontSize: null, fontWeight: null },
  small: { fontSize: null, fontWeight: null },
};
export const LabelContract = {
  large: { fontSize: null, fontWeight: null },
  medium: { fontSize: null, fontWeight: null },
  small: { fontSize: null, fontWeight: null },
};

export type TypographyType<T> = {
  fontSize: T;
  fontWeight: T;
};

export type TypographyStruct = 'large' | 'medium' | 'small';

export type DisplayTypographyScheme<T> = Record<TypographyStruct, TypographyType<T>>;
export type HeadlineTypographyScheme<T> = Record<TypographyStruct, TypographyType<T>>;
export type TitleTypographyScheme<T> = Record<TypographyStruct, TypographyType<T>>;
export type BodyTypographyScheme<T> = Record<TypographyStruct, TypographyType<T>>;
export type LabelTypographyScheme<T> = Record<TypographyStruct, TypographyType<T>>;
