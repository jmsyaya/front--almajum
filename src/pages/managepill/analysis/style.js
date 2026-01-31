import styled, { keyframes } from 'styled-components';

// 1. 배경이 서서히 나타나는 애니메이션
const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

// 2. 모달이 아래에서 위로 올라오는 애니메이션
const slideUp = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

export const S = {
  Overlay: styled.div`
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: flex-end;
    padding: 0; 
    z-index: 1000;

    animation: ${fadeIn} 0.3s ease-out;
  `,
  ModalContainer: styled.div`
    width: 100%;
    max-width: 450px;    
    background: #fff;
    border-radius: 20px;
    padding: 20px;
    max-height: 80vh;        
    overflow-y: auto;        
    position: relative;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);

    animation: ${slideUp} 0.4s cubic-bezier(0.25, 1, 0.5, 1);

    -ms-overflow-style: none; /* IE, Edge */
    scrollbar-width: none; /* Firefox */
    
    &::-webkit-scrollbar {
      display: none; /* Chrome, Safari, Opera */
    }
  `,
  Section: styled.div`
    border: 2px solid #f0f0f0;
    border-radius: 16px;
    padding: 16px;
    margin-bottom: 20px;
    background-color: #fff;
  `,
  SectionHeader: styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
    font-weight: bold;
    font-size: 16px;
  `,
  WarningBox: styled.div`
    background-color: #fafafa;
    border-radius: 12px;
    padding: 12px;
    margin-bottom: 16px;
    font-size: 13px;
    line-height: 1.6;
    color: #444;
    strong { color: #d32f2f; }
  `,
  Header: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
  `,
  TitleWrapper: styled.div`
    display: flex;
    align-items: center;
    gap: 8px;

    span {
      font-size: 20px;
    }

    strong {
      font-size: 18px;
      font-weight: 700;
      color: #333;
    }
  `,
  CloseButton: styled.button`
    border: none;
    background: #f0f0f0;
    padding: 6px 14px;
    border-radius: 12px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 500;
    color: #666;
    transition: background 0.2s;

    &:hover {
      background: #e5e5e5;
    }
  `,
  CardScroll: styled.div`
    display: flex;
    gap: 12px;
    overflow-x: auto;
    padding: 4px 0 12px 0;
    width: 100%;

    scroll-behavior: smooth;   
    -webkit-overflow-scrolling: touch; 

    &::after {
    content: '';
    min-width: 12px; 
    }

    -ms-overflow-style: none;
    scrollbar-width: none;
    
    &::-webkit-scrollbar { display: none; }
  `,
  SmallCard: styled.div`
    width: 100px;
    flex-shrink: 0;
    background: #ffffff;
    border: 1px solid #eee;
    border-radius: 12px;
    padding: 10px;
    text-align: center;
    box-shadow: 0 2px 4px rgba(0,0,0,0.08);
  `,
  CardImg: styled.div`
    width: 100%;
    height: 60px;
    background: #f0f0f0;
    border-radius: 8px;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    color: #888;
    img { width: 100%; height: 100%; object-fit: cover; border-radius: 8px; }
  `,
  CardName: styled.div` font-size: 12px; font-weight: bold; margin-bottom: 4px; `,
  CardInfo: styled.div` font-size: 10px; color: #999; `
};