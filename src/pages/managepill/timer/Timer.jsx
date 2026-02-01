
import React from 'react';
import { S } from './style';
import { MOCK_ANALYSIS_DATA, MOCK_TIMER_DATA } from '../analysis/assets/data';
import AnalysisIcon from '../analysis/assets/AnalysisIcon';
import WarningIcon from '../analysis/assets/WarningIcon';

const Timer = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <S.Overlay onClick={onClose}>
      <S.ModalContainer onClick={(e) => e.stopPropagation()}>
        <S.Header>
          <S.TitleWrapper>
            <span>💊</span>
            <strong style={{ fontSize: '18px' }}>성분 분석 결과</strong>
          </S.TitleWrapper>
          <S.CloseButton onClick={onClose}>닫기</S.CloseButton>
        </S.Header>


        <S.Section>
          <S.SectionHeader><AnalysisIcon/> 중복 성분 분석</S.SectionHeader>
          <S.WarningBox>
            * <strong>비타민 C</strong>가 3개 제품에 중복되어 총 2,000mg입니다.<br/>
            → 일일 권장량을 초과하니 한 제품을 제외하는 것이 좋습니다.
          </S.WarningBox>
          <S.CardScroll>
            {MOCK_ANALYSIS_DATA.duplicate.map((item) => (
              <S.SmallCard key={item.id}>
                <S.CardImg>
                  <img src={item.img} alt={item.name} />
                </S.CardImg>
                <S.CardName>{item.name}</S.CardName>
                <S.CardInfo>{item.dosage}</S.CardInfo>
              </S.SmallCard>
            ))}
          </S.CardScroll>
        </S.Section>


        <S.Section>
          <S.SectionHeader><WarningIcon/> 충돌 성분 분석</S.SectionHeader>
          <S.WarningBox>
            * <strong>철분</strong>과 <strong>칼슘</strong>은 서로 흡수를 방해합니다.<br/>
            → 철분은 식전 공복에, 칼슘은 식후에 드시고 3시간 간격으로 따로 섭취하세요.
          </S.WarningBox>
          <S.CardScroll>
            {MOCK_ANALYSIS_DATA.conflict.map((item) => (
              <S.SmallCard key={item.id}>
                <S.CardImg>
                  <img src={item.img} alt={item.name} />
                </S.CardImg>
                <S.CardName>{item.name}</S.CardName>
                <S.CardInfo>{item.dosage}</S.CardInfo>
              </S.SmallCard>
            ))}
          </S.CardScroll>
        </S.Section>
      </S.ModalContainer>
    </S.Overlay>
  );
};

export default Timer;