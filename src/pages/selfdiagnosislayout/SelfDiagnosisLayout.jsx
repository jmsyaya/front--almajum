import React from 'react';
import { Outlet } from 'react-router-dom';

const SelfDiagnosisLayout = () => {
   const diagnosisList = ["감기", "두통","동상", "위염", "식중독", "복통"]
   const buttonList = diagnosisList.map((data)=> <button type='button' style={{width:"128px", height:"30px"}}>{data}</button>)

   return (
      <div style={{backgroundColor:"#F8F8F8"}}>
         <div className="search-theme">
            <button type='button'>약</button>
            <button type='button'>영양제</button>
         </div>
         <div className="search" style={{border: "solid 1px black"}}>
            <h4>증상검색</h4>
            <input type="text" placeholder='진단을 희망하는 증상을 입력하세요' />
         </div>
         <h2>자가진단 목록</h2>
         <div className="listWrapper" style={{width:"416", gap:"13px"}}>
            {buttonList}
         </div>
         <Outlet/>
      </div>
   );
};

export default SelfDiagnosisLayout;