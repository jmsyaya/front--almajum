import { useSearchParams, useNavigate, useLocation } from "react-router-dom";
import S from "./style";

const IfNoPill = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const keyword = params.get("keyword") || "감기";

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
                navigate(
                  `/search/pill?keyword=${encodeURIComponent(keyword)}`
                )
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

            <button className={currentPath.startsWith("/ifnopill") ? "on" : ""}>
              약이 없다면?
            </button>
          </S.Tab>
        </S.TitleArea>

        <S.SectionTitle>
          <h2>{keyword} 걸렸는데 약이 없을 때 이렇게 해보세요</h2>
        </S.SectionTitle>

        <S.GuideCard>
          <h3>충분한 휴식이 가장 중요</h3>
          <ul>
            <li>몸이 싸우는 중이기 때문에 무리하면 회복이 늦어짐</li>
            <li>가능하면 낮잠, 일찍 취침</li>
          </ul>
        </S.GuideCard>

        <S.GuideCard>
          <h3>따뜻한 수분 자주 섭취</h3>
          <ul>
            <li>물, 미지근한 차, 따뜻한 국물</li>
            <li>목 점막을 촉촉하게 유지 → 인후통 완화</li>
          </ul>
          <S.Warn>⚠ 카페인 · 술은 탈수 유발</S.Warn>
        </S.GuideCard>

        <S.GuideCard>
          <h3>목 · 코 관리</h3>
          <ul>
            <li>따뜻한 물로 가글</li>
            <li>스팀 흡입(샤워 시 따뜻한 김)</li>
          </ul>
        </S.GuideCard>

        <S.GuideCard>
          <h3>체온 유지</h3>
          <ul>
            <li>얇은 옷 여러 겹</li>
            <li>발 · 목 따뜻하게, 체온 유지 = 면역 반응 도움</li>
          </ul>
        </S.GuideCard>

        <S.GuideCard>
          <S.Warn>
            <h3>⚠ 이럴 땐 병원 · 약국 가세요</h3>
          </S.Warn>
          <ul>
            <li>38.5℃ 이상 고열</li>
            <li>심한 몸살·호흡 곤란</li>
            <li>3일 이상 약화</li>
            <li>소아·노약자·기저질환자</li>
          </ul>
        </S.GuideCard>
      </S.Inner>
    </S.Wrap>
  );
};

export default IfNoPill;
