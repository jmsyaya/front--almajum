import React from 'react';
import { Outlet } from 'react-router-dom';

const Main = () => {
   return (
      <div>
         메인페이지: 검색
         <Outlet /> // 베스트리스트, 검색결과 - 약, 영양제, 약이없다면,
         푸터 바로 위에 로고와 sns등 서비스 정보 - 피그마 참고
      </div>
   );
};

export default Main;