import React, { useEffect, useState } from 'react';
import S from './style';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

const Withdrawal = ({ onClose, isOpen }) => {
   const warning = <svg width="30" viewBox="0 0 30 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10.0025 0C9.5025 0 9.0025 0.207602 8.5925 0.644659L0.5925 9.3858C-0.1975 10.2381 -0.1975 11.6148 0.5925 12.4671L8.5925 21.2082C9.3725 22.0714 10.6325 22.0714 11.4125 21.2082L19.4125 12.4671C20.2025 11.6148 20.2025 10.2381 19.4125 9.3858L11.4125 0.644659C11.0025 0.207602 10.5025 0 10.0025 0ZM10.0025 2.18529L18.0025 10.9264L10.0025 19.6676L2.0025 10.9264M9.0025 5.46321V12.0191H11.0025V5.46321M9.0025 14.2044V16.3896H11.0025V14.2044H9.0025Z" fill="black" />
   </svg>


   // const navigate = useNavigate();
   const [isAgree, setIsAgree] = useState(false);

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
         // navigate("/"); // 탈퇴 후 메인으로 이동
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

   useEffect(() => {
      if (isOpen) {
         // 모달이 열리면 스크롤 방지
         document.body.style.overflow = 'hidden';
      } else {
         // 모달이 닫히면 스크롤 복구
         document.body.style.overflow = 'unset';
      }

      // 컴포넌트가 언마운트(사라질 때)될 때를 대비한 클린업 함수
      return () => {
         document.body.style.overflow = 'unset';
      };
   }, [isOpen]);

   return (
      <S.Overlay onClick={onClose}>
         <S.Wrapper onClick={(e) => e.stopPropagation()}>
            <S.Withdrawal>
               <div>
                  <S.StyledH2>
                     {warning}
                     알맞음을 떠나시나요?
                  </S.StyledH2>

                  <S.StyledH4>
                     계정을 삭제하면 내 증상 기록, 약 바구니, <br />
                     맞춤 추천 정보가 모두 사라지며 <br />
                     다시 복구할 수 없습니다. <br />
                     그래도 탈퇴를 진행하시겠습니까?
                  </S.StyledH4>
               </div>
               <form onSubmit={onWithdrawalSubmit}>
                  <S.AgreeAndBtnWrapper>
                     <S.Label>
                        <S.AgreeCheckbox type={"checkbox"} onChange={(e) => setIsAgree(e.target.checked)} />
                        <h5>상기 내용을 확인하였으며, 동의합니다.</h5>
                     </S.Label>
                     <S.WithdrawalButton disabled={!isAgree}>회원탈퇴</S.WithdrawalButton>
                  </S.AgreeAndBtnWrapper>
               </form>
            </S.Withdrawal>
         </S.Wrapper>
      </S.Overlay>

   );
};

export default Withdrawal;