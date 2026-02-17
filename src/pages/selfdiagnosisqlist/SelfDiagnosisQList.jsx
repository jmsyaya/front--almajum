import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import S from './style';
import { questionList } from './questionList';


const SelfDiagnosisQList = () => {
   const contesxt = useOutletContext() || {};
   const sympActive = contesxt.sympActive || "전달못받음"
   console.log(questionList)


   const currentQuestions = questionList[sympActive] || ["준비된 질문이 없습니다."];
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
         <S.QText>
            <div >{i + 1}.</div> 
            <div >{data}</div>
         </S.QText>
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
            </S.ResultButton>
         </S.ResultButtonWrapper>
      </div>
   );
};

export default SelfDiagnosisQList;