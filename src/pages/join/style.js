import styled, { css } from "styled-components";
import {
  flexBeetweenColumn,
  flexCenter,
  flexCenterColumn,
} from "../../styles/common";
import { Link } from "react-router-dom";

const S = [];

const variantCSS = {
  primary: css`
    background-color: ${({ theme }) => theme.PALLETE.primary["main"]};
  `,
  secondary: css`
    background-color: ${({ theme }) => theme.PALLETE["secondary"]};
  `,
  white: css`
    background-color: ${({ theme }) => theme.PALLETE.background["white"]};
  `,
  gray: css`
    background-color: ${({ theme }) => theme.PALLETE.background["gray"]};
  `,
  gray300: css`
    background-color: ${({ theme }) => theme.PALLETE.gray["300"]};
  `,
};

const borderCSS = {
  gray100: css`
    // 컨텐츠 테두리
    border: solid 2px ${({ theme }) => theme.PALLETE.gray["100"]};
  `,
  gray200: css`
    border: solid 1px ${({ theme }) => theme.PALLETE.gray["200"]};
  `,
  gray300: css`
    border: solid 1px ${({ theme }) => theme.PALLETE.gray["300"]};
  `,
};

const colorCSS = {
  primary: css`
    color: ${({ theme }) => theme.PALLETE.primary["main"]};
  `,
  sub: css`
    color: ${({ theme }) => theme.PALLETE.primary["sub"]};
  `,
  white: css`
    color: ${({ theme }) => theme.PALLETE["white"]};
  `,
  black: css`
    color: ${({ theme }) => theme.PALLETE.black["main"]};
  `,
  blacksub: css`
    color: ${({ theme }) => theme.PALLETE.black["sub"]};
  `,
  gray100: css`
    color: ${({ theme }) => theme.PALLETE.gray["100"]};
  `,
  gray200: css`
    color: ${({ theme }) => theme.PALLETE.gray["200"]};
  `,
  gray300: css`
    color: ${({ theme }) => theme.PALLETE.gray["300"]};
  `,
};

const shapeCSS = {
  default: css``,
  small: css`
    border-radius: 10px;
  `,
  large: css`
    border-radius: 20px;
  `,
  big: css`
    border-radius: 30px;
  `,
  loginbutton: css`
    border-radius: 600px;
  `,
  round: css`
    border-radius: 25%;
  `,
};

const sizeCSS = {
  socialLogin: css`
    width: 340px;
    height: 80px;
  `,
  login: css`
    width: 412px;
    height: 55px;
  `,
  join: css`
    width: 80px;
    height: 30px;
  `,

  full: css`
    width: 100%;
    aspect-ratio: 8 / 1;
    padding: 16px 0;
  `,
};

const fontCSS = {
  main: css`
    font-size: ${({ theme }) => theme.FONT_SIZE["main"]};
    line-height: ${({ theme }) => theme.FONT_LINE["main"]};
  `,
  h1: css`
    font-size: ${({ theme }) => theme.FONT_SIZE["h1"]};
    line-height: ${({ theme }) => theme.FONT_LINE["h1"]};
  `,
  h2: css`
    font-size: ${({ theme }) => theme.FONT_SIZE["h2"]};
    line-height: ${({ theme }) => theme.FONT_LINE["h2"]};
  `,
  h2Sup: css`
    font-size: ${({ theme }) => theme.FONT_SIZE["h2Sup"]};
    line-height: ${({ theme }) => theme.FONT_LINE["h2Sup"]};
  `,
  h3: css`
    font-size: ${({ theme }) => theme.FONT_SIZE["h3"]};
    line-height: ${({ theme }) => theme.FONT_LINE["h3"]};
  `,
  h4: css`
    font-size: ${({ theme }) => theme.FONT_SIZE["h4"]};
    line-height: ${({ theme }) => theme.FONT_LINE["h4"]};
  `,
  h5: css`
    font-size: ${({ theme }) => theme.FONT_SIZE["h5"]};
    line-height: ${({ theme }) => theme.FONT_LINE["h5"]};
  `,
  h6: css`
    font-size: ${({ theme }) => theme.FONT_SIZE["h6"]};
    line-height: ${({ theme }) => theme.FONT_LINE["h6"]};
  `,
  h7: css`
    font-size: ${({ theme }) => theme.FONT_SIZE["h7"]};
    line-height: ${({ theme }) => theme.FONT_LINE["h7"]};
  `,
  h8: css`
    font-size: ${({ theme }) => theme.FONT_SIZE["h8"]};
    line-height: ${({ theme }) => theme.FONT_LINE["h8"]};
  `,
  h9: css`
    font-size: ${({ theme }) => theme.FONT_SIZE["h9"]};
    line-height: ${({ theme }) => theme.FONT_LINE["h9"]};
  `,
  p: css`
    font-size: ${({ theme }) => theme.FONT_SIZE["p"]};
    line-height: ${({ theme }) => theme.FONT_LINE["p"]};
  `,
};



S.H1 = styled.h1`
  font-size: ${({ theme }) => theme.FONT_SIZE.h1};
  line-height: ${({ theme }) => theme.FONT_LINE.h1};
  font-weight: ${({ weight, theme }) =>
    weight ? theme.FONT_WEIGHT[weight] : theme.FONT_WEIGHT.bold};
  margin: 20px 0 24px 0;
  color: ${({ color, theme }) =>
    color ? theme.PALLETE[color] : theme.PALLETE.black.main};
`;
S.H4 = styled.h4`
display: flex;
align-items: center;
margin-bottom: 10px;
  font-size: ${({ theme }) => theme.FONT_SIZE.h4};
  line-height: ${({ theme }) => theme.FONT_LINE.h4};
  font-weight: ${({ weight, theme }) =>
    weight ? theme.FONT_WEIGHT[weight] : theme.FONT_WEIGHT.regular};
  color: ${({ color, theme }) =>
    color ? theme.PALLETE[color] : theme.PALLETE.black.main};
`;
S.H5 = styled.h5`
display: flex;
align-items: center;
  font-size: ${({ theme }) => theme.FONT_SIZE.h5};
  line-height: ${({ theme }) => theme.FONT_LINE.h5};
  font-weight: ${({ weight, theme }) =>
    weight ? theme.FONT_WEIGHT[weight] : theme.FONT_WEIGHT.light};
margin: 12px 0;
  color: ${({ color, theme }) =>
    color ? theme.PALLETE[color] : theme.PALLETE.black.main};
`;

S.P = styled.p`
  /* height: 20px; */
  font-size: ${({ theme }) => theme.FONT_SIZE.p};
  line-height: ${({ theme }) => theme.FONT_LINE.p};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT.light};
  color: ${({ color, theme }) =>
    color ? theme.PALLETE[color] : theme.PALLETE.gray["300"]};
  /* margin: 0; */
  `;

S.ErrorMessage = styled.p`
  font-size: 14px;
  font-weight: 500;
  color: red;
  margin-top: 8px;
  padding-left: 2px;
  `;

S.Label = styled.label`
  display: block;
  `;

S.InputWrapper = styled.div`
  position: relative;
  width: 100%;
  `;

S.InputOfLogin = styled.input`
  width: 100%;
  height: 50px;
  border-radius: 6px;
  ${fontCSS.h6}
  padding-left: 14px;
  ${({ border }) => borderCSS[border]}
  
  &::placeholder {
    ${fontCSS.h6};
    color: #7b7b7bff;
  }
  `;

S.VisibilityButton = styled.button`
  position: absolute;
  right: 20px;
  top: 24px;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  font-size: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    color: ${({ theme }) => theme.PALLETE.black["main"]};
  }
  `;
S.Button = styled.button`
  width: 412px;
  height: 55px;
  background-color: ${({$isValid}) => $isValid ? "#000000f8" : "#666666"};
  color: #fff;
  margin-top: 20px;
  margin-bottom: 20px;
  ${flexCenter};
`;

S.Checkbox = styled.input`
  appearance: none;
  width: 20px;
  height: 20px;
  border: 1.5px solid ${({ theme }) => theme.PALLETE.gray["200"]};
  border-radius: 4px;
  background-color: #fff;
  cursor: pointer;
  position: relative;
  transition: background 0.2s;
  margin-right: 6px;

  &:checked {
    background-color: ${({ theme }) => theme.PALLETE.secondary};
    border-color: ${({ theme }) => theme.PALLETE.secondary};
    &:hover{
      background-color: ${({ theme }) => theme.PALLETE.secondary};
    }
  }

  &:checked::after {
    content: "";
    width: 6px;
    height: 10px;
    border: solid white;
    border-width: 0 2px 2px 0;
    position: absolute;
    top: 45%;
    left: 50%;
    transform: translate(-50%, -60%) rotate(48deg);
  }

  &:hover {
    background-color: #acacac
  }
`;

S.Div = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

S.BackButton = styled(Link)`
  width: 20px;
  margin: 10px 2px;
`;

S.LoginButtonWrapper = styled.div`
  ${flexCenterColumn};
  gap: 20px;
`;

S.JoinWrapper = styled.div`
  ${flexCenter}
  gap: 12px; /* 문구와 버튼 사이 간격 */
  margin-top: 32px; /* 이메일 버튼(Outlet)으로부터 32px 띄움 */
`;

S.Link = styled(Link)`
  width: 64px;
  text-decoration: none;
  border-bottom: solid 1px black;
  color: inherit;
  font-size: 14px;
  height: 16px;
  margin-left: 20px;
  font-weight: ${({ theme }) => theme.FONT_WEIGHT.light};
`;

S.PEmail = styled.p`
  margin: 0 0 8px 0;
`;
S.PPassword = styled.p`
  margin: 12px 0 8px 0;
`;
S.Wrapper = styled.div`
  ${flexCenter}
  height: 1100px;
`;

S.TermsWrapper = styled.div`
  display: flex;
  /* justify-content:space-between; */
  align-items: center;
`;

export default S;
