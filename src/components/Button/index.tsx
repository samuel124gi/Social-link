import { StyledButton } from "./styles";
interface ButtonProps {
  label?: string;
  children?: string;
}

const Button = ({ children }: ButtonProps) => {
  return <StyledButton>{children}</StyledButton>;
};

export default Button;
