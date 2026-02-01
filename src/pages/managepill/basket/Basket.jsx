import React, { useState, useEffect } from 'react';
import { S } from './style';
import capsuleImg from '../basket/capsule.jpg';
import AnalysisModal from '../analysis/Analysis';
import Timer from '../timer/Timer';

const Basket = () => {

  const [items, setItems] = useState([]); // 바구니 아이템
  const [isModalOpen, setIsModalOpen] = useState(false); // 모달 상태 관리
  
  const [filter, setFilter] = useState('전체'); // 필터 (전체/약/영양제)
  const [isExpanded, setIsExpanded] = useState(false); // 바구니 더보기 토글

  useEffect(() => {
    if (items.length <= 6) {
      setIsExpanded(false);
    }
  }, [items.length]);

  const addItem = () => {
    if (items.length >= 12) {
      alert("바구니에는 최대 12개까지 담을 수 있습니다.");
      return;
    }
    const newItem = { id: Date.now(), name: `사진${items.length + 1}` };
    setItems([...items, newItem]);
  };

  const removeItem = () => {
    if (items.length === 0) return;
    setItems(items.slice(0, -1));
  };

  // 접혀있을 때는 6개만 펼쳐져 있으면 전체를 보여줌
  const visibleItems = isExpanded ? items : items.slice(0, 6);

  return (
    <S.Container>
      {/* --- 바구니 섹션 --- */}
      <S.HeaderRow>
        <S.Title>나의 바구니</S.Title>
        <S.FilterGroup>
          {['전체', '약', '영양제'].map(t => (
            <S.FilterBtn key={t} isActive={filter === t} onClick={() => setFilter(t)}>{t}</S.FilterBtn>
          ))}
        </S.FilterGroup>
      </S.HeaderRow>

      <S.ControlRow>
        <S.CircleBtn onClick={addItem}>+</S.CircleBtn>
        <S.CircleBtn onClick={removeItem}>-</S.CircleBtn>
        {items.length > 0 && <S.AnalysisBtn onClick={() => setIsModalOpen(true)}>🔍 성분 분석</S.AnalysisBtn>}
        {items.length > 0 && <S.RecommendBtn>👍 추천조합</S.RecommendBtn>}
      </S.ControlRow>

      {items.length > 0 ? (
        <>
          <S.Grid>
            {visibleItems.map(item => (
              <S.ItemCard key={item.id}>
                <S.ImageBox><img src={capsuleImg} alt="pill" /></S.ImageBox>
                <S.ItemInfo>이름<br/>효능</S.ItemInfo>
              </S.ItemCard>
            ))}
          </S.Grid>

          {items.length > 6 && (
            <S.ArrowWrapper onClick={() => setIsExpanded(!isExpanded)}>
              <S.ArrowIcon isOpen={isExpanded}>∨</S.ArrowIcon>
            </S.ArrowWrapper>
          )}
        </>
      ) : (
        <S.EmptyWrapper>약이나 영양제를 추가해주세요.</S.EmptyWrapper>
      )}

      <AnalysisModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        selectedItems={items}
      />

      <S.SectionDivider />

      {/* --- 복용 타이머 섹션 --- */}
      <S.HeaderRow>
        <S.Title>복용 타이머</S.Title>
      </S.HeaderRow>
      <S.ControlRow>
        <S.CircleBtn onClick={addItem}>+</S.CircleBtn>
        <S.CircleBtn onClick={removeItem}>-</S.CircleBtn>
      </S.ControlRow>
      {items.length > 0 ? (
        <>
          <S.Grid>
            {visibleItems.map(item => (
              <S.ItemCard key={item.id}>
                <S.ImageBox><img src={capsuleImg} alt="pill" /></S.ImageBox>
                <S.ItemInfo>이름<br/>효능</S.ItemInfo>
              </S.ItemCard>
            ))}
          </S.Grid>

          {items.length > 6 && (
            <S.ArrowWrapper onClick={() => setIsExpanded(!isExpanded)}>
              <S.ArrowIcon isOpen={isExpanded}>∨</S.ArrowIcon>
            </S.ArrowWrapper>
          )}
        </>
      ) : (
        <S.EmptyWrapper>약이나 영양제를 추가해주세요.</S.EmptyWrapper>
      )}

      <AnalysisModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        selectedItems={items}
      />

      <S.SectionDivider />
      <Timer/>
    </S.Container>
  );
};

export default Basket;