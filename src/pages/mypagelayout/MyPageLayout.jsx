import React from 'react';
import { Outlet } from 'react-router-dom';

const MyPageLayout = () => {
   return (
      <div>
         마이페이지 레이아웃
         <Outlet/>
      </div>
   );
};

export default MyPageLayout;