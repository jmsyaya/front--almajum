import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components";

const S = {};

S.TitleDiv = styled.div`
  width: 418px;
  height: 100px;
  border: solid 1px ${({ theme }) => theme.PALLETE.gray["100"]};
  border-radius: 20px;
  background-color: #fff;
`;
S.H2 = styled.h2`
  font-size: 21px;
  line-height: ${({ theme }) => theme.FONT_LINE["h2"]};
  font-weight: 700;
  margin: 15px 0 10px 45px;
`;
S.QUl = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 11px;
  margin: 15px 0 10px 40px;
`;
S.QLi = styled.li`
  position: relative;
  display: flex;
  align-items: center;
  width: 420px;
  border: solid 1px ${({ theme }) => theme.PALLETE.gray["100"]};
  border-radius: 20px;
  padding: 15px 16px;
  background-color: #fff;
`;

S.QText = styled.span`
display: flex;
width: 330px;
gap: 3px;
font-size: 16px;
font-weight: 500;
line-height: 22px;
margin-left: 3px;
word-break: keep-all;
letter-spacing: 0.4px;
`;

// style.js 에 추가할 스타일
S.IconContainer = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    position: absolute;
    transition: all 0.4s ease-in-out; // 부드러운 변화의 핵심
  }
`;

S.IconWrapper = styled.div`
  position: relative;
  width: 24px;
  height: 24px;
  margin-left: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

// SVG 자체에 애니메이션 적용
S.MorphingSvg = styled.svg`
  width: 100%;
  height: 100%;
  overflow: visible;
`;

// 공통 Path 스타일
const MorphPath = styled.path`
  fill: none;
  stroke-width: 3;
  stroke-linecap: round;
  transition:
    d 0.4s cubic-bezier(0.4, 0, 0.2, 1),
    stroke 0.4s ease;
  /* stroke-dasharray를 조절하면 더 물방울 같은 느낌이 납니다 */
  stroke-dasharray: 20vh;
`;

// 좌측: > 모양에서 완벽한 반원 ( 모양으로
S.LineLeft = styled(MorphPath).attrs(({ $checked }) => ({
  d: $checked
    ? "M 12,2 C 6.48,2 2,6.48 2,12 C 2,17.52 6.48,22 12,22" // 체크 시: 완벽한 반원 (
    : "M 5,5 C 5,5 12,12 12,12 C 12,12 5,19 5,19", // X의 왼쪽 부분: >
}))`
  stroke: ${({ $checked }) => ($checked ? "#4566d4ff" : "#eb594eff")};
`;

// 우측: < 모양에서 완벽한 반원 ) 모양으로
S.LineRight = styled(MorphPath).attrs(({ $checked }) => ({
  d: $checked
    ? "M 12,2 C 17.52,2 22,6.48 22,12 C 22,17.52 17.52,22 12,22" // 체크 시: 완벽한 반원 )
    : "M 19,5 C 19,5 12,12 12,12 C 12,12 19,19 19,19", // X의 오른쪽 부분: <
}))`
  stroke: ${({ $checked }) => ($checked ? "#4566d4ff" : "#eb594eff")};
`;

S.YesOrNoButton = styled.button`
  position: absolute;
  right: 30px;
  display: flex;
  align-items: center;
  background-color: transparent;
  border: none;
  cursor: pointer;
  transition: color 0.3s;
`;

S.ResultButtonWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
`;

S.ResultButton = styled.button`
  margin-top: 30px;
  width: 100px;
  height: 42px;
  background-color: #000000b7;
  color: #fff;
  border: none;
  border-radius: 20px;
  cursor: pointer;
`;

S.H5 = styled.h5`
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
`;

export default S;
