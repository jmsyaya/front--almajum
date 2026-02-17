import React, { useState, useEffect } from 'react';
import { S } from '../findaccount/style';

const FindAccount = () => {
  const [activeTab, setActiveTab] = useState('id'); // 아이디 비밀번호 탭 전환용
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [authCode, setAuthCode] = useState(''); // 인증번호 입력값 저장용
  const [showToast, setShowToast] = useState(false); // 인증번호 발송 메시지용
  const [timeLeft, setTimeLeft] = useState(0); // 남은 시간 (초)

  // 타이머 로직: timeLeft가 0보다 크면 1초마다 감소
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);


    return () => clearInterval(timer);
  }, [timeLeft]);

  // 초(seconds)를 00:00 형식으로 변환
  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

const handleFindIdClick = () => {
    if (!authCode || authCode.trim() === "") {
      alert("올바른 인증번호를 입력해주세요.");
      return;
    }
    // 인증번호가 입력되었을 때의 다음 로직 (예: API 호출)
    console.log("아이디 찾기 시도:", phone, authCode);
  };

// ============== 인증 번호 에러
const handleVerifyClick = () => {
  // 정규식 설명: ^(시작), \d+(숫자만), $(끝) -> 즉, 처음부터 끝까지 숫자만 있는지 확인
  const isOnlyNumber = /^\d+$/.test(phone);

  // 1. 값이 없거나 
  // 2. 길이가 10자 미만이거나 
  // 3. 숫자가 아닌 값이 포함된 경우
  if (!phone || phone.length < 10 || !isOnlyNumber) {
    alert('올바른 휴대전화 번호를 입력해주세요.');
    setPhoneError(true); // 에러 상태 업데이트 (필요시)
    return;
  }

  // ============== 인증 성공 로직
  setPhoneError(false);
  setIsSent(true);
  setTimeLeft(90);
  setShowToast(true);

    const code = Math.floor(100000 + Math.random() * 900000);
    console.log(code)
    alert(`${phone} 번호로 인증 번호가 발송되었습니다.`);
    //  [${code}] 지움

    setTimeout(() => setShowToast(false), 5000);
  };

  return (
    <S.Container>
      <S.BackButton>←</S.BackButton>
        <S.TabContainer>
          <S.ActiveIndicator activeTab={activeTab} />
          <S.TabItem active={activeTab === 'id'} onClick={() => setActiveTab('id')}>
            아이디 찾기
          </S.TabItem>
          <S.TabItem active={activeTab === 'password'} onClick={() => setActiveTab('password')}>
            비밀번호 찾기
          </S.TabItem>
        </S.TabContainer>

      {/* 비밀번호 찾기 탭일 때만 이메일 입력창 렌더링 */}
      {activeTab === 'password' && (
        <S.InputGroup>
          <S.Label>가입한 이메일 주소 <span>*</span></S.Label>
          <S.InputBox>
            <S.Input 
              type="email"
              placeholder="abc@email.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </S.InputBox>
        </S.InputGroup>
      )}

      <S.InputGroup>
        <S.Label>휴대전화번호 <span>*</span></S.Label>
        <S.InputBox>
          <S.Input 
            placeholder="휴대전화 번호를 입력해주세요." 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <S.VerifyButton onClick={handleVerifyClick} isSent={isSent}>
            {isSent ? '다시 받기' : '인증 번호 받기'}
          </S.VerifyButton>
        </S.InputBox>
      </S.InputGroup>

      <S.InputGroup>
        <S.Label>인증 번호 <span>*</span></S.Label>
        <S.InputBox>
          <S.Input 
            placeholder="인증 번호를 입력해주세요." 
            value={authCode} // value 연결
            onChange={(e) => setAuthCode(e.target.value)} // 입력 시 state 업데이트
          />

          {/* 타이머 표시 영역 */}
          {isSent && timeLeft > 0 && (
            <S.TimerText>{formatTime(timeLeft)}</S.TimerText>
          )}
        </S.InputBox>

      </S.InputGroup>

       {showToast && <S.ToastMessage>인증 번호가 전송되었습니다.</S.ToastMessage>}

      {/* 최종 아이디 찾기 버튼 */}
      <S.BottomButton onClick={handleFindIdClick}>
        아이디 찾기
      </S.BottomButton>

    </S.Container>
  );
};

export default FindAccount;