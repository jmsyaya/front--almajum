import React from 'react';
import { Outlet } from 'react-router-dom';
import S from './style';

const SelfDiagnosisLayout = () => {
   const diagnosisList = ["감기", "두통","동상", "위염", "식중독", "복통"]
   const buttonList = diagnosisList.map((data, i)=> <button key={i} type='button' style={{width:"128px", height:"30px"}}>{data}</button>)

   return (
      <S.Div>
         <S.SearchThemeDiv>
            <S.ThemeButton type='button'>약</S.ThemeButton>
            <S.ThemeButton type='button'>영양제</S.ThemeButton>
         </S.SearchThemeDiv>
         <S.SearchWrapper>
            <S.SearchDiv>
               <S.H2Search>증상검색</S.H2Search>
               <S.SearchInput type="text" placeholder='진단을 희망하는 증상을 입력하세요' />
            </S.SearchDiv>
         </S.SearchWrapper>
         <S.H2>자가진단 목록</S.H2>
         <S.ListWrapper>
            {buttonList}
         </S.ListWrapper>
         <Outlet/>
      </S.Div>
   );
};

export default SelfDiagnosisLayout;