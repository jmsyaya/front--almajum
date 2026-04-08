import React, { useEffect, useMemo, useState } from 'react';
import capsuleImg from '../basket/capsule.jpg';
import { S } from './style';

const Timer = () => {
   // items 구조 변경: alarms 배열 안에 단순 문자열이 아닌 객체 { timerId, time } 가 들어갑니다.
   const [items, setItems] = useState([]);
   const [isExpanded, setIsExpanded] = useState(false);
   const [isWarningExpanded, setIsWarningExpanded] = useState(false);

   // 1️⃣ 컴포넌트 켜질 때 DB에서 내 타이머 목록 가져오기 (GET)
   useEffect(() => {
      const fetchTimers = async () => {
         try {
            const res = await fetch('http://localhost:10000/timer', {
               method: 'GET',
               credentials: 'include',
            });
            if (!res.ok) throw new Error('타이머 불러오기 실패');

            const data = await res.json();
            const timerData = data.data; // 백엔드 ApiResponse의 data 속성

            // test
            console.log("DB에서 불러온 내 타이머들:", timerData);

         } catch (error) {
            console.error(error);
         }
      };
      fetchTimers();

      if (items.length <= 6) {
         setIsExpanded(false);
      }
   }, [items.length]);

   const addItem = () => {
      const newItem = {
         id: 1,
         name: `약${items.length + 1}`,
         alarms: [] // 처음엔 빈 배열로 시작
      };
      setItems([...items, newItem]);
   };

   const removeItem = () => {
      if (items.length === 0) return;
      setItems(items.slice(0, -1));
   };

   const addTimerOnClick = async (itemId) => {
      try {
         const newTime = "09:00";

         const res = await fetch('http://localhost:10000/timer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
               medicineId: itemId, // 클릭한 약의 ID (현재는 임시로 1)
               intakeTime: newTime
            }),
         });

         if (!res.ok) throw new Error('저장 요청 실패');
         const responseData = await res.json();
         const newTimerId = responseData.data.id; // DB에서 새로 발급해준 타이머 ID

         // 프론트엔드 화면 업데이트
         setItems(prev => prev.map(item => {
            if (item.id === itemId && item.alarms.length < 6) {
               // 단순히 "09:00"이 아니라 { timerId, time } 객체로 저장!
               return { ...item, alarms: [...item.alarms, { timerId: newTimerId, time: newTime }] };
            }
            return item;
         }));
      } catch (error) {
         alert("타이머 저장에 실패했습니다. (로그인 여부와 약 ID를 확인하세요)");
         console.error(error);
      }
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
   // (추가 기능) 시간 변경 완료 후 백엔드에 수정 요청 (PUT) - onBlur 이벤트로 연결
   const updateTimerToBackend = async (timerId, newTime) => {
      try {
         const res = await fetch(`http://localhost:10000/timer/${timerId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ intakeTime: newTime })
         });
         if (!res.ok) throw new Error('수정 요청 실패');
         console.log("시간 수정 완료!");
      } catch (error) {
         console.error(error);
      }
   }


   // 3️⃣ 알람 삭제 (DELETE)
   const removeAlarm = async (itemId, timerId) => {
      try {
         const res = await fetch(`http://localhost:10000/timer/${timerId}`, {
            method: 'DELETE',
            credentials: 'include',
         });
         if (!res.ok) throw new Error('삭제 요청 실패');

         setItems(prev => prev.map(item => {
            if (item.id === itemId) {
               // timerId를 기준으로 필터링해서 삭제
               const updatedAlarms = item.alarms.filter((alarm) => alarm.timerId !== timerId);
               return { ...item, alarms: updatedAlarms };
            }
            return item;
         }));
      } catch (error) {
         alert("삭제에 실패했습니다.");
         console.error(error);
      }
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
                                    item.alarms.map((alarm, index) => (
                                       <S.AlarmWrapper key={alarm.timerId}>
                                          <S.TimeInput
                                             type="time"
                                             value={alarm.time}
                                             onChange={(e) => handleTimeChange(item.id, index, e.target.value)}
                                             onBlur={(e) => updateTimerToBackend(alarm.timerId, e.target.value)}
                                          />
                                          <S.RemoveTimeBtn
                                             onClick={() => removeAlarm(item.id, alarm.timerId)}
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