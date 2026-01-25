import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import S from './style';

const SelfDiagnosisLayout = () => {
   const [activeMore, setActiveMore] = useState(false)
   const more = activeMore ? "접기" : "더보기"
   const [activeTap, setActiveTap] = useState('pill');
   const [sympActive, setSympActive] = useState("감기")
   const lists = {
      pill:["감기", "두통", "치통", "근육통", "관절염", "위통(속쓰림)", "복통", "구토", "설사", "변비", "구내염"],
      nutrition:  ["피로/활력", "면역력", "눈건강", "탈모", "수면", "스트레스", "혈액/혈관", "피부미용", "소화/장건강", "뇌/신경"]
   }
   const currentList = lists[activeTap]
   const visibleList = activeMore ? currentList : currentList.slice(0,6);

   const shownButtonList = visibleList.map((data, i)=>
      <S.SymptomsButton
            key={i}
            type='button'
            name={data}
            $active={sympActive === data}
            onClick={() => setSympActive(data)}>
            {data}
         </S.SymptomsButton>
   )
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
            {shownButtonList}
            <S.MoreButton $active={activeMore} onClick={() => setActiveMore(!activeMore)}>
               {more}
            </S.MoreButton>
            <S.Logo/>
            
         </S.ListWrapper>
         <Outlet context={{sympActive}}/>
      </S.Div>
   );
};

export default SelfDiagnosisLayout;