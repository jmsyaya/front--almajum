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
`;

S.MainContent = styled.main`
  width: 100%;
`;

S.FooterWrap = styled.div`
  max-width: 500px;
  width: 100%;

  .footer-info-wrap {
    background: #000;
    color: #fff;
  }
  .f-logo img {
    max-width: 160px;
  }
  .footer-info-wrap .icon {
    display: flex;
    gap: 20px;
    align-items: center;
  }
  .footer-info-wrap .icon img{
    width: 25px;
    height: 25px;
    object-fit: contain;
  }
  
  .f-con1 {
    padding: 20px 0px;
    border-bottom: 1px solid #555;
    border-top: 1px solid #555;
  }
  .f-con1.con2 {
    border-bottom: none;
  }

  .f-con1 .txt {
    display: flex;
    gap: 15px;
    font-size: 19px;
  }
  .f-con1 .txt2 {
    font-size: 15px;
    font-weight: 300;
  }
  .f-con1 .txt2 span {
    border-bottom: 1px solid rgba(226, 227, 228, 1);
  }

  .f-con1 ul {
    color: rgba(226, 227, 228, 0.6);
    font-size: 15px;
    line-height: 1.5;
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
