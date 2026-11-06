import { defineConfig } from 'rollup';

import esbuild from 'rollup-plugin-esbuild';
import nodeResolve from '@rollup/plugin-node-resolve';
import resolveCommonjs from '@rollup/plugin-commonjs';
import { vanillaExtractPlugin } from '@vanilla-extract/rollup-plugin';

export default defineConfig({
  input: './src/index.ts',
  plugins: [nodeResolve(), resolveCommonjs(), esbuild({ tsconfig: './tsconfig.build.json' }), vanillaExtractPlugin()],
  external: (id) => {
    const externals = [
      'clsx',
      '@abbes-ui/token',
      '@base-ui/react',
      '@vanilla-extract/css',
      '@vanilla-extract/recipes',
      '@vanilla-extract/dynamic',
      'react',
      'react-dom',
    ];
    return externals.some((pkg) => id === pkg || id.startsWith(pkg + '/'));
  },
  output: [
    {
      dir: 'build',
      format: 'esm',
      preserveModules: true,
      preserveModulesRoot: 'src',
      virtualDirname: '_internal',
      entryFileNames: (chunkInfo) => {
        return 'lib/[name].js';
      },
      assetFileNames(assetInfo: any) {
        const originalName = assetInfo.originalFileNames[0] || '';
        const cleanName = originalName.replace(/\.css\.ts\.vanilla\.css$/, '.css');
        return cleanName.replace(/^src/, 'assets');
      },
    },
  ],
});
