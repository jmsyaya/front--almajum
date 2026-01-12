import styled from "styled-components";
import { flexBeetweenColumn, flexCenter, flexCenterColumn } from "../../styles/common";

const S = [];

S.Div = styled.div`
  width: 500px;
  /* min-height: 100vh; */
  height: 100vh;
  margin: 0 auto;
  background-color: #F8F8F8;
  ${flexBeetweenColumn};
`;


export default S;
