import React, { useState } from "react";

import {
  faMagnifyingGlass,
  faHome,
  faBars,
  faCartArrowDown,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
  useOutletContext,
} from "react-router-dom";
import S, { IconBox } from "./style";
import HiddenMenu from "../hiddenMenu/HiddenMenu";

const Layout = () => {
  console.log(useOutletContext());
  const path = useLocation().pathname;
  console.log(path);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div>
      <S.Wrapper>
        {/* router에 등록된 자식 요소를 보여주는 태그 */}
        <S.Header>
          <S.HeaderWrap>
            <S.HeaderLeft>
              <NavLink
                to="/"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                <img src="/assets/img/h_logo.png" alt="헤더 로고" />
              </NavLink>
            </S.HeaderLeft>

            <S.HeaderRight>
              <NavLink to={"/mypage"}>
                <button type="button" aria-label="마이페이지">
                  <FontAwesomeIcon icon={faUser} />
                </button>
              </NavLink>

              <NavLink to={"/mypage/basket"}>
                <button type="button" aria-label="장바구니">
                  <FontAwesomeIcon icon={faCartArrowDown} />
                </button>
              </NavLink>

              <button
                type="button"
                aria-label="메뉴"
                onClick={() => setMenuOpen(true)}
              >
                <FontAwesomeIcon icon={faBars} />
              </button>
            </S.HeaderRight>

            {/* 히든 메뉴 */}
            <HiddenMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
          </S.HeaderWrap>
        </S.Header>

        <S.MainContent>
          <Outlet />
        </S.MainContent>

        <S.FooterWrap>
          <S.FooterInfoWrap className="innertop innerbottom">
            <S.FooterInfo className="container">
              <S.FLogo className="m40">
                <NavLink
                  to="/"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  <img src="/assets/img/f_logo.png" alt="푸터 로고" />
                </NavLink>
              </S.FLogo>

              <S.SnsIcons className="m20">
                <NavLink to="">
                  <img src="/assets/img/kakao.png" alt="카카오" />
                </NavLink>
                <NavLink to="">
                  <img src="/assets/img/instagram.png" alt="인스타그램" />
                </NavLink>
                <NavLink to="">
                  <img src="/assets/img/facebook.png" alt="페이스북" />
                </NavLink>
              </S.SnsIcons>

              <S.FooterSection className="m10">
                <S.TextRow className="m10">
                  <span>고객센터</span>
                  <span>00-000-0000</span>
                </S.TextRow>
                <ul className="m10">
                  <li>평일 10:00 - 18:00(주말, 공휴일 제외)</li>
                  <li>점심 시간 13:00 - 14:00</li>
                  <li>이상사례 신고:0000-0000</li>
                </ul>
                <S.TextRow className="m10">
                  <span>임직원 복지/기업 선물 및 제휴 문의</span>
                </S.TextRow>
              </S.FooterSection>

              <S.FooterSection1>
                <S.TextRow className="m10">
                  <span className="hr">개인정보 취급방침</span>
                  <span className="hr">이용약관</span>
                </S.TextRow>
                <ul>
                  <li>주)알맞음</li>
                  <li>사업자등록번호: 000-00-00000</li>
                  <li>통신판매업 신고번호: 제0000-서울강남-00000</li>
                  <li>개인정보취급담당자: 알맞음</li>
                  <li>서울특별시 땡땡구 땡땡동 000-00층</li>
                </ul>
              </S.FooterSection1>
            </S.FooterInfo>
          </S.FooterInfoWrap>
        </S.FooterWrap>

        <S.FooterWrapBottom>
          <S.Footer className="container">
            <a>
              <button
                type="button"
                aria-label="전체보기"
                onClick={() => setMenuOpen(true)}
              >
                <IconBox>
                  <FontAwesomeIcon icon={faBars} />
                  <span>전체보기</span>
                </IconBox>
              </button>
            </a>

            <NavLink to={"/managepill/basket"}>
              <IconBox>
                <FontAwesomeIcon icon={faCartArrowDown} />
                <span>장바구니</span>
              </IconBox>
            </NavLink>
            <NavLink
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <IconBox>
                <FontAwesomeIcon icon={faHome} />
                <span>홈</span>
              </IconBox>
            </NavLink>
            <NavLink
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <IconBox>
                <FontAwesomeIcon icon={faMagnifyingGlass} />
                <span>검색</span>
              </IconBox>
            </NavLink>
            <NavLink to={"/mypage"}>
              <IconBox>
                <FontAwesomeIcon icon={faUser} />
                <span>마이페이지</span>
              </IconBox>
            </NavLink>
          </S.Footer>
        </S.FooterWrapBottom>
      </S.Wrapper>
    </div>
  );
};

export default Layout;
