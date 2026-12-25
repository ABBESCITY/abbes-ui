import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    compiler: 'src/utils/compiler.ts',
    runtime: 'src/utils/runtime.ts',
    stylelint: 'src/tools/stylelint.ts',
  },
  format: ['esm'],
  dts: true,
  clean: true,
  target: 'es2022',
  external: ['stylelint'],
  tsconfig: './tsconfig.build.json',
  onSuccess: 'node script/intellisense.ts',
});
