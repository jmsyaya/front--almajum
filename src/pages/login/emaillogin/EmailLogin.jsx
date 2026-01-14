import React, { useState } from 'react';
import S from '../style';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import LoginButton from '../sociallogin/LoginButton';

const EmailLogin = () => {
   const navigate = useNavigate();
   // react-hook-form 실무에서 많이 사용되는 form태그 관리 함수
   const { register, handleSubmit, getValues, formState: { errors, isSubmitted, isSubmitting } } = useForm({ mode: "onChange" })//onChange 변경될 때마다 상태를 체크해라
   const Login = handleSubmit((data) => {
      console.log(data)
   })

   const [showPassword, setShowPassword] = useState(false);

   const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
   };

   const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
   const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[!@#$%^&*])[\da-zA-Z!@#$%^&*]{8,16}$/;

   return (
      <div>
         <Link to={"/login"} >
            <svg style={{ marginBottom: "22px" }} xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24">
               <path fill="black" fillRule="evenodd" d="M10.53 5.47a.75.75 0 0 1 0 1.06l-4.72 4.72H20a.75.75 0 0 1 0 1.5H5.81l4.72 4.72a.75.75 0 1 1-1.06 1.06l-6-6a.75.75 0 0 1 0-1.06l6-6a.75.75 0 0 1 1.06 0" clipRule="evenodd">
               </path>
            </svg>
         </Link>
         <S.H1 weight={"bold"}>로그인</S.H1>
         <form onSubmit={Login}>
            <S.Label>
               <p style={{ margin: "0 0 8px 0" }}>이메일 *</p>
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
               <p style={{ margin: "12px 0 8px 0" }}>비밀번호 *</p>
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
            </S.Label>
            <div className="subWrapper" style={{ display: "flex", justifyContent: "space-between", margin: "14px 0" }}>
               <div className="saveId" style={{ display: "flex", alignItems: "center" }}>
                  <S.Checkbox type="checkbox" /><S.H6 color={"black"}>아이디 저장</S.H6>
               </div>
               <div className="find" style={{ marginRight: "18px" }}>
                  <S.Link to={"find-id"}>  아이디 찾기 </S.Link>
                  <span style={{ margin: "0 14px" }}>|</span>
                  <S.Link to={"find-password"}> 비밀번호 찾기 </S.Link>
               </div>
            </div>

            <LoginButton
               disabled={isSubmitting}
               size={"login"}
               shape={""}
               variant={"gray300"}
               border={"gray200"}
               font={"p"}
               color={"white"}
               onClick={() => navigate("/")}>
               로그인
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
   );
};

export default EmailLogin;