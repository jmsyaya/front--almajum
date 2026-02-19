import React from 'react';
import { S } from './style';

const DetailModal = ({ isOpen, onClose, item }) => {
  if (!isOpen || !item) return null;

  return (
    <S.Overlay onClick={onClose}>
      <S.ModalContainer onClick={(e) => e.stopPropagation()}>
        <S.CloseBtn onClick={onClose}>&times;</S.CloseBtn>
        
        <S.ImageSection>
          <img src={item.img} alt={item.name} />
        </S.ImageSection>

        <S.InfoSection>
          <S.CategoryTag>{item.category}</S.CategoryTag>
          <S.Title>{item.name}</S.Title>
          
          <S.DetailRow>
            <strong>효능</strong> <span>{item.efficacy}</span>
          </S.DetailRow>
          <S.DetailRow>
            <strong>복용법</strong> <span>{item.dosage}</span>
          </S.DetailRow>
          <S.DetailRow>
            <strong>주의</strong> <span style={{color: '#e11d48'}}>{item.caution}</span>
          </S.DetailRow>
        </S.InfoSection>

        <S.ConfirmBtn onClick={onClose}>닫기</S.ConfirmBtn>
      </S.ModalContainer>
    </S.Overlay>
  );
};

export default DetailModal;