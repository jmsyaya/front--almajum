import React from 'react';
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

const Layout = () => {
  console.log(useOutletContext());
  const path = useLocation().pathname;
  console.log(path);
  const navigate = useNavigate();
   return (
     <div>
       <S.Wrapper>
         {/* router에 등록된 자식 요소를 보여주는 태그 */}
         <S.Header className='container'>
             <S.HeaderLeft>
               <img src="/assets/img/h_logo.png" alt="로고" />
             </S.HeaderLeft>

             <S.HeaderRight>
               <button aria-label="마이페이지">
                 <FontAwesomeIcon icon={faUser} />
               </button>
               <button aria-label="장바구니">
                 <FontAwesomeIcon icon={faCartArrowDown} />
               </button>
               <button aria-label="메뉴">
                 <FontAwesomeIcon icon={faBars} />
               </button>
             </S.HeaderRight>
         </S.Header>

         <S.MainContent>
           <Outlet />
         </S.MainContent>

         <S.Footer className='container'>
           <NavLink to={"/hamburger"}>
             <IconBox>
               <FontAwesomeIcon icon={faBars} />
               <span>전체보기</span>
             </IconBox>
           </NavLink>
           <NavLink to={"/cart"}>
             <IconBox>
               <FontAwesomeIcon icon={faCartArrowDown} />
               <span>장바구니</span>
             </IconBox>
           </NavLink>
           <NavLink to={"/"}>
             <IconBox>
               <FontAwesomeIcon icon={faHome} />
               <span>홈</span>
             </IconBox>
           </NavLink>
           <NavLink to={"/find"}>
             <IconBox>
               <FontAwesomeIcon icon={faMagnifyingGlass} />
               <span>검색</span>
             </IconBox>
           </NavLink>
           <NavLink to={"/my-page"}>
             <IconBox>
               <FontAwesomeIcon icon={faUser} />
               <span>마이페이지</span>
             </IconBox>
           </NavLink>
         </S.Footer>
       </S.Wrapper>
     </div>
   );
};

export default Layout;