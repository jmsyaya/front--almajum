import React, { useState } from "react";
import S from "./style";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, NavLink } from "react-router-dom";

const MainBestList = () => {
  const [addedIds, setAddedIds] = useState([]);

  const addToCart = (id) => {
    setAddedIds((prev) => [...prev, id]);
  };
const removeFromCart = (id) => {
  setAddedIds((prev) => prev.filter((v) => v !== id));
};

  const bestMedicine = [
    {
      id: 1,
      image: "/assets/img/sample-pill.png",
      brand: "브랜드 이름",
      name: "약이름",
      count: 2339,
      benefits: [
        { text: "피로 개선 29%" },
        { text: "콜레스테롤 수치 개선 24%" },
      ],
    },
    {
      id: 2,
      image: "/assets/img/sample-pill.png",
      brand: "브랜드 이름",
      name: "약이름",
      count: 2339,
      benefits: [
        { text: "피로 개선 29%" },
        { text: "콜레스테롤 수치 개선 24%" },
      ],
    },
    {
      id: 3,
      image: "/assets/img/sample-pill.png",
      brand: "브랜드 이름",
      name: "약이름",
      count: 2339,
      benefits: [
        { text: "피로 개선 29%" },
        { text: "콜레스테롤 수치 개선 24%" },
      ],
    },
    {
      id: 4,
      image: "/assets/img/sample-pill.png",
      brand: "브랜드 이름",
      name: "약이름",
      count: 2339,
      benefits: [
        { text: "피로 개선 29%" },
        { text: "콜레스테롤 수치 개선 24%" },
      ],
    },
    {
      id: 5,
      image: "/assets/img/sample-pill.png",
      brand: "브랜드 이름",
      name: "약이름",
      count: 2339,
      benefits: [
        { text: "피로 개선 29%" },
        { text: "콜레스테롤 수치 개선 24%" },
      ],
    },
  ];

  const bestSupplement = [
    {
      id: 6,
      image: "/assets/img/best-suplement01.png",
      brand: "스포츠리서치",
      name: "트리플 스트렝스 오메가3",
      count: 2339,
      benefits: [
        { text: "피로 개선 29%" },
        { text: "콜레스테롤 수치 개선 24%" },
      ],
    },
    {
      id: 7,
      image: "/assets/img/best-suplement02.png",
      brand: "스포츠리서치",
      name: "트리플 스트렝스 오메가3",
      count: 2339,
      benefits: [
        { text: "피로 개선 29%" },
        { text: "콜레스테롤 수치 개선 24%" },
      ],
    },
    {
      id: 8,
      image: "/assets/img/best-suplement01.png",
      brand: "쏜리서치",
      name: "SAT",
      count: 2339,
      benefits: [{ text: "피로 개선 29%" }, { text: "숙취 감소 38%" }],
    },
    {
      id: 9,
      image: "/assets/img/best-suplement02.png",
      brand: "쏜리서치",
      name: "SAT",
      count: 2339,
      benefits: [{ text: "피로 개선 29%" }, { text: "숙취 감소 38%" }],
    },
  ];
  const renderSlider = (list) => (
    <Swiper spaceBetween={16} slidesPerView={1.8} centeredSlides={false}>
      {list.map((item) => (
        <SwiperSlide key={item.id}>
          <S.Card $added={addedIds.includes(item.id)}>
            <S.BestBadge />
            <S.CartIcon
              $added={addedIds.includes(item.id)}
              onClick={(e) => {
                e.stopPropagation();

                if (addedIds.includes(item.id)) {
                  removeFromCart(item.id);
                  alert("🗑 장바구니에서 삭제되었습니다");
                } else {
                  addToCart(item.id);
                  alert("🛒 장바구니에 추가되었습니다!");
                }
              }}
            />

            <S.ImageWrap as={Link} to={`/detailpill/${item.id}`}>
              <img src={item.image} alt={item.name} />
            </S.ImageWrap>

            <S.Brand>{item.brand}</S.Brand>
            <S.Name as={Link} to={`/detailpill/${item.id}`}>
              {item.name}
            </S.Name>

            <S.Count>
              <img src="/assets/img/cart-yellow.png" alt="장바구니 카운트" />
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
      ))}
    </Swiper>
  );

  return (
    <S.Wrap className="innertop innerbottom">
      <S.Section className="innerbottom">
        <S.Title>베스트 일반의약품</S.Title>
        <S.Desc className="m30">자주 이용하는 일반의약품을 모아봤어요.</S.Desc>
        {renderSlider(bestMedicine)}
      </S.Section>

      <S.Section>
        <S.Title>베스트 영양제</S.Title>
        <S.Desc className="m30">
          증상에 도움이 되는 베스트 영양제를 모아봤어요.
        </S.Desc>
        {renderSlider(bestSupplement)}
      </S.Section>
    </S.Wrap>
  );
};

export default MainBestList;
