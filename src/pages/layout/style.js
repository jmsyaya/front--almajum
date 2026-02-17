import styled from "styled-components";
import { flexCenter, flexCenterColumn } from "../../styles/common";

const S = {};
export const IconBox = styled.div`
  ${flexCenterColumn}
  gap: 4px;
`;

S.Wrapper = styled.div`
  max-width: 500px;
  width: 100%;
  height: 100vh;
  position: relative;
  margin: 0 auto;
`;


S.HeaderWrap = styled.div`
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 430px;
  width: 100%;
  margin: 0 auto;
`;

S.Header = styled.header`
  background: #fff;
  width: 100%;
  max-width: 500px;
  position: absolute;
  top: 0;
  z-index: 10;
  margin: 0 auto;

`;
S.HeaderLeft = styled.div`
  display: flex;
  align-items: center;

  img {
    width: 120px;
    height: auto;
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
  .svg-inline--fa{
    height: 1.3em;
    width: 1.5em;
  }
`;

S.MainContent = styled.main`
  width: 100%;
`;

S.FooterWrap = styled.div`
  max-width: 500px;
  width: 100%;
  padding-bottom: 100px;
`;

S.FooterInfoWrap = styled.div`
  background: #000;
  color: #fff;
`;

S.FooterInfo = styled.div`
  max-width: 430px;
  margin: 0 auto;
  width: 100%;
`;
S.FLogo = styled.div`
  max-width: 160px;
`;

S.SnsIcons = styled.div`
  width: 30%;
  display: flex;
  gap: 20px;
  align-items: center;
  img {
    width: 25px;
    height: 25px;
    object-fit: contain;
  }
`;

S.FooterSection = styled.div`

  align-items: center;
  border-bottom: 0.5px solid #fff;
  border-top: 0.5px solid #fff;
  padding: 20px 0px;
  ul{
    display: flex;
    flex-direction: column;
    color: rgba(226, 227, 228, 0.6);
    font-size: 15px;
  }
`;
S.FooterSection1 = styled.div`
  align-items: center;
  padding: 20px 0px;
  ul {
    display: flex;
    flex-direction: column;
    color: rgba(226, 227, 228, 0.6);
    font-size: 15px;
  }
`;
S.TextRow = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
  .hr{
    border-bottom: 1px solid #fff;
  }
`;


S.FooterWrapBottom = styled.div`
  max-width: 500px;
  width: 100%;
  position: fixed;
  bottom: 0;
  z-index: 9;
  background: #fff;
`;

S.Footer = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100px;
  margin: initial;

  & path {
    color: #e2e3e4;
  }

  & .active path {
    color: #000;
  }
  a {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  button {
    font-family: "paperlogy";
    font-size: 17px;
    background: transparent;
  }
`;

S.TextRow = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
  .hr {
    border-bottom: 1px solid #fff;
  }
`;

export default S;
