import React from 'react';
import S from './style';
import { Outlet } from 'react-router-dom';
import LoginButton from './LoginButton';

const LoginLayout = () => {
   return (
      <S.Div>
         <S.H1>환영합니다</S.H1>
         <S.H3>더 많은 서비스를 이용하기 위해<br />로그인을 해주세요</S.H3>
         <Outlet />
         <S.JoinWrapper>
            <S.P>계정이 없으신가요?</S.P>
            <LoginButton size={"join"} shape={"big"} variant={"primary"} border={"gray100"} font={"h6"} color={"blacksub"}>
               회원가입
            </ LoginButton>
         </S.JoinWrapper>
      </S.Div>
   );
};

export default LoginLayout;