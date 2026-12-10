import React from 'react';
import Layout, { Panel } from '../components/Layout';
import SiteHead from '../components/SiteHead';

const NotFoundPage = () => (
  <Layout>
    <Panel>
      <h1>404 Not Found</h1>
      <p>This page doesn't exist</p>
    </Panel>
  </Layout>
);

export default NotFoundPage;

export const Head = () => <SiteHead />;
