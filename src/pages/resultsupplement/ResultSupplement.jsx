import { useSearchParams, useNavigate, useLocation } from "react-router-dom";
import S from "./style";

const SUPPLEMENT_RECIPE = [
  {
    id: 1,
    name: "비타민 C",
    effect: "면역세포 활성화",
    image: "/assets/img/vitamin-c.png",
  },
  {
    id: 2,
    name: "아연",
    effect: "바이러스 증식 억제",
    image: "/assets/img/zinc.png",
  },
  {
    id: 3,
    name: "비타민 D",
    effect: "감기 재발 방지",
    image: "/assets/img/vitamin-d.png",
  },
];

const ResultSupplement = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const keyword = params.get("keyword") || "감기";

  const handleSendRecipe = () => {
    navigate("/mypage/basket", {
      state: {
        keyword,
        supplements: SUPPLEMENT_RECIPE,
      },
    });
  };

  return (
    <S.Wrap>
      <S.Inner className="innertop innerbottom">
        <S.TitleArea>
          <h1>처방전 레시피</h1>
          <p>증상을 분석해 도움이 되는 처방 레시피를 준비했어요.</p>

          <S.Tab className="m40">
            <button
              type="button"
              className={currentPath.startsWith("/search/pill") ? "on" : ""}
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
        </S.TitleArea>

        <S.SectionTitle>
          <h2>{keyword}</h2>
        </S.SectionTitle>

        {SUPPLEMENT_RECIPE.map((item) => (
          <S.Card className="m40" key={item.id}>
            <S.CardTop className="m20">
              <S.Thumb>
                <img src={item.image} alt={item.name} />
              </S.Thumb>

              <S.Desc>
                <strong>{item.name}</strong>
                <span>{item.effect}</span>
                <p>
                  감기 기운이 느껴질 때 {item.name}는 면역 관리에 도움을 주는
                  대표적인 영양소입니다.
                </p>
              </S.Desc>
            </S.CardTop>

            <S.InfoGrid>
              <div>
                <h4>{item.name}</h4>
                <ul>
                  <li>{item.effect}</li>
                  <li>면역 기능 유지</li>
                  <li>일상 컨디션 회복</li>
                </ul>
              </div>

              <div>
                <h4>추천 대상</h4>
                <ul>
                  <li>감기 증상</li>
                  <li>면역 저하</li>
                </ul>
              </div>
            </S.InfoGrid>

            <S.Caution>
              <p>✔ 섭취 팁</p>
              <span>제품 권장 섭취량을 참고하세요</span>
              <em>⚠ 과다 복용 주의</em>
            </S.Caution>
          </S.Card>
        ))}

        <S.BottomButton onClick={handleSendRecipe}>
          <img
            src="/assets/img/recipe-cart.png"
            alt="레시피 담기 장바구니 아이콘"
          />
          레시피 담기
        </S.BottomButton>
      </S.Inner>
    </S.Wrap>
  );
};

export default ResultSupplement;
