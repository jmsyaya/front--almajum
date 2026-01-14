import React from 'react';
import S from '../../components/totalstyles/totalStyle';
import { useForm } from 'react-hook-form';

const Withdrawal = () => {
   const { register, handleSubmit, getValues, formState: { errors, isSubmitted, isSubmitting } } = useForm({ mode: "onChange" })//onChange 변경될 때마다 상태를 체크해라
      const Login = handleSubmit((data) => {
         console.log(data)
      })
   return (
      <div style={{ width: "100%", height: "100%", position: 'relative' }}>
         <S.Withdrawal>

            회원탈퇴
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
                        })}
                     />
                  </S.InputWrapper>

               </S.Label>

            </form>
         </S.Withdrawal>
      </div>
   );
};

export default Withdrawal;