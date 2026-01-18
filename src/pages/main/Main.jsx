import React from "react";
import { Outlet } from "react-router-dom";
import S from "./style";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

const Main = () => {
  return (
    <>
      <S.MainHero>
        <S.SearchBox>
          <S.IconGroup>
            <span>🤧</span>
            <span>🤕</span>
            <span>🤒</span>
          </S.IconGroup>

          <S.SearchInput>
            <input placeholder="증상을 입력하세요" />
            <button>
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </button>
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

        <S.HelperText>
          원하시는 증상을 선택하거나 검색해보세요
        </S.HelperText>
      </S.MainHero>
    </>
  );
};

export default Main;


