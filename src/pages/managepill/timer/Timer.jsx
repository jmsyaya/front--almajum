import React, { useEffect, useMemo, useState } from 'react';
import capsuleImg from '../basket/capsule.jpg';
import { S } from './style';

const Timer = () => {
   const [items, setItems] = useState([]); // 타이머 아이템
   const [isExpanded, setIsExpanded] = useState(false); // 바구니 더보기 토글
   const [isWarningExpanded, setIsWarningExpanded] = useState(false); // 경고창 펼치기 상태

   useEffect(() => {
      if (items.length <= 6) {
         setIsExpanded(false);
      }
   }, [items.length]);

   const addItem = () => {
      const newItem = {
         id: Date.now(),
         name: `약${items.length + 1}`,
         alarms: [] // 처음엔 빈 배열로 시작
      };
      setItems([...items, newItem]);
   };

   const removeItem = () => {
      if (items.length === 0) return;
      setItems(items.slice(0, -1));
   };

   // 알람 추가 버튼 클릭 시 (최대 6개)
   const addTimerOnClick = (itemId) => {
      setItems(prev => prev.map(item => {
         if (item.id === itemId && item.alarms.length < 6) {
            return { ...item, alarms: [...item.alarms, "09:00"] };
         }
         return item;
      }));
   };

   // 특정 인덱스의 시간 변경
   const handleTimeChange = (itemId, index, newTime) => {
      setItems(prev => prev.map(item => {
         if (item.id === itemId) {
            const updatedAlarms = [...item.alarms];
            updatedAlarms[index] = newTime;
            return { ...item, alarms: updatedAlarms };
         }
         return item;
      }));
   };
   // 알람 삭제 (추가된 기능)
   const removeAlarm = (itemId, index) => {
      setItems(prev => prev.map(item => {
         if (item.id === itemId) {
            const updatedAlarms = item.alarms.filter((_, i) => i !== index);
            return { ...item, alarms: updatedAlarms };
         }
         return item;
      }));
   };

   const warnings = useMemo(() => {
      const activeWarnings = [];
      const itemNames = items.map(item => item.name);

      // 더미 데이터 기반 규칙 (실제 서비스 시에는 DB에서 호출)
      const rules = [
         { pair: ['약1', '약2'], time: '3시간' },
         { pair: ['약3', '약4'], time: '2시간' },
         { pair: ['칼슘', '철분'], time: '3시간' },
      ];

      rules.forEach(rule => {
         if (rule.pair.every(name => itemNames.includes(name))) {
            activeWarnings.push({
               text: `${rule.pair[0]}와(과) ${rule.pair[1]}는 같이 복용하면 효과가 작아질 수 있습니다. ${rule.time} 간격을 두고 복용하세요.`,
               id: rule.pair.join('-')
            });
         }
      });
      return activeWarnings;
   }, [items]);

   // 경고 메시지 노출 제어
   const visibleWarnings = isWarningExpanded ? warnings : warnings.slice(0, 1);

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

         {warnings.length > 0 && (
            <S.WarningTab>
               <S.WarningHeader>
                  ⚠️ 복용 주의 안내
               </S.WarningHeader>
               <S.WarningList>
                  {visibleWarnings.map(warning => (
                     <S.WarningItem key={warning.id}>
                        <li>
                           - {warning.text}
                        </li>
                     </S.WarningItem>
                  ))}
               </S.WarningList>

               {warnings.length > 1 && (
                  <S.WarningMoreBtn onClick={() => setIsWarningExpanded(!isWarningExpanded)}>
                     {isWarningExpanded ? "접기 ▲" : `외 ${warnings.length - 1}건 더보기 ▼`}
                  </S.WarningMoreBtn>
               )}
            </S.WarningTab>
         )}

         {items.length > 0 ? (
            <>
               <S.Grid>
                  {visibleItems.map(item => (
                     <S.TimerItemCard key={item.id}>
                        <S.LeftWrapper>
                           <S.ImageBox><img src={capsuleImg} alt="pill" /></S.ImageBox>
                           <S.ItemInfo>
                              {item.name}
                              <br />
                              효능: {item.id.toString().slice(-4)}
                           </S.ItemInfo>
                        </S.LeftWrapper>

                        <S.TimeWrapper>
                           {/* 오른쪽: 알람 설정 영역 (3행 2열 그리드) */}
                           <S.AddTimeBtn
                              onClick={() => addTimerOnClick(item.id)}
                              disabled={item.alarms.length >= 6}
                           >
                              +
                           </S.AddTimeBtn>
                           <div className="timeSection">
                              <S.TimeGrid>
                                 {item.alarms.length === 0 ? (
                                    <S.EmptyTimerWrapper>설정된 알람이 없습니다.</S.EmptyTimerWrapper>
                                 ) : (
                                    item.alarms.map((time, index) => (
                                       <S.AlarmWrapper key={index}>
                                          <S.TimeInput
                                             type="time"
                                             value={time}
                                             onChange={(e) => handleTimeChange(item.id, index, e.target.value)}
                                          />
                                          <S.RemoveTimeBtn
                                             onClick={() => removeAlarm(item.id, index)}
                                          >
                                             ×
                                          </S.RemoveTimeBtn>
                                       </S.AlarmWrapper>

                                    ))
                                 )}
                              </S.TimeGrid>
                           </div>
                        </S.TimeWrapper>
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