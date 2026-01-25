import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components";

const S = [];

S.TitleDiv = styled.div`
width: 418px;
height: 100px;
  border: solid 1px ${({ theme }) => theme.PALLETE.gray["100"]};
  border-radius: 20px;
  background-color: #fff;
  `;
S.H2 = styled.h2`
  font-size: ${({ theme }) => theme.FONT_SIZE["h2"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h2"]};
  font-weight: 700;
  margin: 15px 0 10px 40px;
  `;
   S.QUl = styled.ul`
   display: flex;
   flex-direction: column;
   gap:11px;
   margin: 15px 0 10px 40px;
   `;
  S.QLi = styled.li`
  position: relative;
  display: flex;
  align-items: center;
  width: 420px;
  height: 47px;
  border: solid 1px ${({theme})=> theme.PALLETE.gray["100"]};
  border-radius: 20px;
   padding: 20px;
   background-color: #fff;
  `;
  S.YesOrNoButton= styled.button`
  position: absolute;
  right: 30px;
      width: 30px;
      height: auto;
      list-style: none;
      background-color: inherit;
      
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

S.IconX = styled(FontAwesomeIcon)`
  opacity: ${props => (props.$checked ? 0 : 1)};
  transform: ${props => (props.$checked ? "rotate(90deg) scale(0)" : "rotate(0) scale(1)")};
`;

S.IconO = styled(FontAwesomeIcon)`
  opacity: ${props => (props.$checked ? 1 : 0)};
  transform: ${props => (props.$checked ? "rotate(0) scale(1)" : "rotate(-90deg) scale(0)")};
`;

S.IconWrapper = styled.div`
  position: relative;
  width: 20px;
  height: 20px;
  margin-left: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

// X의 두 막대기를 공통 스타일로 정의
const Line = styled.span`
  position: absolute;
  width: 100%;
  height: 2px;
  background-color: ${({ $checked }) => ($checked ? "#4CAF50" : "#ff4d4d")};
  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.27, 1.55);
  border-radius: 2px;
`;

// 첫 번째 막대기 (\)
S.Line1 = styled(Line)`
  transform: ${({ $checked }) => 
    $checked ? "rotate(45deg) scaleX(0.7)" : "rotate(45deg)"};
  /* 체크 시 원의 일부분처럼 보이게 하기 위해 곡률 조정은 Wrapper에서 처리하거나 
     단순 회전/축소로 흉내냅니다. */
`;

// 두 번째 막대기 (/)
S.Line2 = styled(Line)`
  transform: ${({ $checked }) => 
    $checked ? "rotate(-45deg) scaleX(0.7)" : "rotate(-45deg)"};
`;

// 실제 원 모양을 흉내 낼 테두리
S.MorphCircle = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  border: 2px solid #4CAF50;
  border-radius: ${({ $checked }) => ($checked ? "50%" : "0%")};
  opacity: ${({ $checked }) => ($checked ? 1 : 0)};
  transform: ${({ $checked }) => ($checked ? "scale(1)" : "scale(0.5)")};
  transition: all 0.4s ease-in-out;
`;
export default S;