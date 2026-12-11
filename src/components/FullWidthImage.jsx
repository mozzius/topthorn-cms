import styled from '@emotion/styled';

export const HeroTitle = styled.div`
  display: flex;
  justify-content: center;
  align-items: stretch;
  flex-direction: column;
  position: relative;
  height: clamp(300px, 42vw, 460px);
  width: 100%;
  overflow: hidden;
  background-color: ${({ theme }) => theme.blue};

  > div {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
  }

  img {
    object-fit: cover;
    object-position: center;
  }

  /* Soft shade behind the title only, so the white text stays readable
     without dulling the rest of the photo */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      ellipse 55% 45% at 50% 50%,
      rgba(20, 18, 50, 0.28) 0%,
      rgba(20, 18, 50, 0) 100%
    );
    z-index: 1;
  }

  h1,
  h3 {
    position: relative;
    z-index: 2;
    margin: 0;
    padding: 0 8vw;
    text-align: center;
    font-family: ${({ theme }) => theme.font};
    color: white;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.35), 0 2px 18px rgba(0, 0, 0, 0.35);
  }

  h1 {
    font-size: clamp(2.2rem, 5vw, 3.4rem);
    font-weight: 600;
    letter-spacing: -0.015em;
  }

  h3 {
    margin-top: 14px;
    font-size: clamp(1.15rem, 2.4vw, 1.6rem);
    font-weight: 400;
    font-style: normal;
    opacity: 0.95;
  }
`;
