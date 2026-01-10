import styled from "styled-components";
import { flexBeetweenColumn, flexCenter, flexCenterColumn } from "../../styles/common";

const S = [];

S.div = styled.div`
  width: 500px;
  /* min-height: 100vh; */
  height: 100vh;
  margin: 0 auto;
  ${flexBeetweenColumn};
`;


export default S;
