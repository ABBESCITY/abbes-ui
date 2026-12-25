import { contractVarsPlugin } from '@zidian-ui/token/stylelint';

/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],
  plugins: [contractVarsPlugin],
  rules: {
    'tokens/valid-contract-vars': [
      true,
      {
        allowedPrefixes: ['--_', '--ui-'],
        strict: true,
        disallowSystemOverride: true, // 组件库禁止直接覆写系统变量
      },
    ],
    // 关掉默认命名规则，避免误杀 --_ 私有变量
    'custom-property-pattern': null,
  },
};
