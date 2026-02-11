import styled from 'styled-components';


export const S = {

// 전체 페이지를 감싸는 최상위 컨테이너
  Container: styled.div`
    display: flex;
    flex-Direction: column;
    padding: 20px;
    width: 100%;
    max-width: 500px;
    margin: 0 auto;
    min-height: 100vh;
    background-color: #F8F8F8;

    box-sizing: border-box;
  `,

// 뒤로가기 화살표
BackButton: styled.div`
  cursor: pointer;
  margin-top: 100px;
  margin-bottom: 20px;
  font-size: 30px;
`,

// 탭 버튼 컨테이너 (아이디 찾기 / 비밀번호 찾기)
TabContainer: styled.div`
  display: flex;
  position: relative; /* Indicator의 기준점 */
  width: 100%;
  height: 48px;
  background-color: #fff;
  border: 1px solid #C1C1C1;
  border-radius: 30px;
  margin-bottom: 30px;
  overflow: hidden;
`,

// 슬라이딩하는 회색 배경 박스
ActiveIndicator: styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 50%; /* 탭이 2개이므로 절반 차지 */
  height: 100%;
  background-color: #999;
  border-radius: 30px;
  transition: transform 0.3s ease-in-out; /* 부드러운 이동 효과 */
  
  /* activeTab이 'id'이면 왼쪽(0), 'password'이면 오른쪽(100%)으로 이동 */
  transform: ${props => (props.activeTab === 'id' ? 'translateX(0)' : 'translateX(100%)')};
`,

TabItem: styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 16px;
  z-index: 1; /* Indicator보다 위에 보이도록 설정 */
  
  /* 글자색은 active 상태에 따라 변경 */
  color: ${props => (props.active ? '#fff' : '#000')};
  transition: color 0.3s ease;
`,

//탭 끝
//이제 인풋그룹


  // 입력하는 곳
  InputGroup: styled.div`
    width: 100%;
    margin-bottom: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  `,

  Label: styled.label`
    font-size: 14px;
    margin-bottom: 8px;
    display: flex;
    align-items: center;

    span {
      color: #ff4d4d;
      margin-left: 4px;
    }
  `,

  // 입력하는 곳2
  InputBox: styled.div`
    display: flex;
    align-items: center;
    width: 100%;
    height: 48px;
    border: 1px solid #C1C1C1;
    border-radius: 4px; 
    padding: 0 12px;
    box-sizing: border-box;
    align-items: center;
    background-color: #FFFFFF;
  `,

  Input: styled.input`
    flex: 1;
    height: 17px; 
    border: none;
    outline: none;
    font-size: 14px;
    align-items: center;
    background-color: #FFFFFF;
  `,

  // 하단 고정 버튼 (아이디찾기 비밀번호찾기)
  BottomButton: styled.button`
    width: 100%;
    height: 60px;
    background-color: #999;
    color: #fff;
    border: none;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    position: fixed;
    bottom: 0;
    left: 0;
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

  /* ✅ props.isSent 값에 따른 조건부 스타일 적용 */
  background-color: ${props => (props.isSent ? '#000000' : '#f5f5f5')};
  color: ${props => (props.isSent ? '#FFFFFF' : '#333333')};

  &:hover {
    opacity: 0.8;
  }
`,

  BottomButton: styled.button`
    bottom: 0;
    left: 0;
    width: 100%;
    height: 60px;
    background-color: #999;
    color: #fff;
    border: none;
    font-size: 14px;
    font-weight: bold;
    margin-top: 20px; 
    cursor: pointer;
    transition: all 0.3s ease;

    /* 숫자 6자리가 입력되었을 때(isValid) 검은색, 아니면 회색 */
    background-color: ${(props) => (props.isValid ? '#000000' : '#999999')};
    color: #ffffff;

    &:hover {
      opacity: ${(props) => (props.isValid ? 0.9 : 1)};
    }
  `,

// 타이머 텍스트
  TimerText: styled.span`
    color: #FF4B4B; 
    font-size: 14px;
    font-weight: 500;
    margin-left: 10px;
    min-width: 40px;
  `,

  ToastMessage: styled.div`
    position: fixed;
    bottom: 60px;
    left: 0;
    width: 100%;
    height: 50px;
    background-color: #fcefed;
    color: #000;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 14px;
    font-weight: bold;
    border-top: 1px solid #f5d5d5;
    z-index: 999;
  `,

    //에러 메시지
  ErrorMessage: styled.p`
    color: #FF4B4B;
    font-family: 'Noto Sans KR';
    font-size: 16px; 
    margin-top: 8px; 
    margin-bottom: 0;
    text-align: left;
    width: 100%;
  `
}