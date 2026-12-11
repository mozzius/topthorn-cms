module.exports = {
  siteMetadata: {
    title: 'Topthorn Arena - Equestrian Centre',
    description:
      'Topthorn Arena is an Equestrian centre near Stonham Aspal, Suffolk',
    siteUrl: 'https://topthornarena.co.uk',
  },
  plugins: [
    'gatsby-plugin-emotion',
    {
      // keep as first gatsby-source-filesystem plugin for gatsby image support
      resolve: 'gatsby-source-filesystem',
      options: {
        path: `${__dirname}/static/img`,
        name: 'uploads',
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        path: `${__dirname}/src/pages`,
        name: 'pages',
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        path: `${__dirname}/src/img`,
        name: 'images',
      },
    },
    {
      resolve: `gatsby-plugin-google-fonts`,
      options: {
        fonts: [`merriweather`, `open sans`],
        display: 'swap',
      },
    },
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
    {
      resolve: 'gatsby-transformer-remark',
      options: {
        plugins: [
          {
            resolve: 'gatsby-remark-relative-images',
            options: {
              name: 'uploads',
            },
          },
          {
            resolve: 'gatsby-remark-images',
            options: {
              // It's important to specify the maxWidth (in pixels) of
              // the content container as this plugin uses this as the
              // base for generating different widths of each image.
              maxWidth: 2048,
            },
          },
          {
            resolve: 'gatsby-remark-copy-linked-files',
            options: {
              destinationDir: 'static',
            },
          },
        ],
      },
    },
    {
      resolve: `gatsby-plugin-google-analytics`,
      options: {
        trackingId: process.env.ANALYTICS_TRACKING_ID,
      },
    },
    {
      resolve: 'gatsby-plugin-decap-cms',
      options: {
        modulePath: `${__dirname}/src/cms/cms.jsx`,
        // Decap CMS 3.x needs React 19, which no longer ships the UMD files
        // this plugin copies into /admin. Bundle React and Decap into cms.js
        // instead, keeping only the Netlify Identity widget as a separate file.
        customizeWebpackConfig: (config) => {
          const bundled = ['react', 'react-dom', 'decap-cms-app'];
          const bundledAssets = [
            'react.production.min.js',
            'react-dom.production.min.js',
            'decap-cms-app.js',
            'decap-cms-app.js.map',
          ];
          config.externals = config.externals.filter(
            (external) => !bundled.some((name) => name in external)
          );
          config.plugins = config.plugins.map((plugin) => {
            const name = plugin.constructor && plugin.constructor.name;
            if (name === 'CopyPlugin') {
              plugin.patterns = plugin.patterns.filter(
                (pattern) => !bundledAssets.includes(pattern.to)
              );
            }
            if (name === 'HtmlWebpackTagsPlugin') {
              return new plugin.constructor({
                tags: ['netlify-identity.js'],
                append: false,
              });
            }
            return plugin;
          });
        },
      },
    },
    'gatsby-plugin-sitemap',
    'gatsby-plugin-robots-txt',
    'gatsby-plugin-netlify', // make sure to keep it last in the array
  ],
};
