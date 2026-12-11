import React from 'react';
import styled from '@emotion/styled';
import { Link } from 'gatsby';

import logo from '../img/Main_Logo_Colour.png';
import facebook from '../img/social/facebook.svg';
import instagram from '../img/social/instagram.svg';

const Filler = styled.div`
  flex-grow: 1;
`;

const Container = styled.footer`
  width: 100%;
  margin-top: 40px;
  background-color: ${({ theme }) => theme.blue};
  color: rgba(255, 255, 255, 0.85);
  font-size: 15px;

  a {
    color: rgba(255, 255, 255, 0.85);
    text-decoration: none;

    &:hover {
      color: white;
      text-decoration: underline;
    }
  }
`;

const Inner = styled.div`
  margin: 0 auto;
  max-width: ${({ theme }) => theme.width};
  padding: 36px 20px;
  display: flex;
  align-items: center;
  gap: 36px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }

  .logo {
    width: 170px;
    height: auto;
    flex-shrink: 0;
  }

  p {
    margin: 0 0 10px;
  }

  .address {
    color: white;
    font-size: 16px;
  }

  .small {
    font-size: 14px;
    opacity: 0.8;
    margin: 0;
  }
`;

const Social = styled.div`
  display: flex;
  gap: 10px;
  margin: 4px 0 14px;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    transition: background-color 0.15s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.22);
    }
  }

  img {
    width: 18px;
    height: 18px;
    filter: invert(100%);
  }
`;

const Footer = () => (
  <>
    <Filler />
    <Container>
      <Inner>
        <img
          className="logo"
          src={logo}
          alt="Topthorn Arena"
          width="859"
          height="589"
        />
        <div>
          <p className="address">
            Topthorn Arena, Debenham Road, Stonham Aspal, Suffolk, IP14 6BX
          </p>
          <Social>
            <a
              href="https://www.facebook.com/profile.php?id=61597215365353"
              aria-label="Topthorn Arena on Facebook"
            >
              <img src={facebook} alt="" width="18" height="18" />
            </a>
            <a
              href="https://www.instagram.com/topthorn_arena/"
              aria-label="Topthorn Arena on Instagram"
            >
              <img src={instagram} alt="" width="18" height="18" />
            </a>
          </Social>
          <p>
            <Link to="/privacy-policy">Privacy Policy</Link>
            {' · '}
            <a href="/admin/" target="_blank" rel="noopener noreferrer">
              Admin Dashboard
            </a>
          </p>
          <p className="small">
            <a
              href="https://samuel.felixnewman.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Made with{' '}
              <span role="img" aria-label="love">
                ❤️
              </span>{' '}
              by Samuel Newman
            </a>
          </p>
        </div>
      </Inner>
    </Container>
  </>
);

export default Footer;
