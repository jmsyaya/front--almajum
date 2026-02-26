import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartArrowDown,
  faClipboardList,
  faCircleQuestion,
  faRightFromBracket,
  faChevronRight,
  faBell,
  faFileLines,
  faUserShield,
  faLocationDot,
  faShieldHalved,
  faCode,
} from "@fortawesome/free-solid-svg-icons";
import * as S from "./style";
import Withdrawal from "../withdrawal/Withdrawal";

/**
 * 마이페이지(silver1229)
 * - styles/common.js + theme.js 기반
 * - 실제 로그인 연동 전이라, 임시 사용자 정보
 */
const MyPage = () => {
  const navigate = useNavigate();

  // *** 실제 로그인 연동 시 store/context에서 user/email 가져오기
  const user = {
    email: "dasdas@csdas.com",
  };

  const go = (path) => navigate(path);

  const openSoon = (label) => {
    alert(`${label} 기능은 아직 준비 중입니다.`);
  };

  // *** 로그아웃 연결 필요
  const handleLogout = () => {
    alert("로그아웃 처리 필요 !!! ");
    go("/login");
  };

  // 회원탈퇴
 const [isOpen, setIsOpen] = useState(false)

  return (
    <S.Page>
      {/* 인사 영역 */}
      <S.Greeting>
        <S.GreetingLeft>
          <S.Avatar />
          <S.GreetingText>
            <div className="hello">환영합니다,</div>
            <div className="email">{user.email} 님!</div>
          </S.GreetingText>
        </S.GreetingLeft>

        {/* (선택) 프로필 수정 등 추후 버튼 자리 */}
      </S.Greeting>

      {/* 2x2 메뉴 카드 */}
      <S.MenuCard>
        <S.MenuGrid>
          <S.MenuItem type="button" onClick={() => go("/mypage/basket")}>
            <FontAwesomeIcon icon={faCartArrowDown} size="2x" />
            <div className="title">약 바구니</div>
            <div className="desc">성분 조합 검사 / 베스트 타이머</div>
          </S.MenuItem>
{/*
          <S.MenuItem type="button" onClick={() => openSoon("리뷰")}>
            <FontAwesomeIcon icon={faClipboardList} size="2x" />
            <div className="title">리뷰(삭제예정)</div>
            <div className="desc">제품 리뷰 작성</div>
          </S.MenuItem>
*/}
{/* 
   path: "customer-center" 
   element: <CustomerCenter />
*/}
          <S.MenuItem type="button" onClick={() => go("/customer-center")}>
            <FontAwesomeIcon icon={faCircleQuestion} size="2x" />
            <div className="title">고객센터</div>
            <div className="desc">자주 묻는 질문 / 문의</div>
          </S.MenuItem>

{/*
          <S.MenuItem type="button" onClick={() => go("/mypage/withdrawal")}>
            <FontAwesomeIcon icon={faRightFromBracket} size="2x" />
            <div className="title">회원 탈퇴</div>
            <div className="desc">회원 탈퇴</div>
          </S.MenuItem>
*/}
        </S.MenuGrid>
      </S.MenuCard>

      {/* 도움말 */}
{/*      
      <S.SectionTitle>도움말</S.SectionTitle>
*/}
      <S.HelpList>
        <S.HelpItem type="button" onClick={() => openSoon("공지사항")}>
          <div className="left">
            <FontAwesomeIcon icon={faBell} />
            <div className="label">공지사항</div>
          </div>
          <div className="right">
            <FontAwesomeIcon icon={faChevronRight} className="chev" />
          </div>
        </S.HelpItem>

        <S.HelpItem type="button" onClick={() => openSoon("개인정보처리방침")}>
          <div className="left">
            <FontAwesomeIcon icon={faUserShield} />
            <div className="label">개인정보처리방침</div>
          </div>
          <div className="right">
            <FontAwesomeIcon icon={faChevronRight} className="chev" />
          </div>
        </S.HelpItem>

        <S.HelpItem type="button" onClick={() => openSoon("서비스 이용 약관")}>
          <div className="left">
            <FontAwesomeIcon icon={faFileLines} />
            <div className="label">서비스 이용 약관</div>
          </div>
          <div className="right">
            <FontAwesomeIcon icon={faChevronRight} className="chev" />
          </div>
        </S.HelpItem>

        <S.HelpItem
          type="button"
          onClick={() => openSoon("위치기반서비스 이용 약관")}>
          <div className="left">
            <FontAwesomeIcon icon={faLocationDot} />
            <div className="label">위치기반서비스 이용 약관</div>
          </div>
          <div className="right">
            <FontAwesomeIcon icon={faChevronRight} className="chev" />
          </div>
        </S.HelpItem>

        <S.HelpItem type="button" onClick={() => openSoon("청소년 보호 정책")}>
          <div className="left">
            <FontAwesomeIcon icon={faShieldHalved} />
            <div className="label">청소년 보호 정책</div>
          </div>
          <div className="right">
            <FontAwesomeIcon icon={faChevronRight} className="chev" />
          </div>
        </S.HelpItem>

        <S.HelpItem type="button" onClick={() => openSoon("오픈 소스 라이선스")}>
          <div className="left">
            <FontAwesomeIcon icon={faCode} />
            <div className="label">오픈 소스 라이선스</div>
          </div>
          <div className="right">
            <FontAwesomeIcon icon={faChevronRight} className="chev" />
          </div>
        </S.HelpItem>

        <S.HelpItem type="button" onClick={() => setIsOpen(true)}>
          <div className="left">
            <FontAwesomeIcon icon={faRightFromBracket} />
            <div className="label">회원 탈퇴</div>
          </div>
          <div className="right">
            <FontAwesomeIcon icon={faChevronRight} className="chev" />
          </div>
        </S.HelpItem>
      </S.HelpList>

      {/* 하단 액션(선택) */}
      <S.ActionRow>
        <S.ActionButton type="button" onClick={handleLogout}>
          로그아웃
        </S.ActionButton>
        <S.ActionButton type="button" onClick={() => go("/customer-center/faq")}>
          FAQ
        </S.ActionButton>
      </S.ActionRow>
      {isOpen && <Withdrawal isOpen={isOpen} onClose={() => setIsOpen(false)} />}
    </S.Page>
  );
};

export default MyPage;
