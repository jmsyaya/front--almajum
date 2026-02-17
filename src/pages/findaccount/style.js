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
// 탭 버튼 컨테이너 (문의하기 / 문의내역)
TabContainer: styled.div`
  display: flex;
  position: relative; //이 안에서만 움직이기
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
  width: 50%; 
  height: 100%; 
  background-color: #999;
  border-radius: 30px;
  transition: transform 0.3s ease-in-out;
  
  transform: ${props => (props.activeTab === 'id' ? 'translateX(0)' : 'translateX(100%)')};
`,

TabItem: styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 16px;
  z-index: 2; /* 회색 Indicator보다 높게 설정하여 글자가 위로 */
  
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
// 하단 최종 버튼
  BottomButton: styled.button`
    /* 컴포넌트에서 <S.BottomButton isActive={isFormValid} /> 로 보낼 때 */
    background-color: ${props => props.isActive ? '#000000' : '#A3A3A3'};
    color: #FFFFFF;
    width: 100%;
    height: 60px;
    border: none;
    font-weight: bold;
    /* 생략... */
    
    &:disabled {
      cursor: not-allowed;
    }
  `,

// 인증번호 받기 버튼
VerifyButton: styled.button`
    min-width: 90px;
    height: 32px;
    border-radius: 16px;
    font-size: 12px;
    transition: all 0.2s ease; /* 색상 변화를 부드럽게 함 */

    /* isValid가 true일 때만 검정색(#000000)
       글자를 지워 false가 되면 즉시 원래 색상(#F5F5F5)으로 복구
    */
    background-color: ${props => props.isValid ? '#000000' : '#F5F5F5'};
    color: ${props => props.isValid ? '#FFFFFF' : '#999999'};
    border: 1px solid ${props => props.isValid ? '#000000' : '#dddddd'};
    
    cursor: ${props => props.isValid ? 'pointer' : 'default'};

    /* 버튼 클릭 시 효과도 유효할 때만 적용 */
    &:active {
      opacity: ${props => props.isValid ? 0.7 : 1};
    }
  `,

  BottomButton: styled.button`
    /* margin: 20px auto 0 auto; //동그란 버튼 기존스타일처럼
    width: 150px;
    height: 40px;
    background-color: #999;
    color: #fff;
    border: none;
    border-radius: 20px;
    font-size: 14px;
    cursor: pointer;
    margin-top: 20px;
    font-weight: bold; */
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