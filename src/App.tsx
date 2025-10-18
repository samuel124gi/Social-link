import {
  ButtonsContainer,
  CharacterName,
  Container,
  ImageContainer,
  InnerContainer,
  MainContainer,
  Profession,
  Residence,
  TextContainer,
} from "./styles";
import character from "./assets/images/avatar-jessica.jpeg";
import Button from "./components/Button";

const App = () => {
  return (
    <MainContainer>
      <InnerContainer>
        <Container>
          <ImageContainer src={character} alt="character" />
          <TextContainer>
            <CharacterName>Jessica Randall</CharacterName>
            <Residence>London, United Kingdom</Residence>
          </TextContainer>
          <Profession>"Front-end developer and avid reader."</Profession>
        </Container>
        <ButtonsContainer>
          <Button>Github</Button>
          <Button>Frontend Mentor</Button>
          <Button>LinkedIn</Button>
          <Button>Twitter</Button>
          <Button>Instagram</Button>
        </ButtonsContainer>
      </InnerContainer>
    </MainContainer>
  );
};

export default App;
