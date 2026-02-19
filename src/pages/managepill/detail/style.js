import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideUp = keyframes`
  from { 
    transform: translateY(20px); 
    opacity: 0; 
  }
  to { 
    transform: translateY(0); 
    opacity: 1; 
  }
`;

export const S = {
  Overlay: styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;

    animation: ${fadeIn} 0.2s ease-out;
  `,
  ModalContainer: styled.div`
    width: 90%;
    max-width: 400px;
    background: white;
    border-radius: 20px;
    padding: 24px;
    position: relative;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);

    animation: ${slideUp} 0.3s cubic-bezier(0.25, 0.1, 0.25, 1);
  `,
  CloseBtn: styled.button`
    position: absolute;
    top: 16px;
    right: 16px;
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: #999;
  `,
  ImageSection: styled.div`
    width: 100%;
    height: 200px;
    background: #f3f4f6;
    border-radius: 15px;
    margin-bottom: 20px;
    padding: 0; 
    overflow: hidden; 
    display: flex;
    justify-content: center;
    align-items: center;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover; 
      display: block;
    }
  `,
  InfoSection: styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
  `,
  Title: styled.h3`
    font-size: 22px;
    margin: 0;
    color: #333;
  `,
  CategoryTag: styled.span`
    font-size: 12px;
    color: #666;
    background: #eee;
    padding: 4px 8px;
    border-radius: 4px;
    width: fit-content;
  `,
  DetailRow: styled.div`
    font-size: 14px;
    line-height: 1.5;
    strong {
      color: #0369a1;
      display: inline-block;
      width: 60px;
    }
    span {
      color: #555;
    }
  `,
  ConfirmBtn: styled.button`
    width: 100%;
    margin-top: 24px;
    padding: 12px;
    background: #333;
    color: white;
    border: none;
    border-radius: 12px;
    font-weight: bold;
    cursor: pointer;
    &:hover {
      background: #000;
    }
  `
};