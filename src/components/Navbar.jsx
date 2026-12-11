import React, { useEffect, useState } from 'react';
import { Link } from 'gatsby';
import styled from '@emotion/styled';
import { ChevronDown, Menu, X } from 'lucide-react';

import logo from '../img/Main_Logo_Colour.png';
import smallLogo from '../img/horse.png';

// Desktop and mobile layouts are both rendered and switched with CSS media
// queries, so the server-rendered HTML is already correct for the visitor's
// screen and nothing jumps once JavaScript loads.
const BREAKPOINT = '960px';
const MOBILE = `@media (max-width: calc(${BREAKPOINT} - 1px))`;
const DESKTOP = `@media (min-width: ${BREAKPOINT})`;
const MOBILE_HEIGHT = 64;

const Header = styled.header`
  width: 100%;
  background-color: ${({ theme }) => theme.blue};
  color: white;
  z-index: 10;

  ${MOBILE} {
    position: sticky;
    top: 0;
    height: ${MOBILE_HEIGHT}px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  }
`;

const Inner = styled.div`
  margin: 0 auto;
  height: 100%;
  max-width: ${({ theme }) => theme.width};
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  ${DESKTOP} {
    align-items: flex-end;
    padding: 14px 20px 0;
  }
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  color: white;
  text-decoration: none;

  &:hover {
    color: white;
  }

  .full {
    display: block;
    width: 210px;
    height: auto;
    margin-bottom: 14px;
  }

  .compact {
    display: none;
  }

  ${MOBILE} {
    .full {
      display: none;
    }
    .compact {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    img {
      width: 52px;
      height: auto;
    }
    span {
      font-family: ${({ theme }) => theme.font};
      font-size: 19px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      white-space: nowrap;
    }
  }
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: white;
  padding: 8px;
  margin-right: -8px;
  cursor: pointer;
  border-radius: 8px;

  ${MOBILE} {
    display: flex;
  }
`;

const Nav = styled.nav`
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  a,
  .sub-toggle {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 16px;
    font-weight: 500;
    text-decoration: none;
    background: none;
    border: none;
    cursor: pointer;
    white-space: nowrap;
  }

  .sub-toggle svg {
    transition: transform 0.2s ease;
  }

  .sub-toggle[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }

  ${DESKTOP} {
    > ul {
      display: flex;
    }

    > ul > li {
      position: relative;
    }

    > ul > li > a,
    .sub-toggle {
      color: rgba(255, 255, 255, 0.85);
      padding: 12px 14px 16px;
      border-bottom: 3px solid transparent;
      transition: color 0.15s ease, border-color 0.15s ease;

      &:hover,
      &.active {
        color: white;
        border-bottom-color: rgba(255, 255, 255, 0.7);
      }
    }

    .sub {
      position: absolute;
      /* Sit a little below the header so the menu doesn't blend into a
         white page directly beneath it */
      top: calc(100% + 10px);
      left: 4px;
      min-width: 210px;
      padding: 6px;
      background: white;
      border: 1px solid #e4e2ee;
      border-radius: 10px;
      box-shadow: 0 4px 10px rgba(20, 18, 60, 0.08),
        0 16px 40px rgba(20, 18, 60, 0.22);

      /* Invisible bridge over the gap so the menu stays open while the
         pointer moves down into it */
      &::before {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        top: -12px;
        height: 12px;
      }
      opacity: 0;
      visibility: hidden;
      transform: translateY(-6px);
      transition: opacity 0.15s ease, transform 0.15s ease, visibility 0.15s;

      a {
        color: ${({ theme }) => theme.text};
        padding: 9px 12px;
        border-radius: 6px;

        &:hover,
        &.active {
          background: ${({ theme }) => theme.tint};
          color: ${({ theme }) => theme.blue};
        }
      }
    }

    .has-sub:hover .sub,
    .has-sub:focus-within .sub,
    .has-sub.open .sub {
      opacity: 1;
      visibility: visible;
      transform: none;
    }
  }

  ${MOBILE} {
    position: fixed;
    top: ${MOBILE_HEIGHT}px;
    left: 0;
    right: 0;
    bottom: 0;
    overflow-y: auto;
    background: white;
    padding: 12px 0 24px;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease, visibility 0.2s;

    &.open {
      opacity: 1;
      visibility: visible;
    }

    a,
    .sub-toggle {
      width: 100%;
      justify-content: space-between;
      color: ${({ theme }) => theme.text};
      font-size: 18px;
      padding: 14px 28px;

      &.active {
        color: ${({ theme }) => theme.blue};
        font-weight: 700;
      }
    }

    li + li {
      border-top: 1px solid #eeedf4;
    }

    .sub {
      display: none;
      background: ${({ theme }) => theme.tint};

      a {
        font-size: 16px;
        padding-left: 44px;
      }

      li + li {
        border-top: none;
      }
    }

    .has-sub.open .sub {
      display: block;
    }
  }
`;

const SubMenu = ({ text, onNavigate, children }) => {
  const [open, setOpen] = useState(false);

  return (
    <li
      className={open ? 'has-sub open' : 'has-sub'}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="sub-toggle"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {text}
        <ChevronDown size={18} strokeWidth={2} aria-hidden="true" />
      </button>
      <ul className="sub">
        {React.Children.map(children, (child) => (
          <li>
            {React.cloneElement(child, {
              onClick: () => {
                setOpen(false);
                onNavigate();
              },
            })}
          </li>
        ))}
      </ul>
    </li>
  );
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const NavLink = (props) => (
    <li>
      <Link activeClassName="active" onClick={close} {...props} />
    </li>
  );

  return (
    <Header>
      <Inner>
        <Brand to="/" onClick={close} aria-label="Topthorn Arena home">
          <img
            className="full"
            src={logo}
            alt="Topthorn Arena"
            width="859"
            height="589"
          />
          <span className="compact">
            <img src={smallLogo} alt="" width="320" height="273" />
            <span>Topthorn Arena</span>
          </span>
        </Brand>
        <MenuButton
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </MenuButton>
        <Nav id="site-nav" className={open ? 'open' : ''}>
          <ul>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about/">About Us</NavLink>
            <SubMenu text="What's On" onNavigate={close}>
              <Link activeClassName="active" to="/events/">
                Events &amp; Clinics
              </Link>
              <Link activeClassName="active" to="/times/">
                Times
              </Link>
              <Link activeClassName="active" to="/results/">
                Results
              </Link>
            </SubMenu>
            <NavLink to="/hire/">Arena Hire</NavLink>
            <NavLink to="/photographs/">Photos</NavLink>
            <NavLink to="/contact/">Contact</NavLink>
          </ul>
        </Nav>
      </Inner>
    </Header>
  );
};

export default Navbar;
