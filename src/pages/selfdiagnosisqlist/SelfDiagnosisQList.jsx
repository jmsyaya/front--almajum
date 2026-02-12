import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import S from './style';
import { flexCenter } from '../../styles/common';
import { faAngleRight, faCircle, faCircleCheck, faTimes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowAltCircleRight } from '@fortawesome/free-solid-svg-icons/faArrowAltCircleRight';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons/faArrowRight';

const SelfDiagnosisQList = () => {
   const contesxt = useOutletContext() || {};
   const sympActive = contesxt.sympActive || "전달못받음"
   const questionData = {
      "감기": [
         "열이 나거나 오한이 느껴지시나요?",
         "기침이나 가래가 계속 나오나요?",
         "코가 막히거나 콧물이 흐르나요?"
      ],
      "두통": [
         "머리의 특정 부위가 콕콕 쑤시나요?",
         "속이 메스껍거나 어지러움이 동반되나요?",
         "최근 스트레스나 수면 부족을 겪으셨나요?"
      ],
      "피로/활력": [
         "아침에 일어나기가 매우 힘드신가요?",
         "오후만 되면 집중력이 급격히 떨어지나요?",
         "충분히 쉬어도 피로가 풀리지 않나요?"
      ],
      "면역력": [
         "입안이 자주 헐거나 염증이 생기나요?",
         "감기에 한번 걸리면 오래 가나요?",
         "상처가 생기면 잘 낫지 않는 편인가요?"
      ]
      // ... 다른 증상들도 같은 방식으로 추가 가능
   };

   const currentQuestions = questionData[sympActive] || ["준비된 질문이 없습니다."];
   // 1. 질문 개수만큼 배열 생성
   const [checkedList, setCheckedList] = useState(new Array(currentQuestions.length).fill(false));
   React.useEffect(() => {
      setCheckedList(new Array(currentQuestions.length).fill(false));
   }, [sympActive, currentQuestions.length]);

   // 2. 배열 업데이트 함수
   const handleCheckedList = (index) => {
      const nextChecked = [...checkedList]; // 기존 배열 복사
      nextChecked[index] = !nextChecked[index]; // 해당 인덱스 반전
      setCheckedList(nextChecked); // 새로운 배열로 교체
   };
   const shownQList = currentQuestions.map((data, i) =>
      <S.QLi key={i}>
         {i + 1}. {data}

         <S.YesOrNoButton onClick={() => handleCheckedList(i)}>
            <S.IconWrapper>
               <S.MorphingSvg viewBox="0 0 24 24">
                  <S.LineLeft $checked={checkedList[i]} />
                  <S.LineRight $checked={checkedList[i]} />
               </S.MorphingSvg>
            </S.IconWrapper>
         </S.YesOrNoButton>
      </S.QLi>
   )

   return (
      <div>
         <S.H2>{sympActive} 자가진단</S.H2>
         <S.QUl>
            {shownQList}
         </S.QUl>
         <S.ResultButtonWrapper>
            <S.ResultButton>
                  <S.H5>결과 확인</S.H5>
                  {/* <FontAwesomeIcon icon={faArrowRight} /> */}
            </S.ResultButton>
         </S.ResultButtonWrapper>
      </div>
   );
};

export default SelfDiagnosisQList;