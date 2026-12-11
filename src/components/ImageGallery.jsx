import React from 'react';
import PropTypes from 'prop-types';
import PreviewCompatibleImage from './PreviewCompatibleImage';
import styled from '@emotion/styled';

const Container = styled.section`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin-top: 16px;

  @media (max-width: 600px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Item = styled.figure`
  margin: 0;

  figcaption {
    margin-top: 8px;
    font-size: 15px;
    color: ${({ theme }) => theme.muted};
  }
`;

const ImageGallery = ({ images }) => (
  <Container>
    {images.map((item, i) => (
      <Item key={i}>
        <PreviewCompatibleImage imageInfo={item} />
        {item.caption && <figcaption>{item.caption}</figcaption>}
      </Item>
    ))}
  </Container>
);

ImageGallery.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      image: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
      caption: PropTypes.string,
    })
  ),
};

export default ImageGallery;
