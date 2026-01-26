import React from 'react';
import { S } from './style';

const AnalysisModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <S.Overlay onClick={onClose}>
      <S.ModalContainer onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>💊</span>
            <strong style={{ fontSize: '18px' }}>성분 분석 결과</strong>
          </div>
          <button onClick={onClose} style={{ border: 'none', background: '#f0f0f0', padding: '4px 12px', borderRadius: '12px', cursor: 'pointer' }}>닫기</button>
        </div>

        {/* 중복 성분 분석 섹션 */}
        <S.Section>
          <S.SectionHeader>💊 중복 성분 분석</S.SectionHeader>
          <S.WarningBox>
            * <strong>비타민 C</strong>가 3개 제품에 중복되어 총 2,000mg입니다.<br/>
            → 일일 권장량을 초과하니 한 제품을 제외하는 것이 좋습니다.
          </S.WarningBox>
          <S.CardScroll>
            {[1, 2, 3].map(id => (
              <S.SmallCard key={id}>
                <S.CardImg>사진{id}</S.CardImg>
                <S.CardName>사진{id}</S.CardName>
                <S.CardInfo>1회 500mg</S.CardInfo>
              </S.SmallCard>
            ))}
          </S.CardScroll>
        </S.Section>

        {/* 충돌 성분 분석 섹션 */}
        <S.Section>
          <S.SectionHeader>💊 충돌 성분 분석</S.SectionHeader>
          <S.WarningBox>
            * <strong>철분</strong>과 <strong>칼슘</strong>은 서로 흡수를 방해합니다.<br/>
            → 철분은 식전 공복에, 칼슘은 식후에 3시간 간격으로 따로 섭취하세요.
          </S.WarningBox>
          <S.CardScroll>
            {['철분', '칼슘', '칼슘'].map((type, i) => (
              <S.SmallCard key={i}>
                <S.CardImg>사진{i+1}</S.CardImg>
                <S.CardName>사진{i+1}</S.CardName>
                <S.CardInfo>{type}</S.CardInfo>
              </S.SmallCard>
            ))}
          </S.CardScroll>
        </S.Section>
      </S.ModalContainer>
    </S.Overlay>
  );
};

export default AnalysisModal;