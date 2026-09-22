module.exports = {
  stories: ['../**/*.stories.tsx', '../**/*.stories.mdx'],
  addons: ['storybook-addon-performance/register', '@storybook/addon-a11y', '@storybook/addon-toolbars'],
  typescript: {
    reactDocgen: false,
  },
  webpackFinal: async (config) => {
    return {
      ...config,
    };
  },
};
