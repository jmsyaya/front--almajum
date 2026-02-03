import styled, {keyframes} from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const S = {
  Overlay: styled.div`
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;

    animation: ${fadeIn} 0.3s ease-out;
  `,

  ModalContainer: styled.div`
    width: 92%;
    max-width: 380px;
    background: #fff;
    border-radius: 20px;
    padding: 20px;

    animation: ${slideUp} 0.4s ease-out;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  `,

  Header: styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 20px;
    
    strong { font-size: 18px; color: #333; }
  `,

  RecommendCard: styled.div`
    border: 1px solid #eee;
    border-radius: 16px;
    padding: 20px;
    background: #fff;
  `,

  PillGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-bottom: 20px;
  `,

  PillItem: styled.div`
    width: 55px;
    height: 55px;
    background: #f1f3f5;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    color: #444;
    text-align: center;
  `,

  RecommendItemCard: styled.div`
    background: #fff;
    border: 1px solid #f0f0f0;
    border-radius: 12px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  `,

  ImageBox: styled.div`
    width: 100%;
    aspect-ratio: 1 / 1; /* 정사각형 유지 */
    background: #f8f9fa;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: #888;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  `,

  ItemInfo: styled.div`
    padding: 8px;
    font-size: 11px;
    color: #333;
    line-height: 1.3;
    text-align: center;
    background: #fff;
    border-top: 1px solid #f5f5f5;
  `,

  DescriptionBox: styled.div`
    text-align: left;
    margin-top: 10px;
  `,

  MainDesc: styled.p`
    font-size: 13px;
    font-weight: 600;
    color: #333;
    line-height: 1.5;
    margin-bottom: 12px;
  `,

  SubDesc: styled.p`
    font-size: 11px;
    color: #ff5a5a; 
    line-height: 1.4;
  `,

  CloseButton: styled.button`
    width: 100%;
    background: #f1f3f5;
    border: none;
    border-radius: 10px;
    padding: 12px;
    margin-top: 15px;
    font-weight: 600;
    cursor: pointer;
  `
};