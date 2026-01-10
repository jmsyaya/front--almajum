import React from 'react';
import S from './style';
import { useForm } from 'react-hook-form';

const EmailLogin = () => {
   // react-hook-form 실무에서 많이 사용되는 form태그 관리 함수
   const { register, handleSubmit, getValues, formState: { errors, isSubmitted, isSubmitting } } = useForm({ mode: "onChange" })//onChange 변경될 때마다 상태를 체크해라
   const Login = handleSubmit((data) => {
      console.log(data)
   })
   const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
   const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[!@#])[\da-zA-Z!@#]{8,}$/;

   return (
      <div>
         <form onSubmit={Login}>
            <S.Label >
               <p>email</p>
               <input type="text"
                  placeholder='Enter email'
                  {...register("memberEmail", {
                     required: true,
                     pattern: {
                        value: emailRegex,
                     },
                  })}
               />
               {errors && errors?.memberEmail?.type === "required" && (
                  <S.ErrorMessage>Enter Email</S.ErrorMessage>
               )}
               {errors && errors?.memberEmail?.type === "pattern" && (
                  <S.ErrorMessage>Enter Email in the form</S.ErrorMessage>
               )}
               <p>password</p>
               <input type="password"
                  placeholder='Enter password'
                  {...register("memberPassword", {
                     required: true,
                     pattern: {
                        value: passwordRegex,
                     },
                  })}
               />
               {errors && errors?.memberPassword?.type === 'required' && (
                  <S.ErrorMessage>Enter Password</S.ErrorMessage>
               )}
               {errors && errors?.memberPassword?.type === 'pattern' && (
                  <S.ErrorMessage>Lowercase letters, numbers and special characters are necessary</S.ErrorMessage>
               )}
            </S.Label>

            <button disabled={isSubmitting}>Login</button>
         </form>
      </div>
   );
};

export default EmailLogin;