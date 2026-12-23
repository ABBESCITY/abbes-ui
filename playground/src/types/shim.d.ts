import type { BaseColorScheme } from '@zidian-ui/react';

declare module '@zidian-ui/react' {
  interface ColorTokenSchemaExtensions<T> {
    brand: BaseColorScheme<T>;
  }
}
