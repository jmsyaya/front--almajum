
import React from 'react';
import { S } from './style';

const Timer = () => {
   //   if (!isOpen) return null;
   return (
      <S.Container>
         <S.HeaderRow>
            <S.Title>복용 타이머</S.Title>

         </S.HeaderRow>

         <S.ControlRow>
            <S.CircleBtn onClick={() => { }}>+</S.CircleBtn>
            <S.CircleBtn onClick={() => { }}>-</S.CircleBtn>
         </S.ControlRow>

         <S.EmptyWrapper>약이나 영양제를 추가해주세요.</S.EmptyWrapper>

      </S.Container>
   );
};

export default Timer;