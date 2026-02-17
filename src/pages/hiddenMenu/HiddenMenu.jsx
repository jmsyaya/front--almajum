import React from "react";
import S from "./style";
import { NavLink } from "react-router-dom";

const HiddenMenu = ({ open, onClose }) => {
  return (
    <>
      {/* 배경 오버레이 */}
      <S.Overlay $open={open} onClick={onClose} />

      {/* 오른쪽 슬라이드 메뉴 */}
      <S.Menu $open={open}>
        <S.CloseButton onClick={onClose}>×</S.CloseButton>
        <ul>
          <li>
            <NavLink to="/mypage" onClick={onClose}>
              마이페이지
            </NavLink>
          </li>
          <li>
            <NavLink to="/managepill/basket" onClick={onClose}>
              장바구니
            </NavLink>
          </li>
          <li>
            <NavLink to="/find" onClick={onClose}>
              검색
            </NavLink>
          </li>
          <li>
            <button className="logout"
              type="button"
              onClick={() => {
                onClose();
                // TODO: 로그아웃 로직
              }}
            >
              로그아웃
            </button>
          </li>
        </ul>
      </S.Menu>
    </>
  );
};

export default HiddenMenu;
