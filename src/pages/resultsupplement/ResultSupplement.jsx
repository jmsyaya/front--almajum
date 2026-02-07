import { useState } from "react";
import {
  useSearchParams,
  useNavigate,
  useLocation,
} from "react-router-dom";
import S from "./style";

const ResultSupplement = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const keyword = params.get("keyword") || "감기";
  const [addedIds, setAddedIds] = useState([]);
  
  return (
    <S.Wrap>
      <S.Inner className="innertop innerbottom">
        {/* 타이틀 */}
        <S.TitleArea>
          <h1>처방전 레시피</h1>
          <p>증상을 분석해 도움이 되는 처방 레시피를 준비했어요.</p>

          <S.Tab className="m60">
            <button className={currentPath === "/resultpill" ? "on" : ""}>
              약
            </button>

            <button
              className={currentPath === "/resultsupplement" ? "on" : ""}
              onClick={() =>
                navigate(
                  `/resultsupplement?keyword=${encodeURIComponent(keyword)}`
                )
              }
            >
              영양제
            </button>

            <button
              className={currentPath === "/ifnopill" ? "on" : ""}
              onClick={() =>
                navigate(`/ifnopill?keyword=${encodeURIComponent(keyword)}`)
              }
            >
              약이 없다면?
            </button>
          </S.Tab>
        </S.TitleArea>
        {/* 증상 */}
        <S.SectionTitle>
          <h2>{keyword}</h2>
        </S.SectionTitle>
        {/* 카드 */}
        <S.Card>
          <S.CardTop className="m20">
            <S.Thumb>
              <img src="/assets/img/vitamin-c.png" alt="비타민C" />
            </S.Thumb>

            <S.Desc>
              <strong>비타민 C</strong>
              <span>면역세포 활성화</span>
              <p>
                감기 기운이 느껴질 때 비타민 C는 면역 관리에 도움을 주는
                대표적인 영양소입니다.
              </p>
            </S.Desc>
          </S.CardTop>

          <S.InfoGrid>
            <div>
              <h4>비타민 C</h4>
              <ul>
                <li>면역세포 활성화</li>
                <li>감기 기간 단축에 도움</li>
                <li>항산화 작용</li>
              </ul>
            </div>

            <div>
              <h4>추천 대상</h4>
              <ul>
                <li>감기 초반</li>
                <li>피로·면역 저하</li>
              </ul>
            </div>
          </S.InfoGrid>

          <S.Caution>
            <p>✔ 섭취 팁</p>
            <span>하루 500~1000mg</span>
            <em>⚠ 고용량은 속쓰림 주의</em>
          </S.Caution>
        </S.Card>
        <S.Card>
          <S.CardTop className="m20">
            <S.Thumb>
              <img src="/assets/img/zinc.png" alt="아연" />
            </S.Thumb>

            <S.Desc>
              <strong>아연</strong>
              <span>바이러스 증식 억제</span>
              <p>
                감기 기운이 느껴질 때 아연은 면역 관리에 도움을 주는 대표적인
                영양소입니다.
              </p>
            </S.Desc>
          </S.CardTop>

          <S.InfoGrid>
            <div>
              <h4>아연</h4>
              <ul>
                <li>바이러스 증식 억제</li>
                <li>인후통, 콧물 완화</li>
                <li>면역 반응 조절</li>
              </ul>
            </div>

            <div>
              <h4>추천 대상</h4>
              <ul>
                <li>목 아픈 감기</li>
                <li>잔감기 반복</li>
              </ul>
            </div>
          </S.InfoGrid>

          <S.Caution>
            <p>✔ 주의</p>
            <span>⚠ 공복 섭취 시 메스꺼움 가능</span>
            <em>1일 40mg 초과 ❌</em>
          </S.Caution>
        </S.Card>
        <S.Card>
          <S.CardTop className="m20">
            <S.Thumb>
              <img src="/assets/img/vitamin-d.png" alt="비타민D" />
            </S.Thumb>

            <S.Desc>
              <strong>비타민 D</strong>
              <span>감기 재발 방지</span>
              <p>
                감기 기운이 느껴질 때 비타민D는 면역 관리에 도움을 주는 대표적인
                영양소입니다.
              </p>
            </S.Desc>
          </S.CardTop>

          <S.InfoGrid>
            <div>
              <h4>아연</h4>
              <ul>
                <li>바이러스 증식 억제</li>
                <li>인후통, 콧물 완화</li>
                <li>면역 반응 조절</li>
              </ul>
            </div>

            <div>
              <h4>추천 대상</h4>
              <ul>
                <li>목 아픈 감기</li>
                <li>잔감기 반복</li>
              </ul>
            </div>
          </S.InfoGrid>

          <S.Caution>
            <p>✔ 주의</p>
            <span>⚠ 공복 섭취 시 메스꺼움 가능</span>
            <em>1일 40mg 초과 ❌</em>
          </S.Caution>
        </S.Card>
      </S.Inner>
    </S.Wrap>
  );
};

export default ResultSupplement;
