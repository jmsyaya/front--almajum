import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import S from "./style";

/* =========================
   영양제 리스트 MOCK (임시 DB)
========================= */
const ALL_DATA = [
  {
    id: 6,
    image: "/assets/img/best-suplement01.png",
    brand: "스포츠리서치",
    name: "트리플 스트렝스 오메가3",
    liverRisk: 22,
  },
  {
    id: 7,
    image: "/assets/img/best-suplement02.png",
    brand: "쏜리서치",
    name: "SAT",
    liverRisk: 63,
  },
];

/* =========================
   영양제 상세 MOCK 데이터
========================= */
const SUPPLEMENT_DETAIL_DATA = {
  6: {
    description: "면역력 증진과 피로 회복에 도움을 주는 건강기능식품입니다.",
    ingredients: ["비타민 C", "아연", "비타민 D", "셀레늄"],
    effects: ["면역 기능 강화", "피로 개선", "항산화 작용"],
    dosage: {
      adult: "1일 1회, 1회 1정 (식후 섭취 권장)",
      warning: "권장 섭취량 초과 섭취 금지",
    },
    precautions: [
      "임산부·수유부는 섭취 전 전문가 상담",
      "특정 성분 알레르기 시 섭취 주의",
      "의약품과 병용 시 전문가 상담 권장",
    ],
  },
};

const DetailSupplement = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const supplementId = Number(id);

  // ✅ 리스트 데이터에서 기본 정보
  const supplementBase =
    ALL_DATA.find((item) => item.id === supplementId) ?? ALL_DATA[0];

  // ✅ 상세 데이터
  const supplementDetail =
    SUPPLEMENT_DETAIL_DATA[supplementId] ??
    SUPPLEMENT_DETAIL_DATA[supplementBase.id];

  const [addedIds, setAddedIds] = useState([]);
  const isAdded = addedIds.includes(supplementId);

  const addToCart = () => {
    setAddedIds((prev) => [...prev, supplementId]);
    alert("🛒 장바구니에 추가되었습니다!");
  };

  const removeFromCart = () => {
    setAddedIds((prev) => prev.filter((v) => v !== supplementId));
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

        {/* 카드 */}
        <S.Card>
          <S.CartIcon
            $added={isAdded}
            onClick={(e) => {
              e.stopPropagation();
              isAdded ? removeFromCart() : addToCart();
            }}
          />

          <S.ImageWrap>
            <img src={supplementBase.image} alt={supplementBase.name} />
          </S.ImageWrap>

          <S.Brand>{supplementBase.brand}</S.Brand>
          <S.Name>{supplementBase.name}</S.Name>

          {/* 간수치 */}
          <S.Liver>
            <span>간수치 안전도</span>
            <S.Gauge>
              <S.GaugeFill
                style={{ width: `${supplementBase.liverRisk}%` }}
                $risk={supplementBase.liverRisk}
              />
            </S.Gauge>
            <S.GaugeText className="m5">
              {supplementBase.liverRisk < 30
                ? "안전"
                : supplementBase.liverRisk < 60
                ? "주의"
                : "위험"}
            </S.GaugeText>
          </S.Liver>

          <S.description>건강기능식품</S.description>
        </S.Card>

        {/* 설명 */}
        <S.InfoSection>
          <h3>영양제 설명</h3>
          <p>{supplementDetail.description}</p>

          <h4>주요 성분</h4>
          <ul className="m10">
            {supplementDetail.ingredients.map((v, i) => (
              <li key={i}>• {v}</li>
            ))}
          </ul>

          <h4>기능 · 효과</h4>
          <ul className="m10">
            {supplementDetail.effects.map((v, i) => (
              <li key={i}>• {v}</li>
            ))}
          </ul>

          <h4>섭취 방법</h4>
          <ul className="m10">
            <li>• {supplementDetail.dosage.adult}</li>
            <li className="warning">⚠️ {supplementDetail.dosage.warning}</li>
          </ul>

          <h4>주의사항</h4>
          <ul className="m10">
            {supplementDetail.precautions.map((v, i) => (
              <li key={i}>• {v}</li>
            ))}
          </ul>
        </S.InfoSection>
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

export default DetailSupplement;
