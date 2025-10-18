import styled from "@emotion/styled";
import colors from "../../styles/color";

export const StyledButton = styled.button`
  width: 100%;
  height: 45px;
  border: none;
  padding: 12px;
  background-color: ${colors.secondary01};
  color: ${colors.white};
  border-radius: 8px;

  &:hover {
    background-color: ${colors.secondary02};
  }
`;
