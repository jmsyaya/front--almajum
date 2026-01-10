import React from 'react';
import { Outlet } from 'react-router-dom';

const Basket = () => {
   return (
      <div>
         약 바구니
         <Outlet /> // analysis, recommend
      </div>
   );
};

export default Basket;