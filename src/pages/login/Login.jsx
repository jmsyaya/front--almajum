import React from 'react';
import S from './style';
import LoginButton from './LoginButton';
import L from './Logos';

const Login = () => {
   return (
      <S.LoginWrapper>
         <LoginButton
            size={"login"}
            shape={"loginbutton"}
            variant={"#03C75A"}
            border={"gray100"}
            font={"h4"}
            color={"white"}>
            <L.NaverLogo />
            네이버로 1초만에 로그인
         </LoginButton>
         <LoginButton
            size={"login"}
            shape={"loginbutton"}
            variant={"#FEE500"}
            border={""}
            font={"h4"}
            color={"blacksub"}>
            <L.KakaoLogo />
            카카오로 1초만에 로그인
         </LoginButton>
         <LoginButton
            size={"login"}
            shape={"loginbutton"}
            variant={"secondary"}
            border={"gray100"}
            font={"h4"}
            color={"white"}>
            이메일로 로그인 하기
         </LoginButton>
      </S.LoginWrapper>
   );
};

export default Login;

