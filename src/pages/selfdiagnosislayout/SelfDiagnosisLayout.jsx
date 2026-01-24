import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import S from './style';

const SelfDiagnosisLayout = () => {
   const [activeTap, setActiveTap] = useState('pill');
   const [sympActive, setSympActive] = useState("감기")
   const diagnosisList = ["감기", "두통", "동상", "위염", "식중독", "복통"]
   const buttonList = diagnosisList
      .map((data, i) =>
         <S.SymptomsButton
            key={i}
            type='button'
            name={data}
            $active={sympActive === data}
            onClick={() => setSympActive( data )}>
               {data}
         </S.SymptomsButton>)
      const showList = buttonList.slice(0, 6)
      console.log(showList)
   return (
      <S.Div>
         <S.SearchThemeDiv>
            <S.ThemeButton type='button' $active={activeTap === 'pill'} onClick={() => setActiveTap('pill')} >약</S.ThemeButton>
            <S.ThemeButton type='button' $active={activeTap === 'nutrition'} onClick={() => setActiveTap('nutrition')}>영양제</S.ThemeButton>
         </S.SearchThemeDiv>
         <S.SearchWrapper>
            <S.SearchDiv>
               <S.H2Search>증상검색</S.H2Search>
               <S.SearchInput type="text" placeholder='진단을 희망하는 증상을 입력하세요' />
            </S.SearchDiv>
         </S.SearchWrapper>
         <S.H2>자가진단 목록</S.H2>
         <S.ListWrapper>
            {showList}
            <S.MoreButton>더보기</S.MoreButton>
         </S.ListWrapper>
         <Outlet />
      </S.Div>
   );
};

export default SelfDiagnosisLayout;