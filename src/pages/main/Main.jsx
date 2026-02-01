import { useState } from "react";


import { Outlet } from "react-router-dom";
import S from "./style";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { Link, NavLink } from "react-router-dom";

const Main = () => {
  const [keyword, setKeyword] = useState("");
  return (
    <>
      {/* 항상 보이는 메인 히어로 */}
      <S.MainHero>
        <S.SearchBox className="container">
          <S.IconGroup>
            <span>
              <img src="/assets/img/search-icon01.png" alt="아이콘" />
            </span>
            <span>
              <img src="/assets/img/search-icon02.png" alt="아이콘" />
            </span>
            <span>
              <img src="/assets/img/search-icon03.png" alt="아이콘" />
            </span>
          </S.IconGroup>

          <S.SearchInput>
            <input
              placeholder="증상을 입력하세요"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />

            <NavLink to={keyword ? `/search/pill?keyword=${keyword}` : "#"}>
              <button>
                <FontAwesomeIcon icon={faMagnifyingGlass} />
              </button>
            </NavLink>
          </S.SearchInput>
        </S.SearchBox>

        <S.ExampleList>
          <div>
            <span>감기</span>
            <span>배탈</span>
            <span>어지러움</span>
            <span>다리저림</span>
          </div>
          <div>
            <span>목 아픔</span>
            <span>빈혈</span>
            <span>간지러움</span>
            <span>두드러기</span>
          </div>
        </S.ExampleList>

        <div className="main-text">
          내 몸을 소중하게, <br></br>셀프 처방
        </div>
        <S.SelfTest>
          <div className="inner">
            <i>증상을 잘 모르겠다면 종합자가진단을 해보세요</i>
            <NavLink to={"/selfdiagnosis"}>
              <span>자가진단 해보기</span>
            </NavLink>
          </div>
        </S.SelfTest>
      </S.MainHero>

      <Outlet />
    </>
  );
};

export default Main;
