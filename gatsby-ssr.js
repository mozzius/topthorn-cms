import React from 'react';
import { ThemeProvider } from '@emotion/react';
import theme from './src/theme';
import './src/base.css';

export const wrapRootElement = ({ element }) => (
  <ThemeProvider theme={theme}>{element}</ThemeProvider>
);

// Preload the self-hosted fonts so text renders in its final font straight
// away, rather than swapping (and shifting the layout) once they arrive.
export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents(
    ['fraunces', 'figtree'].map((name) => (
      <link
        key={name}
        rel="preload"
        href={`/fonts/${name}.woff2`}
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
    ))
  );
};
