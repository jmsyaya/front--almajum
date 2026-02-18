import {
  useSearchParams,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { useState } from "react";
import S from "./style";


const COLD_RECIPE = {
  pill: [
    { id: 1, name: "타이레놀", effect: "해열 · 진통" },
    { id: 2, name: "판콜", effect: "기침 · 콧물 완화" },
    { id: 3, name: "콜대원", effect: "기침 · 인후통 완화" },
    { id: 4, name: "이지엔", effect: "두통 · 몸살 통증 완화" },
    { id: 5, name: "테라플루", effect: "감기 증상 종합 완화" },
    { id: 6, name: "코푸시럽", effect: "마른기침 완화" },
    { id: 7, name: "알러지텍", effect: "콧물 · 재채기 완화" },
    { id: 8, name: "부루펜", effect: "염증 · 통증 완화" },
  ],
};

const ResultPill = () => {
const [params] = useSearchParams();
const navigate = useNavigate();
const location = useLocation();
const currentPath = location.pathname;

const keyword = params.get("keyword") || "감기";
const [addedIds, setAddedIds] = useState([]);

  const toggleCart = (id) => {
    setAddedIds((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  const handleSendRecipe = async () => {
    if (addedIds.length === 0) {
      alert("담을 약을 선택해주세요!");
      return;
    }

    const selectedData = COLD_RECIPE.pill.filter((item) =>
      addedIds.includes(item.id)
    );

    try {
      const response = await fetch("https://api.your-domain.com/v1/recipes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          keyword: keyword,
          pills: selectedData,
        }),
      });

      if (response.ok) {
        alert("레시피 전송 성공!");
        navigate("/mypage/basket");
      } else {
        alert("전송에 실패했습니다.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("서버 연결 오류가 발생했습니다.");
    }
  };

  return (
    <S.Wrap className="innertop innerbottom">
      <S.WrapInner className="container">
        <S.Header>
          <h1>처방 레시피</h1>
          <p>증상을 분석해 도움이 될 처방 레시피를 준비했어요.</p>

          <S.Tab className="m40">
            <button
              className={currentPath.startsWith("/resultpill") ? "on" : ""}
              onClick={() =>
                navigate(`/search/pill?keyword=${encodeURIComponent(keyword)}`)
              }
            >
              약
            </button>

            <button
              className={
                currentPath.startsWith("/resultsupplement") ? "on" : ""
              }
              onClick={() =>
                navigate(
                  `/resultsupplement?keyword=${encodeURIComponent(keyword)}`,
                )
              }
            >
              영양제
            </button>

            <button
              className={currentPath.startsWith("/ifnopill") ? "on" : ""}
              onClick={() =>
                navigate(`/ifnopill?keyword=${encodeURIComponent(keyword)}`)
              }
            >
              약이 없다면?
            </button>
          </S.Tab>
        </S.Header>

        <S.Desc className="m20">
          <h2>{keyword}</h2>
          <p>
            감기 기운이 있을 때는 정말 신경 쓰이죠. 하루 종일 몸이 무겁고 목이
            불편해 컨디션도 쉽게 떨어집니다. 감기는 단순한 증상이 아니라
            면역력이 약해졌다는 신호일 수 있습니다. 비타민 C는 면역 관리에
            도움을 주고, 지용성 비타민 A·D3·E는 몸의 방어력을 유지하는 데 중요한
            역할을 합니다. 여기에 체내 균형을 돕는 성분의 조합은 감기 시즌에도
            일상을 건강하게 지켜주는 데 도움이 될 거예요.
          </p>
        </S.Desc>

        <S.CardGrid className="m40">
          {COLD_RECIPE.pill.map((item) => {
            const isAdded = addedIds.includes(item.id);

            return (
              <S.CardWrap key={item.id}>
                <S.CartIcon
                  $added={isAdded}
                  onClick={() => toggleCart(item.id)}
                />

                <Link to={`/search/pill/${item.id}`}>
                  <S.Card className="m5">
                    <img src="/assets/img/sample-pill.png" alt={item.name} />
                  </S.Card>
                </Link>

                <strong>{item.name}</strong>
                <span>{item.effect}</span>
              </S.CardWrap>
            );
          })}
        </S.CardGrid>

        <S.BottomButton onClick={handleSendRecipe}>
          <img
            src="/assets/img/recipe-cart.png"
            alt="레시피 담기 장바구니 아이콘"
          />
          레시피 담기 ({addedIds.length})
        </S.BottomButton>
      </S.WrapInner>
    </S.Wrap>
  );
};

export default ResultPill;
