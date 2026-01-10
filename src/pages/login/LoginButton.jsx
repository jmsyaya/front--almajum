import React from 'react';
import S from './style';

const LoginButton = ({size, shape, variant, border, font, color, children}) => {
   return (
      <S.Button size={size} shape={shape} variant={variant} border={border} font={font} color={color}>
         {children}
      </S.Button>
   );
};

export default LoginButton;