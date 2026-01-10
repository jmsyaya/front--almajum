import React from 'react';
import S from './style';
import { Outlet } from 'react-router-dom';
import LoginButton from './LoginButton';

const LoginLayout = () => {
   return (
      <S.Div>
         <h1>환영합니다</h1>
         <h3>더 많은 서비스를 이용하기 위해 로그인을 해주세요.</h3>
         <Outlet />
         <span>계정이 없으신가요?</span>
         <LoginButton size={"join"} shape={"big"} variant={"primary"} border={"gray100"} font={"h6"} color={"blacksub"}>
            회원가입</ LoginButton>
      </S.Div>
   );
};

export default LoginLayout;