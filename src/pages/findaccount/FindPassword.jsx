import React, { useState, useEffect } from 'react';
import { S } from '../findaccount/style';

const FindPassword = () => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [authCode, setAuthCode] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  // --- 실시간 유효성 검사 로직 ---
  const pureNumbers = phone.replace(/[^0-9]/g, '');
  const isPhoneValid = pureNumbers.length >= 10 && pureNumbers.length <= 11;
  
  // ✅ 하단 버튼 활성화 조건: 이메일 입력 + 휴대전화 유효 + 인증번호 정확히 6자
  const isFormValid = email.trim().length > 0 && isPhoneValid && authCode.length === 6;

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
    if (!isPhoneValid) return;
    setIsSent(true);
    setTimeLeft(90);
    setShowToast(true);
    alert(`${phone} 번호로 인증 번호가 발송되었습니다.`);
    setTimeout(() => setShowToast(false), 5000);
  };

  return (
    <>
      {/* 1. 가입한 이메일 주소 */}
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

      {/* 2. 휴대전화번호 */}
      <S.InputGroup>
        <S.Label>휴대전화번호 <span>*</span></S.Label>
        <S.InputBox>
          <S.Input 
            placeholder="01012341234"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <S.VerifyButton 
            onClick={handleVerifyClick} 
            isSent={isSent}
            isValid={isPhoneValid}
          >
            {isSent ? '다시 받기' : '인증 번호 받기'}
          </S.VerifyButton>
        </S.InputBox>
      </S.InputGroup>

      {/* 3. 인증 번호 (6자 입력 시 하단 버튼 즉시 활성화) */}
      <S.InputGroup>
        <S.Label>인증 번호 <span>*</span></S.Label>
        <S.InputBox>
          <S.Input 
            placeholder="인증 번호를 입력해주세요." 
            value={authCode}
            maxLength={6} // 6자 초과 입력 방지
            onChange={(e) => setAuthCode(e.target.value.replace(/[^0-9]/g, ''))}
          />
          {isSent && timeLeft > 0 && (
            <S.TimerText>{formatTime(timeLeft)}</S.TimerText>
          )}
        </S.InputBox>
      </S.InputGroup>
{/* 
      {showToast && <S.ToastMessage>인증 번호가 발송되었습니다.</S.ToastMessage>} */}

      {/* ✅ isActive props를 통해 실시간 색상 변경 */}
      <S.BottomButton 
        isActive={isFormValid} 
        disabled={!isFormValid}
        onClick={() => console.log("비밀번호 찾기 진행")}
      >
        비밀번호 찾기
      </S.BottomButton>
    </>
  );
};

export default FindPassword;