import React, { useState, useEffect } from 'react';
import { S } from './style';
import capsuleImg from '../basket/capsule.jpg';
import AnalysisModal from '../analysis/Analysis';
import RecommendModal from '../recommend/Recommend';
import Timer from '../timer/Timer';
import DetailModal from '../detail/Detail'; 
import { MOCK_ITEMS } from '../detail/assets/data';

const Basket = () => {

  const [items, setItems] = useState([]); // 바구니 아이템
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false); // 성분분석 모달 상태 관리
  const [isRecommendModalOpen, setIsRecommendModalOpen] = useState(false); // 추천조합 모달 상태 관리

  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);  // 약 상세 모달 상태 관리
  const [selectedItem, setSelectedItem] = useState(null);
  
  const [filter, setFilter] = useState('전체'); // 필터 (전체/약/영양제)
  const [isExpanded, setIsExpanded] = useState(false); // 바구니 더보기 토글

  const filteredItems = items.filter(item => {
    if (filter === '전체') return true;
    return item.category === filter;
  });

  useEffect(() => {
    if (items.length <= 6) {
      setIsExpanded(false);
    }
  }, [items.length]);

    // 접혀있을 때는 6개만 펼쳐져 있으면 전체를 보여줌
  const visibleItems = isExpanded ? filteredItems : filteredItems.slice(0, 6);

  const addItem = () => {
    if (items.length >= 12) {
      alert("바구니에는 최대 12개까지 담을 수 있습니다.");
      return;
    }
    const itemData = MOCK_ITEMS[items.length % MOCK_ITEMS.length];  // 테스트용 렌덤 순서 데이터

    const newItem = { 
    ...itemData, 
    id: Date.now() 
  };
  setItems([...items, newItem]);
};

  const removeItem = () => {
    if (items.length === 0) return;
    setItems(items.slice(0, -1));
  };

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setIsDetailModalOpen(true);
  };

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
        {items.length > 0 && <S.AnalysisBtn onClick={() => setIsAnalysisModalOpen(true)}>🔍 성분 분석</S.AnalysisBtn>}
        {items.length > 0 && <S.RecommendBtn onClick={() => setIsRecommendModalOpen(true)}>👍 추천조합</S.RecommendBtn>}
      </S.ControlRow>

      {filteredItems.length > 0 ? (
        <>
          <S.Grid>
            {visibleItems.map(item => (
              <S.ItemCard key={item.id} onClick={() => handleItemClick(item)}>
                <S.ImageBox><img src={capsuleImg} alt="pill" /></S.ImageBox>
                <S.ItemInfo>이름|<br />효능</S.ItemInfo>
              </S.ItemCard>
            ))}
          </S.Grid>

          {filteredItems.length > 6 && (
            <S.ArrowWrapper onClick={() => setIsExpanded(!isExpanded)}>
              <S.ArrowIcon isOpen={isExpanded}>∨</S.ArrowIcon>
            </S.ArrowWrapper>
          )}
        </>
      ) : (
        <S.EmptyWrapper>
          {filter === '전체' ? "약이나 영양제를 추가해주세요." : `${filter} 카테고리에 담긴 아이템이 없습니다.`}
        </S.EmptyWrapper>
      )}

      <DetailModal 
        isOpen={isDetailModalOpen} 
        onClose={() => setIsDetailModalOpen(false)} 
        item={selectedItem}
      />

      <AnalysisModal 
        isOpen={isAnalysisModalOpen} 
        onClose={() => setIsAnalysisModalOpen(false)} 
        selectedItems={items}
      />

      <RecommendModal
      isOpen={isRecommendModalOpen}
      onClose={() => setIsRecommendModalOpen(false)}
      selectedItems={items}
      />

      <S.SectionDivider />

      {/* --- 복용 타이머 섹션 --- */}


      <Timer/>
     


    </S.Container>
  );
};

export default Basket;