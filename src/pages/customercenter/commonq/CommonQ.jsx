import React, { useState } from 'react';
import { S } from '../commonq/style.js';

const CommonQ = () => {
  const [activeTab, setActiveTab] = useState('약');
  // 열려 있는 질문의 index를 저장 (null이면 모두 닫힘)
  const [openIndex, setOpenIndex] = useState(null);

  const tabs = ['약', '영양제', '타이머', '마이페이지'];
  const dummyData = Array(7).fill({
    question: '~~~~~~~~~~~~~~',
    answer: '~~~~~~~~~~~~~~~~'
  });

  // 클릭 시 열고 닫는 함수
  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <S.Container>
      <S.Header>
        <S.Logo>LOGO</S.Logo>
      </S.Header>

      <S.Title>자주 묻는 질문</S.Title>

      <S.SearchBarWrapper>
        <S.SearchIcon>
          <svg viewBox="0 0 24 24">
            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
        </S.SearchIcon>
        <S.SearchInput placeholder="무엇을 도와드릴까요?" />
      </S.SearchBarWrapper>

      <S.TabContainer>
        {tabs.map((tab) => (
          <S.TabItem 
            key={tab} 
            active={activeTab === tab} 
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </S.TabItem>
        ))}
      </S.TabContainer>

      <S.ListContainer>
        {dummyData.map((item, index) => (
          <S.FaqItem key={index}>
            {/* 질문 클릭 시 토글 */}
            <S.ListItem onClick={() => handleToggle(index)}>
              <S.QMark>Q</S.QMark>
              <S.QuestionText>{item.question}</S.QuestionText>
            </S.ListItem>

            {/* openIndex와 현재 index가 일치할 때만 답변 박스 표시 */}
            {openIndex === index && (
              <S.AnswerBox>
                <S.AMark>A</S.AMark>
                <S.AnswerText>{item.answer}</S.AnswerText>
              </S.AnswerBox>
            )}
          </S.FaqItem>
        ))}
      </S.ListContainer>
    </S.Container>
  );
};

export default CommonQ;