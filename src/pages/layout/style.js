import styled from "styled-components";
import { flexCenter, flexCenterColumn } from "../../styles/common";

const S = {};
export const IconBox = styled.div`
  ${flexCenterColumn}
  gap: 4px;
`;

S.Wrapper = styled.div`
  ${flexCenterColumn}
  width: 100%;
  max-width: 500px;
  height: 100vh;
`;

S.Header = styled.header`
  width: 100%;
  height: 80px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
S.HeaderLeft = styled.div`
  display: flex;
  align-items: center;

  img {
    height: 28px;
  }
`;

S.HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;

  button {
    all: unset;
    cursor: pointer;
    display: flex;
    align-items: center;
  }
`;

S.Footer = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100px;

  & path {
    color: #E2E3E4;
  }

  & .active path {
    color: #000;
  }
`;

export default S;
