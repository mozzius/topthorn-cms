import React, { useMemo } from 'react';
import createCache from '@emotion/cache';
import { CacheProvider, ThemeProvider } from '@emotion/react';
import theme from '../theme';

// Render Emotion styles into the preview pane's own <head>. Decap passes the
// preview iframe's document as a prop; don't look the iframe up by tag name,
// as other iframes (e.g. Netlify's deploy preview toolbar) may come first.
const CSSInjector = ({ document: previewDocument, children }) => {
  const cache = useMemo(
    () => createCache({ key: 'preview', container: previewDocument.head }),
    [previewDocument]
  );

  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </CacheProvider>
  );
};

export default CSSInjector;
