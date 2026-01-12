import React from 'react';
import S from '../style';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

const EmailLogin = () => {
   // react-hook-form 실무에서 많이 사용되는 form태그 관리 함수
   const { register, handleSubmit, getValues, formState: { errors, isSubmitted, isSubmitting } } = useForm({ mode: "onChange" })//onChange 변경될 때마다 상태를 체크해라
   const Login = handleSubmit((data) => {
      console.log(data)
   })
   const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
   const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[!@#$%^&*])[\da-zA-Z!@#$%^&*]{8,16}$/;

   return (
      <div>
         <Link to={"/login"}>
            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24">
               <path fill="black" fillRule="evenodd" d="M10.53 5.47a.75.75 0 0 1 0 1.06l-4.72 4.72H20a.75.75 0 0 1 0 1.5H5.81l4.72 4.72a.75.75 0 1 1-1.06 1.06l-6-6a.75.75 0 0 1 0-1.06l6-6a.75.75 0 0 1 1.06 0" clipRule="evenodd">
               </path>
            </svg>
         </Link>
         <S.H1 weight={"bold"}>로그인</S.H1>
         <form onSubmit={Login}>
            <S.Label>
               <p>이메일 *</p>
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
               {errors && errors?.memberEmail?.type === "required" && (
                  <S.ErrorMessage>이메일을 입력해주세요</S.ErrorMessage>
               )}
               {errors && errors?.memberEmail?.type === "pattern" && (
                  <S.ErrorMessage>올바른 이메일 형식이 아닙니다.</S.ErrorMessage>
               )}
               <p>비밀번호 *</p>
               <S.InputOfLogin
                  border={"gray100"}
                  type="password"
                  placeholder='영문, 숫자, 특수문자 조합 8~16자'
                  {...register("memberPassword", {
                     required: true,
                     pattern: {
                        value: passwordRegex,
                     },
                  })}
               />
               {errors && errors?.memberPassword?.type === 'required' && (
                  <S.ErrorMessage>비밀번호를 입력해주세요</S.ErrorMessage>
               )}
               {errors && errors?.memberPassword?.type === 'pattern' && (
                  <S.ErrorMessage>영문, 숫자, 특수문자 조합 8~16자로 입력해주세요</S.ErrorMessage>
               )}
            </S.Label>

            <button disabled={isSubmitting}>Login</button>
         </form>
      </div>
   );
};

export default EmailLogin;