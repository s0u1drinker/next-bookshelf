const postcssConfig = {
  plugins: {
    '@csstools/postcss-global-data': {
      files: ['./src/styles/media.css'],
    },
    'postcss-custom-media': {},
    'postcss-mixins': {
      mixinsFiles: ['./src/styles/mixins.css'],
    },
    'postcss-nested': {},
  },
};

export default postcssConfig;
