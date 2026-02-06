// 공통적인 css를 변수에 담아 사용할 수 있도록 제공하는 파일
import { css } from "styled-components";

export const flexCenter = css`
  display: flex;
  justify-content: center;
  align-items: center;
`

export const flexBeetweenRow = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
`

export const flexBeetweenColumn = css`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
`

export const flexCenterRow = css`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
`

export const flexCenterColumn = css`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`

// Main (50px)
export const mainBold = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["main"]};
  line-height: ${({ theme }) => theme.FONT_LINE["main"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["bold"]};
`;
export const mainMedium = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["main"]};
  line-height: ${({ theme }) => theme.FONT_LINE["main"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["medium"]};
`;

// H1 (27px)
export const h1Bold = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h1"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h1"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["bold"]};
`;
export const h1Medium = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h1"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h1"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["medium"]};
`;

// H2 (23px)
export const h2Bold = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h2"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h2"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["bold"]};
`;
export const h2Medium = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h2"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h2"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["medium"]};
`;

// H2Sup (22px)
export const h2SupBold = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h2Sup"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h2Sup"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["bold"]};
`;
export const h2SupMedium = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h2Sup"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h2Sup"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["medium"]};
`;

// H3 (18px)
export const h3Bold = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h3"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h3"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["bold"]};
`;
export const h3Medium = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h3"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h3"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["medium"]};
`;

// H4 (17px)
export const h4Bold = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h4"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h4"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["bold"]};
`;
export const h4Medium = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h4"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h4"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["medium"]};
`;
export const h4Regular = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h4"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h4"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["regular"]};
`;

// H5 (15px)
export const h5Bold = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h5"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h5"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["bold"]};
`;
export const h5Medium = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h5"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h5"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["medium"]};
`;

// H6 (14px)
export const h6Bold = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h6"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h6"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["bold"]};
`;
export const h6Medium = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h6"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h6"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["medium"]};
`;

// H7 (13px)
export const h7Bold = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h7"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h7"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["bold"]};
`;
export const h7Medium = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["h7"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h7"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["medium"]};
`;

// Paragraph (16px)
export const pBold = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["p"]};
  line-height: ${({ theme }) => theme.FONT_LINE["p"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["bold"]};
`;
export const pMedium = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["p"]};
  line-height: ${({ theme }) => theme.FONT_LINE["p"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["medium"]};
`;
export const pRegular = css`
  font-size: ${({ theme }) => theme.FONT_SIZE["p"]};
  line-height: ${({ theme }) => theme.FONT_LINE["p"]};
  font-weight: ${({ theme }) => theme.FONT_WEIGHT["regular"]};
`;