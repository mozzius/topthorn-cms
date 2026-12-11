import React from 'react';
import PropTypes from 'prop-types';
import PreviewCompatibleImage from './PreviewCompatibleImage';
import styled from '@emotion/styled';
import { OutboundLink } from 'gatsby-plugin-google-analytics';

const Container = styled.section`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 28px;
  margin-top: 24px;
`;

const Item = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 28px;

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 16px;
  }

  .side.image {
    flex-shrink: 0;
    width: 40%;
    max-width: 280px;

    @media (max-width: 600px) {
      width: 100%;
      max-width: unset;
    }
  }

  .side.text {
    flex-grow: 1;

    h3 {
      margin-top: 0;
    }

    p:last-child {
      margin-bottom: 0;
    }
  }
`;

const Blurbs = ({ items }) => (
  <Container>
    {items.map((item) => (
      <Item key={item.text}>
        <div className="side image">
          <PreviewCompatibleImage imageInfo={item} />
        </div>
        <div className="side text">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          {item.instagram && (
            <p>
              Instagram:{' '}
              <OutboundLink
                href={`https://instagram.com/${item.instagram}/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{item.instagram}
              </OutboundLink>
            </p>
          )}
        </div>
      </Item>
    ))}
  </Container>
);

Blurbs.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      image: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
      title: PropTypes.string,
      text: PropTypes.string,
    })
  ),
};

export default Blurbs;
