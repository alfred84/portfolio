const config = {
  '*.{ts,tsx,mts,mjs}': ['eslint --fix --max-warnings=0', 'prettier --write'],
  '*.{css,json,md,mdx,yml,yaml}': 'prettier --write',
};

export default config;
