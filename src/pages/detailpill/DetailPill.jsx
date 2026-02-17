import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";
import S from "./style";


/* =========================
   약 상세 MOCK 데이터
========================= */
const PILL_DETAIL_DATA = {
  1: {
    description:
      "일상적인 피로 회복과 통증 완화에 도움을 주는 일반의약품입니다.",

    ingredients: [
      "아세트아미노펜",
      "클로르페니라민말레산염",
      "덱스트로메토르판브롬화수소산염",
      "구아이페네신",
    ],

    effects: [
      "발열, 두통, 몸살 통증 완화",
      "콧물·재채기 완화 (항히스타민제)",
      "기침 억제",
      "가래를 묽게 해 배출 도움",
    ],

    dosage: {
      adult: "성인 및 만 15세 이상 → 1회 20mL, 1일 3회 (식후 복용 권장)",
      warning: "정해진 용량 초과 복용 금지",
    },

    precautions: [
      "아세트아미노펜 성분 포함 → 다른 해열진통제와 중복 복용 금지",
      "음주 전·후 복용 피하기",
      "졸림 유발 가능 → 운전·기계 조작 주의",
      "3~5일 복용해도 증상 호전 없으면 병원 진료 권장",
    ],

    liverWarning: "1일 3알 이상 복용 시",
    kidneyWarning: "1일 3알 이상 복용 시",
  },
};

const DetailPill = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const pillId = Number(id) || 1;
  const pillDetail = PILL_DETAIL_DATA[pillId] ?? PILL_DETAIL_DATA[1];

  const mapRenderedRef = useRef(false); // ✅ 반드시 여기

  const [addedIds, setAddedIds] = useState([]);
  const isAdded = addedIds.includes(pillId);

  /* =========================
     카카오맵 (roughmap)
  ========================= */
  useEffect(() => {
    if (mapRenderedRef.current) return;

    const renderMap = () => {
      if (
        window.daum &&
        window.daum.roughmap &&
        typeof window.daum.roughmap.Lander === "function"
      ) {
        new window.daum.roughmap.Lander({
          timestamp: "1769942569645",
          key: "hzkyvgcgb3v",
          mapWidth: "100%",
          mapHeight: "220",
        }).render();

        mapRenderedRef.current = true;
      }
    };

    if (window.daum && window.daum.roughmap) {
      renderMap();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://ssl.daumcdn.net/dmaps/map_js_init/roughmapLoader.js";
    script.async = true;
    script.onload = renderMap;

    document.body.appendChild(script);
  }, []);

  const addToCart = () => {
    setAddedIds((prev) => [...prev, pillId]);
    alert("🛒 장바구니에 추가되었습니다!");
  };

  const removeFromCart = () => {
    setAddedIds((prev) => prev.filter((v) => v !== pillId));
    alert("🗑 장바구니에서 삭제되었습니다");
  };

  return (
    <S.Wrap className="innertop innerbottom">
      <S.WrapInner className="container">
        <S.BgCirclePurple />
        <S.BgCircleMint />
        <S.BackButton onClick={() => navigate(-1)}>
          <img src="/assets/img/arrow-left.png" alt="뒤로가기" />
        </S.BackButton>

        <S.Card>
          <S.CartIcon
            $added={isAdded}
            onClick={(e) => {
              e.stopPropagation();
              isAdded ? removeFromCart() : addToCart();
            }}
          />

          <S.ImageWrap>
            <img src="/assets/img/sample-pill.png" alt="약 이미지" />
          </S.ImageWrap>

          <S.Brand>브랜드 이름</S.Brand>
          <S.Name>약이름 A</S.Name>

          <S.Liver>
            <span>간수치 안전도</span>
            <S.Gauge>
              <S.GaugeFill style={{ width: "32%" }} />
            </S.Gauge>
            <S.GaugeText className="m5">안전</S.GaugeText>
          </S.Liver>

          <S.description>해열 · 진통제</S.description>
        </S.Card>

        {/* 약 설명 */}
        <S.InfoSection>
          <h3>약 설명</h3>
          <p>{pillDetail.description}</p>

          <h4>성분</h4>
          <ul className="m10">
            {pillDetail.ingredients.map((v, i) => (
              <li key={i}>• {v}</li>
            ))}
          </ul>

          <h4>효능 · 효과</h4>
          <ul className="m10">
            {pillDetail.effects.map((v, i) => (
              <li key={i}>• {v}</li>
            ))}
          </ul>

          <h4>복용 방법</h4>
          <ul className="m10">
            <li>• {pillDetail.dosage.adult}</li>
            <li className="warning">⚠️ {pillDetail.dosage.warning}</li>
          </ul>

          <h4>주의사항</h4>
          <ul className="m10">
            {pillDetail.precautions.map((v, i) => (
              <li key={i}>• {v}</li>
            ))}
          </ul>

          <h4>간 · 신장 주의</h4>
          <ul>
            <li>⚠️ 간수치 : {pillDetail.liverWarning}</li>
            <li>⚠️ 신장수치 : {pillDetail.kidneyWarning}</li>
          </ul>
        </S.InfoSection>

        {/* 지도 */}
        <S.MapSection>
          <S.MapGrid>
            <S.MapLeft>
              <p className="guide">
                왼쪽에 가까운 약국을 <br />
                찾아보세요
              </p>

              <S.Arrow>
                <svg width="20" height="20" viewBox="0 0 64 64">
                  <path
                    d="M10 32H50"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M38 18L52 32L38 46"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </S.Arrow>
            </S.MapLeft>

            <S.MapBox>
              <iframe
                title="카카오맵 약국 예시"
                src="https://map.kakao.com/link/map/약국,37.5666805,126.9784147"
                width="100%"
                height="220"
                style={{ border: 0 }}
                loading="lazy"
              />
            </S.MapBox>
          </S.MapGrid>
        </S.MapSection>
      </S.WrapInner>
    </S.Wrap>
  );
};

export default DetailPill;
