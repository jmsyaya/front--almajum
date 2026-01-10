import React from 'react';
import S from './style';
import LoginButton from './LoginButton';

const Login = () => {
   return (
      <div style={{gap: "20px"}}>
         <LoginButton>네이버</LoginButton>
         <LoginButton>카카오</LoginButton>
         <LoginButton>이메일</LoginButton>
      </div>
   );
};

export default Login;