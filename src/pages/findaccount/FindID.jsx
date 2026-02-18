import React, { useState, useEffect } from 'react';
import { S } from '../findaccount/style';

const FindID = () => {
  const [phone, setPhone] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [authCode, setAuthCode] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  // --- 유효성 검사 (숫자 10~11자리 체크) ---
  const purePhoneNumbers = phone.replace(/[^0-9]/g, '');
  const isPhoneValid = /^\d{10,11}$/.test(purePhoneNumbers);

  // --- 최종 버튼 활성화 (번호 유효 + 인증번호 6자리) ---
  const isFormValid = isPhoneValid && authCode.length === 6;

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
    if (!isPhoneValid) {
      alert('올바른 휴대전화 번호를 입력해주세요.');
      setPhoneError(true);
      return;
    }

    setPhoneError(false);
    setIsSent(true);
    setTimeLeft(90);
    setShowToast(true);

    alert(`${phone} 번호로 인증 번호가 발송되었습니다.`);
    setTimeout(() => setShowToast(false), 5000);
  };

  const handleFindIdSubmit = () => {
    if (!isFormValid) return;
    console.log("아이디 찾기 시도:", phone, authCode);
  };

  return (
    <>
      {/* 휴대전화번호 입력 섹션 */}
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
            isValid={isPhoneValid} // 유효할 때 검정색으로 변경
          >
            {isSent ? '다시 받기' : '인증 번호 받기'}
          </S.VerifyButton>
        </S.InputBox>
        {phoneError && <S.ErrorMessage>휴대전화번호를 확인하세요.</S.ErrorMessage>}
      </S.InputGroup>

      {/* 인증번호 입력 섹션 */}
      <S.InputGroup>
        <S.Label>인증 번호 <span>*</span></S.Label>
        <S.InputBox>
          <S.Input 
            placeholder="인증 번호를 입력해주세요." 
            value={authCode}
            maxLength={6}
            onChange={(e) => setAuthCode(e.target.value.replace(/[^0-9]/g, ''))}
          />
          {isSent && timeLeft > 0 && (
            <S.TimerText>{formatTime(timeLeft)}</S.TimerText>
          )}
        </S.InputBox>
      </S.InputGroup>

      {showToast && <S.ToastMessage>인증 번호가 전송되었습니다.</S.ToastMessage>}

      {/* 하단 최종 버튼: 모든 입력 완료 시 검정색 활성화 */}
      <S.BottomButton 
        onClick={handleFindIdSubmit}
        isActive={isFormValid}
        disabled={!isFormValid}
      >
        아이디 찾기
      </S.BottomButton>
    </>
  );
};

export default FindID;