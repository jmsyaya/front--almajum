import React from "react";
import S from "./hiddenMenuStyle";

const HiddenMenu = ({ open, onClose }) => {
  return (
    <>
      {/* 배경 오버레이 */}
      <S.Overlay $open={open} onClick={onClose} />

      {/* 오른쪽 슬라이드 메뉴 */}
      <S.Menu $open={open}>
        <S.CloseButton onClick={onClose}>×</S.CloseButton>

        <ul>
          <li>마이페이지</li>
          <li>장바구니</li>
          <li>주문내역</li>
          <li>로그아웃</li>
        </ul>
      </S.Menu>
    </>
  );
};

export default HiddenMenu;
