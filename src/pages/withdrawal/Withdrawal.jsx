import React from 'react';
import S from '../../components/totalstyles/totalStyle';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

const Withdrawal = () => {
   const navigate = useNavigate();

   const mutation = useMutation({
      mutationFn: async (email) => {
         const response = await fetch('/api/withdrawal', {
            method: 'DELETE',
         });
         if (!response.ok) throw new Error('탈퇴 처리 실패');
         return response.json();
      },
      onSuccess: () => {
         alert("회원탈퇴가 완료되었습니다.");
         navigate("/"); // 탈퇴 후 메인으로 이동
      },
      onError: (error) => {
         alert(error.message);
      }
   });

   const onWithdrawalSubmit = (data) => {
      // 2. 실행
      mutation.mutate(data.memberEmail);
   };

   return (
      <div style={{ width: "100%", height: "100%", position: 'relative' }}>
         <S.Withdrawal>

            <form onSubmit={onWithdrawalSubmit}>
               <S.Label>
                  <S.AgreeCheckbox type = {"checkbox"}/>
               </S.Label>
               <S.Label>
                  <S.WithdrawalButton>회원탈퇴</S.WithdrawalButton>
               </S.Label>
            </form>
         </S.Withdrawal>
      </div>
   );
};

export default Withdrawal;