import styled from "@emotion/styled";
import colors from "./styles/color";

export const MainContainer = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${colors.primary01};
`;
export const InnerContainer = styled.div`
  padding: 20px 40px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  border-radius: 12px;
  width: 384px;
  background-color: ${colors.primary02};
  justify-content: center;
`;

export const ImageContainer = styled.img`
  border-radius: 50%;
  width: 88px;
  height: 88px;
`;

export const TextContainer = styled.div`
  display: flex;
  gap: 4px;
  flex-direction: column;
`;
export const Container = styled.div`
  display: flex;
  gap: 24px;
  flex-direction: column;
  align-items: center;
`;
export const CharacterName = styled.h1`
  color: ${colors.white};
  font-size: 24px;
  line-height: 150%;
  letter-spacing: 0%;
`;

export const Residence = styled.p`
  color: ${colors.secondary02};
  font-weight: bold;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0%;
`;
export const Profession = styled.p`
  color: ${colors.white};
  font-weight: bold;
  font-size: 14px;
  line-height: 150%;
  letter-spacing: 0%;
`;

export const ButtonsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
