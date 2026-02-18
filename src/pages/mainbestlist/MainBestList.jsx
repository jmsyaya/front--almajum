import React, { useState } from "react";
import S from "./style";
import { Swiper, SwiperSlide } from "swiper/react";
import { Grid } from "swiper/modules";
import "swiper/css";
import "swiper/css/grid";
import { Link } from "react-router-dom";

/* =========================
   데이터는 파일 최상단
========================= */
export const bestMedicine = [
  {
    id: 1,
    image: "/assets/img/sample-pill.png",
    brand: "브랜드 이름",
    name: "약이름 A",
    count: 3200,
    price: 24900,
    createdAt: 1709500000000,
    liverRisk: 12, // 안전
    benefits: [{ text: "피로 개선 29%" }, { text: "활력 회복 도움" }],
  },
  {
    id: 2,
    image: "/assets/img/sample-pill.png",
    brand: "브랜드 이름",
    name: "약이름 B",
    count: 2800,
    price: 14900,
    createdAt: 1709200000000,
    liverRisk: 35, // 주의
    benefits: [{ text: "두통 완화 22%" }, { text: "긴장성 통증 완화" }],
  },
  {
    id: 3,
    image: "/assets/img/sample-pill.png",
    brand: "브랜드 이름",
    name: "약이름 C",
    count: 4100,
    price: 34900,
    createdAt: 1709000000000,
    liverRisk: 78, // 위험
    benefits: [{ text: "염증 감소 18%" }, { text: "강력 항염 작용" }],
  },
  {
    id: 4,
    image: "/assets/img/sample-pill.png",
    brand: "브랜드 이름",
    name: "약이름 D",
    count: 1900,
    price: 9900,
    createdAt: 1708700000000,
    liverRisk: 20,
    benefits: [{ text: "해열 효과 40%" }, { text: "발열 증상 완화" }],
  },
  {
    id: 5,
    image: "/assets/img/sample-pill.png",
    brand: "브랜드 이름",
    name: "약이름 E",
    count: 2600,
    price: 17900,
    createdAt: 1708400000000,
    liverRisk: 55,
    benefits: [{ text: "근육통 완화 26%" }, { text: "운동 후 통증 감소" }],
  },
  {
    id: 6,
    image: "/assets/img/sample-pill.png",
    brand: "브랜드 이름",
    name: "약이름 F",
    count: 1500,
    price: 12900,
    createdAt: 1708100000000,
    liverRisk: 8, // 매우 안전
    benefits: [{ text: "소화 개선 33%" }, { text: "복부 불편감 완화" }],
  },
  {
    id: 7,
    image: "/assets/img/sample-pill.png",
    brand: "브랜드 이름",
    name: "약이름 G",
    count: 3700,
    price: 28900,
    createdAt: 1707800000000,
    liverRisk: 66,
    benefits: [{ text: "관절 통증 완화 19%" }, { text: "관절 유연성 도움" }],
  },
  {
    id: 8,
    image: "/assets/img/sample-pill.png",
    brand: "브랜드 이름",
    name: "약이름 H",
    count: 900,
    price: 8900,
    createdAt: 1707500000000,
    liverRisk: 42,
    benefits: [{ text: "감기 증상 완화 31%" }, { text: "콧물·코막힘 완화" }],
  },
  {
    id: 9,
    image: "/assets/img/sample-pill.png",
    brand: "브랜드 이름",
    name: "약이름 I",
    count: 2300,
    price: 21900,
    createdAt: 1707200000000,
    liverRisk: 90, // 고위험
    benefits: [{ text: "강력 진통 45%" }, { text: "급성 통증 완화" }],
  },
  {
    id: 10,
    image: "/assets/img/sample-pill.png",
    brand: "브랜드 이름",
    name: "약이름 J",
    count: 1800,
    price: 15900,
    createdAt: 1706900000000,
    liverRisk: 28,
    benefits: [{ text: "피로 회복 24%" }, { text: "집중력 개선 도움" }],
  },
];


export const bestSupplement = [
  {
    id: 6,
    image: "/assets/img/best-suplement01.png",
    brand: "스포츠리서치",
    name: "트리플 스트렝스 오메가3",
    count: 3100,
    price: 18900,
    createdAt: 1709500000000,
    liverRisk: 22, // 안전
    benefits: [{ text: "피로 개선 29%" }, { text: "콜레스테롤 수치 개선 24%" }],
  },
  {
    id: 7,
    image: "/assets/img/best-suplement02.png",
    brand: "쏜리서치",
    name: "SAT",
    count: 1400,
    price: 24900,
    createdAt: 1706000000000,
    liverRisk: 63, // 위험
    benefits: [{ text: "피로 개선 29%" }, { text: "숙취 감소 38%" }],
  },

  /* 추가 8개 */

  {
    id: 8,
    image: "/assets/img/best-suplement03.png",
    brand: "라이프익스텐션",
    name: "마그네슘 캡슐",
    count: 2700,
    price: 15900,
    createdAt: 1708800000000,
    liverRisk: 18,
    benefits: [{ text: "근육 이완 도움" }, { text: "수면 질 개선" }],
  },
  {
    id: 9,
    image: "/assets/img/best-suplement04.png",
    brand: "자로우 포뮬러스",
    name: "프로바이오틱스",
    count: 3500,
    price: 21900,
    createdAt: 1708600000000,
    liverRisk: 12,
    benefits: [{ text: "장 건강 개선" }, { text: "배변 활동 원활" }],
  },
  {
    id: 10,
    image: "/assets/img/best-suplement05.png",
    brand: "닥터스베스트",
    name: "고함량 비타민C",
    count: 4200,
    price: 9900,
    createdAt: 1708400000000,
    liverRisk: 25,
    benefits: [{ text: "면역력 강화" }, { text: "항산화 작용" }],
  },
  {
    id: 11,
    image: "/assets/img/best-suplement06.png",
    brand: "솔가",
    name: "비타민D3",
    count: 3800,
    price: 12900,
    createdAt: 1708200000000,
    liverRisk: 30,
    benefits: [{ text: "뼈 건강 유지" }, { text: "칼슘 흡수 도움" }],
  },
  {
    id: 12,
    image: "/assets/img/best-suplement07.png",
    brand: "네이처메이드",
    name: "아연",
    count: 2100,
    price: 8900,
    createdAt: 1707900000000,
    liverRisk: 40,
    benefits: [{ text: "면역 기능 유지" }, { text: "피부 건강 도움" }],
  },
  {
    id: 13,
    image: "/assets/img/best-suplement08.png",
    brand: "NOW",
    name: "밀크씨슬",
    count: 1600,
    price: 17900,
    createdAt: 1707600000000,
    liverRisk: 15,
    benefits: [{ text: "간 건강 지원" }, { text: "해독 기능 도움" }],
  },
  {
    id: 14,
    image: "/assets/img/best-suplement09.png",
    brand: "센트룸",
    name: "종합비타민",
    count: 5000,
    price: 23900,
    createdAt: 1707300000000,
    liverRisk: 48,
    benefits: [{ text: "영양 균형 보충" }, { text: "피로 개선 도움" }],
  },
  {
    id: 15,
    image: "/assets/img/best-suplement10.png",
    brand: "가든오브라이프",
    name: "비오틴",
    count: 1800,
    price: 19900,
    createdAt: 1707000000000,
    liverRisk: 20,
    benefits: [{ text: "모발 건강 도움" }, { text: "손톱 강화" }],
  },
];


/* =========================
   컴포넌트
========================= */
const MainBestList = () => {

  const [addedIds, setAddedIds] = useState([]);

  const addToCart = (id) => {
    setAddedIds((prev) => [...prev, id]);
  };

  const removeFromCart = (id) => {
    setAddedIds((prev) => prev.filter((v) => v !== id));
  };

  const renderSlider = (list, type) => (
  <Swiper
    modules={[Grid]}
    spaceBetween={16}
    slidesPerView={2}   // 가로 2개
    grid={{
      rows: 2,          // 세로 2줄
      fill: "row",      // row 기준 채우기
    }}
  >
    {list.map((item) => {
      const linkTo =
        type === "medicine"
          ? `/bestpillslist/${item.id}`
          : `/bestsupplementslist/${item.id}`;

      const isAdded = addedIds.includes(item.id);

      return (
        <SwiperSlide key={item.id}>
          <S.Card $added={isAdded}>
            <S.BestBadge />

            <S.CartIcon
              $added={isAdded}
              onClick={(e) => {
                e.stopPropagation();

                if (isAdded) {
                  removeFromCart(item.id);
                  alert("🗑 장바구니에서 삭제되었습니다");
                } else {
                  addToCart(item.id);
                  alert("🛒 장바구니에 추가되었습니다!");
                }
              }}
            />

            <S.ImageWrap as={Link} to={linkTo}>
              <img src={item.image} alt={item.name} />
            </S.ImageWrap>

            <S.Brand>{item.brand}</S.Brand>

            <S.Name as={Link} to={linkTo}>
              {item.name}
            </S.Name>

            <S.Count>
              <img src="/assets/img/cart-yellow.png" alt="" />
              {item.count.toLocaleString()}개
            </S.Count>

            <S.BadgeWrap>
              {item.benefits.map((b, idx) => (
                <S.Badge key={idx} $pink={item.id % 2 === 0}>
                  {b.text}
                </S.Badge>
              ))}
            </S.BadgeWrap>
          </S.Card>
        </SwiperSlide>
      );
    })}
  </Swiper>
);


  return (
    <S.Wrap className="innertop innerbottom">
      <S.Section className="innerbottom">
        <S.Title>베스트 일반의약품</S.Title>
        <S.Desc className="m30">자주 이용하는 일반의약품을 모아봤어요.</S.Desc>
        {renderSlider(bestMedicine, "medicine")}
      </S.Section>

      <S.Section>
        <S.Title>베스트 영양제</S.Title>
        <S.Desc className="m30">
          증상에 도움이 되는 베스트 영양제를 모아봤어요.
        </S.Desc>
        {renderSlider(bestSupplement, "supplement")}
      </S.Section>
    </S.Wrap>
  );
};

export default MainBestList;
