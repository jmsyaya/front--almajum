import React, { useState } from 'react';
import S from '../../components/totalstyles/totalStyle';
import {
   flexCenterRow,
   h3Medium,
   h6Medium,
   h7Medium,
} from "../../styles/common";
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { isDisabled } from '@testing-library/user-event/dist/utils';

const Withdrawal = () => {
   const StyledH3 = styled.h3`
   position: absolute;
   top: 40px;
   left: 30px;
   gap: 16px;
   ${flexCenterRow};
   ${h3Medium}
   `;
   const StyledH6 = styled.h6`
   ${h6Medium}
   position: absolute;
   top: 80px;
   left: 50px;
   letter-spacing: 0.4px;
   `;
   const warning = <svg width="20" height="22" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10.0025 0C9.5025 0 9.0025 0.207602 8.5925 0.644659L0.5925 9.3858C-0.1975 10.2381 -0.1975 11.6148 0.5925 12.4671L8.5925 21.2082C9.3725 22.0714 10.6325 22.0714 11.4125 21.2082L19.4125 12.4671C20.2025 11.6148 20.2025 10.2381 19.4125 9.3858L11.4125 0.644659C11.0025 0.207602 10.5025 0 10.0025 0ZM10.0025 2.18529L18.0025 10.9264L10.0025 19.6676L2.0025 10.9264M9.0025 5.46321V12.0191H11.0025V5.46321M9.0025 14.2044V16.3896H11.0025V14.2044H9.0025Z" fill="black" />
   </svg>


   const navigate = useNavigate();
   const [ isAgree, setIsAgree ] = useState(false);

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
      data.preventDefault();
      // 2. 실행
      mutation.mutate();
   };

   return (
      <div style={{ position: 'relative' }}>
         <S.Withdrawal>
            <StyledH3>
               {warning}
               알마줌을 떠나시나요?
            </StyledH3>
            <StyledH6>
               계정을 삭제하면 내 증상 기록, 약 바구니, <br />
               맞춤 추천 정보가 모두 사라지며 <br />
               다시 복구할 수 없습니다. <br />
               그래도 탈퇴를 진행하시겠습니까?

            </StyledH6>
            <form onSubmit={onWithdrawalSubmit}>
               <S.Label style={{
                  display: "flex", justifyContent: "center", alignItems: "center", position: "absolute", left: "108px"
                  , bottom: "82px"
               }}>
                  <S.AgreeCheckbox type={"checkbox"} onChange={(e) =>  setIsAgree(e.target.checked) } />
                  <span style={{ fontSize: "12px" }}>상기 내용을 확인하였으며, 동의합니다.</span>
               </S.Label>
               <S.Label>
                  <S.WithdrawalButton disabled={!isAgree}>회원탈퇴</S.WithdrawalButton>
               </S.Label>
            </form>
         </S.Withdrawal>
      </div>
   );
};

export default Withdrawal;