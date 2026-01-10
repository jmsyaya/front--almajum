import React from 'react';
import { Outlet } from 'react-router-dom';

const Layout = () => {
   return (
      <div>
            <header>헤더</header>
            <main>
              <Outlet />
            </main>
            <footer>푸터(마이페이지, 장바구니 등)</footer>
          </div>
   );
};

export default Layout;