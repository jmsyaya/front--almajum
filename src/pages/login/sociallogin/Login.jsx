import React from 'react';
import S from '../style';
import { useNavigate } from 'react-router-dom';
import LoginButton from './LoginButton';
import L from './Logos';
import { faArrowLeftLong } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Login = () => {
   const navigate = useNavigate();
   return (

         <S.Div>
            <S.H1><L.Almajum /> 환영합니다!</S.H1>
            <S.H3>더 많은 서비스를 이용하기 위해<br />로그인을 해주세요</S.H3>
            <S.LoginButtonWrapper>
               <LoginButton
                  size={"socialLogin"}
                  shape={"loginbutton"}
                  variant={"#03C75A"}
                  border={"gray100"}
                  font={"h4"}
                  color={"white"}>
                  <L.NaverLogo />
                  네이버로 1초만에 로그인
               </LoginButton>
               <LoginButton
                  size={"socialLogin"}
                  shape={"loginbutton"}
                  variant={"#FFE300"}
                  border={""}
                  font={"h4"}
                  color={"blacksub"}>
                  <L.KakaoLogo />
                  카카오로 1초만에 로그인
               </LoginButton>
               <LoginButton
                  size={"socialLogin"}
                  shape={"loginbutton"}
                  variant={"secondary"}
                  border={"gray100"}
                  font={"h4"}
                  color={"white"}
                  onClick={() => navigate("/email")}>
                  이메일로 로그인 하기
               </LoginButton>
            </S.LoginButtonWrapper>
            <S.JoinWrapper>
               <S.P>계정이 없으신가요?</S.P>
               <LoginButton size={"join"} shape={"big"} variant={"primary"} border={"gray100"} font={"h6"} color={"blacksub"} onClick={() => navigate("/join")}>
                  회원가입
               </ LoginButton>
            </S.JoinWrapper>
         </S.Div>

   );
};

export default Login;