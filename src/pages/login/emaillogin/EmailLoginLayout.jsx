import React from 'react';
import { Outlet } from 'react-router-dom';

const EmailLoginLayout = () => {
   return (
      <div>
         <Outlet/>
      </div>
   );
};

export default EmailLoginLayout;
