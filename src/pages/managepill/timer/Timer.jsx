
import React, { useEffect, useState } from 'react';
import { S } from './style';

const Timer = () => {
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
      const newItem = { id: Date.now(), name: `사진${items.length + 1}` };
      setItems([...items, newItem]);
   };

   const removeItem = () => {
      if (items.length === 0) return;
      setItems(items.slice(0, -1));
   };

   // 접혀있을 때는 6개만 펼쳐져 있으면 전체를 보여줌
   const visibleItems = isExpanded ? items : items.slice(0, 4);

   return (
      <>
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
                     <S.TimerItemCard key={item.id}>
                        <div className="wrapper" style={{ display: "flex",flexDirection: "column"}}>
                           <S.ImageBox><img src={"../basket/capsule.jpg"} alt="pill" /></S.ImageBox>
                           <S.ItemInfo>이름: anjtlrlnaj<br />효능: anjtlrlnalr</S.ItemInfo>
                        </div>
                        <div className="timeWrapper">시가니간</div>
                        <S.AddTimeBtn>+</S.AddTimeBtn>
                     </S.TimerItemCard>
                  ))}
               </S.Grid>

               {items.length > 4 && (
                  <S.ArrowWrapper onClick={() => setIsExpanded(!isExpanded)}>
                     <S.ArrowIcon isOpen={isExpanded}>∨</S.ArrowIcon>
                  </S.ArrowWrapper>
               )}
            </>
         ) : (
            <S.EmptyWrapper>약이나 영양제를 추가해주세요.</S.EmptyWrapper>
         )}


      </>
   );
};

export default Timer;