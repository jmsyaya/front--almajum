import React, { useEffect, useRef, useState } from "react";

import S from "./style";
import { Link, useNavigate } from "react-router-dom";

const PAGE_SIZE = 8;


/* =========================
   일반의약품 리스트용 데이터
========================= */
  const ALL_DATA = [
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

const BestPillsList01 = () => {

  const loaderRef = useRef(null);
  const navigate = useNavigate();


  const [sort, setSort] = useState("best");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);

  const [addedIds, setAddedIds] = useState([]);

  const addToCart = (id) => {
    setAddedIds((prev) => [...prev, id]);
  };

  const removeFromCart = (id) => {
    setAddedIds((prev) => prev.filter((v) => v !== id));
  };

  

  /* =========================
     정렬
  ========================= */
  const getSortedData = () => {
    const data = ALL_DATA.slice(); 

    switch (sort) {
      case "price":
        return data.sort((a, b) => a.price - b.price);

      case "recent":
        return data.sort((a, b) => b.createdAt - a.createdAt);

      case "best":
      default:
        return data.sort((a, b) => b.count - a.count);
    }
  };


  /* =========================
     페이지 / 정렬 반영
  ========================= */
  useEffect(() => {
    const sorted = getSortedData();

    if (page === 1) {
      setItems(sorted.slice(0, PAGE_SIZE));
    } else {
      setItems(sorted.slice(0, page * PAGE_SIZE));
    }
  }, [page, sort]);

  /* =========================
     무한 스크롤
  ========================= */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 1 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, []);

  /* =========================
     정렬 변경
  ========================= */
  const handleSortChange = (type) => {
    setSort(type);
    setPage(1);
  };

  /* =========================
     렌더
  ========================= */
  return (
    <S.Wrap className="innertop innerbottom">
      <S.Section>
        <S.BackButton onClick={() => navigate(-1)}>
          <img src="/assets/img/arrow-left.png" alt="뒤로가기" />
        </S.BackButton>

        <S.Title>베스트 일반의약품</S.Title>
        <S.Desc>자주 이용하는 일반의약품을 모아봤어요.</S.Desc>

        {/* 정렬 탭 */}
        <S.SortTabs>
          <button
            className={sort === "best" ? "on" : ""}
            onClick={() => handleSortChange("best")}
          >
            베스트
          </button>
          <button
            className={sort === "price" ? "on" : ""}
            onClick={() => handleSortChange("price")}
          >
            가격순
          </button>
          <button
            className={sort === "recent" ? "on" : ""}
            onClick={() => handleSortChange("recent")}
          >
            최신순
          </button>
        </S.SortTabs>

        {/* 리스트 */}
        <S.List>
          {items.map((item) => {
            const isAdded = addedIds.includes(item.id);

            return (
              <S.Card as={Link} to={`/detailpill/${item.id}`} $added={isAdded}>
                <S.BestBadge />

                {/*  장바구니 아이콘 */}
                <S.CartIcon
                  $added={isAdded}
                  onClick={(e) => {
                    e.preventDefault();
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

                <S.ImageWrap>
                  <img src={item.image} alt={item.name} />
                </S.ImageWrap>

                <S.Brand>{item.brand}</S.Brand>
                <S.Name>{item.name}</S.Name>

                <S.Price>{item.price.toLocaleString()}원</S.Price>

                <S.Count>
                  <img src="/assets/img/cart-yellow.png" alt="" />
                  {item.count.toLocaleString()}개
                </S.Count>

                <S.BadgeWrap>
                  {item.benefits.map((b, i) => (
                    <S.Badge key={i} $pink={item.id % 2 === 0}>
                      {b.text}
                    </S.Badge>
                  ))}
                </S.BadgeWrap>
                <S.LiverGauge>
                  <span>간수치</span>

                  <S.GaugeBar>
                    <S.GaugeFill
                      style={{ height: `${item.liverRisk}%` }}
                      $risk={item.liverRisk}
                    />
                  </S.GaugeBar>
                </S.LiverGauge>
              </S.Card>
            );
          })}
        </S.List>

        <div ref={loaderRef} style={{ height: 40 }} />
      </S.Section>
    </S.Wrap>
  );
};

export default BestPillsList01;
