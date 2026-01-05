import React from 'react';

const MainPageLayout = () => {
   return (
       <div>
         <header>헤더</header>
         <main>
           <Outlet />
         </main>
         <footer>푸터</footer>
       </div>
     );
};

export default MainPageLayout;