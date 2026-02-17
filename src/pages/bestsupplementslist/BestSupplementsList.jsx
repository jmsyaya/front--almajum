import React, { useEffect, useRef, useState } from "react";

import S from "./style";
import { Link, useNavigate } from "react-router-dom";

const PAGE_SIZE = 8;

/* =========================
   영양제 리스트용 데이터
========================= */
  const ALL_DATA = [
    {
      id: 6,
      image: "/assets/img/best-suplement01.png",
      brand: "스포츠리서치",
      name: "트리플 스트렝스 오메가3",
      count: 3100,
      price: 18900,
      createdAt: 1709500000000,
      liverRisk: 22, // 안전
      benefits: [
        { text: "피로 개선 29%" },
        { text: "콜레스테롤 수치 개선 24%" },
      ],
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


    {
      id: 8,
      image: "/assets/img/best-suplement01.png",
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
      image: "/assets/img/best-suplement02.png",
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
      image: "/assets/img/best-suplement01.png",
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
      image: "/assets/img/best-suplement02.png",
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
      image: "/assets/img/best-suplement01.png",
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
      image: "/assets/img/best-suplement02.png",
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
      image: "/assets/img/best-suplement01.png",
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
      image: "/assets/img/best-suplement02.png",
      brand: "가든오브라이프",
      name: "비오틴",
      count: 1800,
      price: 19900,
      createdAt: 1707000000000,
      liverRisk: 20,
      benefits: [{ text: "모발 건강 도움" }, { text: "손톱 강화" }],
    },
  ];


const BestSupplementsList = () => {
  const navigate = useNavigate();
  const loaderRef = useRef(null);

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

        <S.Title>베스트 영양제</S.Title>
        <S.Desc>자주 이용하는 영양제를 모아봤어요.</S.Desc>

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
              <S.Card
                as={Link}
                to={`/detailsupplement/${item.id}`}
                $added={isAdded}
              >
                <S.BestBadge />

                {/* ⭐ 장바구니 아이콘 */}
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

export default BestSupplementsList;
