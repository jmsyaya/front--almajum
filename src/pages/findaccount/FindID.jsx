import React, { useState, useEffect } from 'react';
import { S } from '../findaccount/style';

const FindId = () => {
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [authCode, setAuthCode] = useState('');
  const isAuthCodeValid = /^\d{6}$/.test(authCode);

  // 타이머 카운트다운 로직
  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const handleVerifyClick = () => {
    // 1. 유효성 검사 및 에러 메시지 출력
    if (!phone || phone.length < 10) {
      setPhoneError(true);
      return;
    }

    // 2. 발송 성공 로직
    setPhoneError(false);
    setIsSent(true);
    setTimeLeft(90); // 1분 30초
    setShowToast(true);

    const mockCode = Math.floor(100000 + Math.random() * 900000);
    alert(`${phone} 번호로 인증번호 [${mockCode}]가 발송되었습니다.`);
    
    setTimeout(() => setShowToast(false), 5000);
  };

  return (
    <S.Container>
      {/* 휴대전화번호 섹션 */}
      <S.InputGroup>
        <S.Label>휴대전화번호 <span>*</span></S.Label>
        <S.InputBox>
          <S.Input 
            placeholder="휴대전화 번호를 입력해주세요." 
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (phoneError) setPhoneError(false);
            }}
          />
          <S.VerifyButton onClick={handleVerifyClick} isSent={isSent}>
            {isSent ? '다시 받기' : '인증 번호 받기'}
          </S.VerifyButton>
        </S.InputBox>
        {/* 에러 메시지 (alert 대신 출력) */}
        {phoneError && (
          <S.ErrorMessage>휴대전화 번호를 확인하세요.</S.ErrorMessage>
        )}
      </S.InputGroup>

      {/* 인증 번호 섹션 */}
      <S.InputGroup>
        <S.Label>인증 번호 <span>*</span></S.Label>
        <S.InputBox>
          <S.Input placeholder="인증 번호를 입력해주세요." />
          {isSent && timeLeft > 0 && (
            <S.TimerText>{formatTime(timeLeft)}</S.TimerText>
          )}
          value={authCode}
            onChange={(e) => {
              // 이전 가이드대로 숫자만 6자리까지 입력 제한
              const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 6);
              setAuthCode(value);
            }}
        </S.InputBox>
      </S.InputGroup>

      {/* 하단 알림 메시지 */}
      {showToast && (
        <S.ToastMessage>인증번호가 전송되었습니다.</S.ToastMessage>
      )}

      {/* 최종 아이디 찾기 버튼 */}
      <S.BottomButton>아이디 찾기</S.BottomButton>
    </S.Container>
  );
};

export default FindId;