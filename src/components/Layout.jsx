import React from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import styled from '@emotion/styled';

const Centered = styled.div`
  background-color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  min-height: ${({ big }) => (big ? '100vh' : '0')};
`;

export const Panel = styled.section`
  width: 100%;
  max-width: ${({ theme }) => theme.width};
  display: flex;
  flex-direction: column;
  padding: 40px 20px;
  flex-shrink: 0;

  @media (max-width: 600px) {
    padding: 28px 20px;
  }
`;

const Layout = ({ children }) => {
  return (
    <Centered big>
      <Navbar />
      <Centered>{children}</Centered>
      <Footer />
    </Centered>
  );
};

export default Layout;
