import React from 'react';
import { Outlet } from 'react-router-dom';

const MyPageLayout = () => {
   return (
      <div>
         <Outlet/>
      </div>
   );
};

export default MyPageLayout;