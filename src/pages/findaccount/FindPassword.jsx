import React, { useState } from 'react';
import { S } from '../findaccount/style';

const FindAccount = () => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSent, setIsSent] = useState(false); // 인증번호 발송 여부 상태

  // 인증번호 받기 클릭 핸들러
  const handleVerifyClick = () => {
    if (!phone || phone.length < 10) {
      alert('올바른 휴대전화 번호를 입력해주세요.');
      return;
    }

    // 1. 버튼 스타일 변경을 위한 상태 업데이트
    setIsSent(true);

    // 2. 발송
    const AuthCode = Math.floor(100000 + Math.random() * 900000); // 6자리 랜덤 번호
    alert(`${phone} 번호로 인증번호가 발송되었습니다.`);
  };

  return (
    <S.Container>
      <S.InputGroup>
        <S.Label>가입한 이메일 주소 <span>*</span></S.Label>
        <S.InputBox>
          <S.Input 
            placeholder="이메일주소를 입력해주세요." 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </S.InputBox>
      </S.InputGroup>

      <S.InputGroup>
        <S.Label>휴대전화번호 <span>*</span></S.Label>
        <S.InputBox>
          <S.Input 
            placeholder="휴대전화번호를 입력해주세요." 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          {/* 발송 상태(isSent)에 따라 스타일이 바뀌는 버튼 */}
          <S.VerifyButton 
            onClick={handleVerifyClick}
            isSent={isSent}
          >
            인증번호 받기
          </S.VerifyButton>
        </S.InputBox>
      </S.InputGroup>
      
      
    </S.Container>
  );
};

export default FindPassword;