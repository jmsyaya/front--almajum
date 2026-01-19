import styled from "styled-components";
import { flexCenter, flexCenterColumn } from "../../styles/common";

const S = {};
export const IconBox = styled.div`
  ${flexCenterColumn}
  gap: 4px;
`;

S.Wrapper = styled.div`
  width: 500px;
  height: 100vh;
`;


S.Header = styled.header`
  max-width: 430px;
  margin: 0 auto;
  width: 100%;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .container {
    max-width: 430px;
    width: 100%;
    margin: 0 auto;
  }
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

S.MainContent = styled.main`
  width: 100%;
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
