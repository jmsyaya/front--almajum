import React from 'react';
import { S } from './style';
import RecommendIcon from './assets/RecommendIcon';
import capsuleImg from './assets/capsule.jpg'; 
import { MOCK_RECOMMENDATIONS } from './assets/data';

const RecommendModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const data = MOCK_RECOMMENDATIONS[0];

 return (
    <S.Overlay onClick={onClose}>
      <S.ModalContainer onClick={(e) => e.stopPropagation()}>
        <S.Header>
          <RecommendIcon width={22} height={32} />
          <strong>추천조합</strong>
        </S.Header>

        <S.RecommendCard>
          <S.PillGrid>
            {data.combinedPills.map((pill) => (
              <S.RecommendItemCard key={pill.id}>
                <S.ImageBox>
                  <img src={capsuleImg} alt={pill.name} />
                </S.ImageBox>
                <S.ItemInfo>
                  {pill.name}<br/>
                  <span style={{ fontSize: '10px', color: '#999' }}>{pill.effect}</span>
                </S.ItemInfo>
              </S.RecommendItemCard>
            ))}
          </S.PillGrid>

          <S.DescriptionBox>
            <S.MainDesc>
              {data.mainDescription.split('\n').map((line, i) => (
                <span key={i}>{line}<br/></span>
              ))}
            </S.MainDesc>
            
            <S.SubDesc>
              {data.subDescription}
            </S.SubDesc>
          </S.DescriptionBox>
        </S.RecommendCard>

        <S.CloseButton onClick={onClose}>닫기</S.CloseButton>
      </S.ModalContainer>
    </S.Overlay>
  );
};

export default RecommendModal;