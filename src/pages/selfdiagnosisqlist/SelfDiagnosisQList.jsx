import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import S from './style';
import { flexCenter } from '../../styles/common';
import { faCircle, faCircleCheck, faTimes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const DiagnosisQList = () => {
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

   const [checked, setChecked] = useState(false);
   const currentQuestions = questionData[sympActive] || ["준비된 질문이 없습니다."];
   const shownQList = currentQuestions.map((data, i)=>
      <S.QLi key={i}>
         {i+1}. {data}
         <S.YesOrNoButton onClick={() => setChecked(!checked)}>
                  <S.IconContainer>
                     {/* 여기서 S.IconX와 S.IconO는 각각 FontAwesomeIcon입니다! */}
                     <S.IconX icon={faTimes} $checked={checked} />
                     <S.IconO icon={faCircleCheck} $checked={checked} />
                  </S.IconContainer>
               </S.YesOrNoButton>
               <S.YesOrNoButton onClick={() => setChecked(!checked)}>
                  네
                  <S.IconWrapper>
                     {/* 체크 시 테두리가 나타나며 둥글어짐 */}
                     <S.MorphCircle $checked={checked} />
                     {/* X를 이루는 두 막대기가 회전하며 작아짐 */}
                     <S.Line1 $checked={checked} />
                     <S.Line2 $checked={checked} />
                  </S.IconWrapper>
               </S.YesOrNoButton>
      </S.QLi>
   )

   return (
      <div className="|">
         
            <S.H2>{sympActive} 자가진단</S.H2>
             <S.QUl>
                {shownQList}
             </S.QUl>
             
         
          <div style={{
               display: "flex",
               justifyContent: "center"
            }}>
            <button style={{
               marginTop: '30px',
               width: '100px',
               height: '50px',
               backgroundColor: '#000',
               color: '#fff',
               border: 'none',
               borderRadius: '10px',
               cursor: 'pointer'
            }}>
               진단 결과 보기
            </button>
         </div>
      </div>
   );
};

export default DiagnosisQList;