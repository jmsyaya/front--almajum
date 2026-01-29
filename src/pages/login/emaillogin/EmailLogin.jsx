import React, { useState } from 'react';
import S from '../style';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import LoginButton from '../sociallogin/LoginButton';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeftLong } from '@fortawesome/free-solid-svg-icons';

const EmailLogin = () => {
   const navigate = useNavigate();
   // react-hook-form 실무에서 많이 사용되는 form태그 관리 함수
   const { register, handleSubmit, getValues, formState: { errors, isSubmitted, isSubmitting, isValid } } = useForm({ mode: "onChange" })//onChange 변경될 때마다 상태를 체크해라
   const Login = handleSubmit(async (data) => {
      const {memberEmail, memberPassword} = data;
      const member = {
         memberEmail: memberEmail,
         memberPassword: memberPassword
      }
      const res = await fetch("", {
         method: "GET",
         headers: {
            "Content-Type": "appliction/json"
         },
         body: JSON.stringify(member),
      })
      if (!res.ok) throw new Error("아이디 없음")
      const datas = await res.json()
      console.log("서버로 보낼 데이터: ", datas)
      navigate("/")
   })

   const [showPassword, setShowPassword] = useState(false);
   const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
   };

   const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
   const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[!@#$%^&*])[\da-zA-Z!@#$%^&*]{8,16}$/;

   return (
      <S.Wrapper>
         <div>
            <S.BackButton to={"/login"} >
               <FontAwesomeIcon icon={faArrowLeftLong} />
            </S.BackButton>
            <S.H1 weight={"bold"}>로그인</S.H1>
            <form onSubmit={Login}>
               <S.Label>
                  <S.PEmail>이메일 *</S.PEmail>
                  <S.InputWrapper>
                     <S.InputOfLogin
                        border={"gray100"}
                        type="text"
                        placeholder='이메일 주소를 입력해주세요'
                        {...register("memberEmail", {
                           required: true,
                           pattern: {
                              value: emailRegex,
                           },
                        })}
                     />
                  </S.InputWrapper>
                  {errors && errors?.memberEmail?.type === "required" && (
                     <S.ErrorMessage>이메일을 입력해주세요</S.ErrorMessage>
                  )}
                  {errors && errors?.memberEmail?.type === "pattern" && (
                     <S.ErrorMessage>올바른 이메일 형식이 아닙니다.</S.ErrorMessage>
                  )}
                  <S.PPassword>비밀번호 *</S.PPassword>
                  <S.InputWrapper>
                     <S.InputOfLogin
                        border={"gray100"}
                        type={showPassword ? "text" : "password"}
                        placeholder='영문, 숫자, 특수문자 조합 8~16자'
                        {...register("memberPassword", {
                           required: true,
                           pattern: {
                              value: passwordRegex,
                           },
                        })}
                     />
                     <S.VisibilityButton
                        type="button"
                        onClick={togglePasswordVisibility}
                     >
                        {showPassword ? '👁️' : '🙈'} {/* 아이콘을 상황에 맞게 변경 */}
                     </S.VisibilityButton>
                  </S.InputWrapper>
                  {errors && errors?.memberPassword?.type === 'required' && (
                     <S.ErrorMessage>비밀번호를 입력해주세요</S.ErrorMessage>
                  )}
                  {errors && errors?.memberPassword?.type === 'pattern' && (
                     <S.ErrorMessage>영문, 숫자, 특수문자 조합 8~16자로 입력해주세요</S.ErrorMessage>
                  )}
                  { }
               </S.Label>
               <S.SaveNFindWrapper>
                  <S.Label>
                     <S.SaveId>
                        <S.Checkbox type="checkbox" /><S.H6 color={"black"}>아이디 저장</S.H6>
                     </S.SaveId>
                  </S.Label>
                  <S.FindWrapper>
                     <S.Link to={"find-id"}>아이디 찾기</S.Link>
                     <S.Stick>|</S.Stick>
                     <S.Link to={"find-password"}>비밀번호 찾기</S.Link>
                  </S.FindWrapper>
               </S.SaveNFindWrapper>

               <LoginButton
                  disabled={isValid || isSubmitting}
                  size={"login"}
                  shape={""}
                  variant={isValid ? "#000" : "gray300"}
                  border={"gray200"}
                  font={"p"}
                  color={"white"}
                  type={"submit"}>
                  {isSubmitting ? "로그인 중..." : "로그인"}
               </LoginButton>

               <S.JoinWrapper>
                  <S.P>계정이 없으신가요?</S.P>
                  <LoginButton size={"join"} shape={"big"} variant={"primary"} border={"gray100"} font={"h6"} color={"blacksub"}
                     onClick={() => navigate("/join")}>
                     회원가입
                  </ LoginButton>
               </S.JoinWrapper>
            </form>
         </div>
      </S.Wrapper>
   );
};

export default EmailLogin;