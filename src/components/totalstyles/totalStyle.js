import styled, { css } from "styled-components";
import {
  flexBeetweenColumn,
  flexCenter,
  flexCenterColumn,
} from "../../styles/common";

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
  login: css`
    width: 340px;
    height: 80px;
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

S.Button = styled.button`
  ${({ variant }) =>
    variantCSS[variant] ||
    css`
      background-color: ${variant};
    `};
  ${({ shape }) => shapeCSS[shape]};
  ${({ size }) => sizeCSS[size]};
  ${({ border }) => borderCSS[border]};
  ${({ color }) =>
    colorCSS[color] ||
    css`
      color: ${color};
    `};
  ${({ font }) => fontCSS[font]};
  ${flexCenter};
`;

S.Withdrawal = styled.div`
  width: 420px;
  height: 400px;
  ${borderCSS.gray100}
  /* position: absolute; */
  z-index: 10;
  right: -115%;
  display: flex;
  align-items: center;
  justify-content: center;
`;
S.Label = styled.label`
  display: block;
`;

S.InputWrapper = styled.div`
  position: relative;
  width: 392.45px;
`;

S.InputOfLogin = styled.input`
  width: 100%;
  height: 50px;
  border-radius: 6px;
  ${fontCSS.h6}
  padding-left: 14px;
  ${({border})=> borderCSS[border]}

  &::placeholder {
    ${fontCSS.h6};
    color: #BDBDBD;
  }
`;

export default S;
