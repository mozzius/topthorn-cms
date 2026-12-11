import styled from '@emotion/styled';
import { Link } from 'gatsby';

const BigLink = styled(Link)`
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background-color: ${({ theme }) => theme.blue || '#2f2d5f'};
  color: white;
  border-radius: 999px;
  text-decoration: none;
  font-size: 17px;
  font-weight: 600;
  padding: 13px 26px;
  margin: 16px 0;
  text-align: center;
  box-shadow: 0 4px 14px rgba(47, 45, 95, 0.25);
  transition: background-color 0.15s ease, transform 0.15s ease,
    box-shadow 0.15s ease;

  svg {
    flex-shrink: 0;
    transition: transform 0.15s ease;
  }

  &:hover {
    color: white;
    background-color: ${({ theme }) => theme.blueDark || '#211f47'};
    box-shadow: 0 6px 18px rgba(47, 45, 95, 0.3);

    svg {
      transform: translateX(3px);
    }
  }
`;

export default BigLink;
