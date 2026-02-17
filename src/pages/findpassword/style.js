import styled from 'styled-components';


export const S = {
  Container: styled.div` //전체 박스
    display: flex;
    align-items: center;
    width: 100%;
    height: 48px;
    border: 1px solid #ccc;
    border-radius: 4px; 
    padding: 0 12px;
    box-sizing: border-box;
  `,

  BackButton: styled.div` // 뒤로가기 버튼 화살표
  
  `,

  TabWrapper: styled.div` //탭 전체
    display: flex;
    width: 100%;
    border: 1px solid #ddd;
    border-radius: 25px;
    overflow: hidden;
    margin-bottom: 25px;
  `,

// ID탭과 PW 탭을 따로 나눠서 삼항연산자로 전환 효과를 적용해보기

  IdTab: styled.button`
    flex: 1;
    padding: 12px 0;
    border: none;
    cursor: pointer;
    font-size: 14px;
    transition: background-color 0.3s; 
    /* background-color: activeTab === 'ID' ? #000 : #fff; 
    color: activeTab === 'ID' ? #fff : #333;
    font-weight: activeTab === 'ID' ? bold : normal;  */ //오류나서 일단 보류
  `,

  PwTab: styled.button`
    flex: 1;
    padding: 12px 0;
    border: none;
    cursor: pointer;
    font-size: 14px;
    transition: background-color 0.3s;
    /* background-color: activeTab === 'PW' ? #000 : #fff;
    color: activeTab === 'PW' ? #fff : #333;
    font-weight: activeTab === 'PW' ? bold : normal; */
  `,

// 인증번호 받기 버튼
 VerifyButton: styled.button`
  width: 100px;
  height: 32px;
  border: 1px solid #ddd;
  border-radius: 20px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;

  /* isSent props에 따라 컬러 변경 */
  /* background-color: ${props => props.isSent ? '#000000' : '#FFFFFF'};
  color: ${props => props.isSent ? '#FFFFFF' : '#333333'};
  border-color: ${props => props.isSent ? '#000000' : '#dddddd'}; */

  &:hover {
    opacity: 0.8;
  }
`,

  FindIdButton: styled.button`
    width: 100%;
    display: flex;
    justify-content: center; 
    align-items: center;
    position: fixed;    // 화면 하단에 고정
    bottom: 0;
    left: 0;
  `
}