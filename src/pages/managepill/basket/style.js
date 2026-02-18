import styled from 'styled-components';

export const S = {
  Container: styled.div`
    padding: 20px;
    background-color: #f8f8f8;
    min-height: 100vh;

    padding-top: 80px;
  `,
  HeaderRow: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
  `,
  Title: styled.h2`
    font-size: 20px;
    font-weight: bold;
    margin: 0;
  `,
  FilterGroup: styled.div`
    display: flex;
    align-items: center;
    background-color: #f5f5f5;
    padding: 4px;
    border-radius: 12px;
  `,
  FilterBtn: styled.button`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 6px 16px;
    font-size: 13px;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
    
    background-color: ${props => props.isActive ? '#d9d9d9' : 'transparent'};
    color: ${props => props.isActive ? '#333' : '#888'};
    font-weight: ${props => props.isActive ? 'bold' : 'normal'};
    
    border-radius: 8px;
    box-shadow: ${props => props.isActive ? '0 2px 4px rgba(0,0,0,0.1)' : 'none'};

    &:not(:last-child)::after {
      content: '';
      position: absolute;
      right: 0;
      height: 12px;
      width: 1px;
      background-color: #ddd;
    }
  `,
  ControlRow: styled.div`
    display: flex;
    gap: 8px;
    margin-bottom: 20px;
    align-items: center;
  `,
  CircleBtn: styled.button`
    width: 46px;
    height: 36px;
    border: 1px solid #ddd;
    border-radius: 10px;
    background-color: #f8f8f8;
    cursor: pointer;
    font-size: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #888; 
    transition: all 0.2s ease-in-out;

    &:hover {
      background-color: #f3f3f3; 
      border-color: #ddd;
      color: #333;
    }
    
    &:active {
      background-color: #ebebeb;
    }
  `,
  AnalysisBtn: styled.button`
    background-color: #e0f2fe;
    color: #0369a1;
    border: 1px solid #bae6fd;
    padding: 6px 14px;
    border-radius: 20px;
    margin-left: 15px;
    font-size: 12px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background-color: #d0eaff;
      border-color: #7dd3fc;
      color: #02507d;
    }
  `,
  RecommendBtn: styled.button`
    background-color: #fef9c3;
    border: 1px solid #FFEDB1;
    color: #a16207;
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: bold;
    margin-left: auto;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background-color: #fef08a;
      border-color: #fde047; 
      color: #854d0e;  
    }
  `,
  Grid: styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 12px;
  `,
  ItemCard: styled.div`
    border: 1px solid #eee;
    border-radius: 15px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1); /* 부드러운 가속도 효과 */

    /* 마우스를 올렸을 때 (Hover) */
    &:hover {
      border-color: #d1d5db;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
    }

    /* 클릭하는 순간 (Active) - 아래로 쑥 눌리는 효과 */
    &:active {
      transform: scale(0.95); /* 조금 더 과감하게 작아짐 */
      background-color: #f3f4f6; /* 살짝 어두워지면서 눌리는 느낌 극대화 */
      filter: brightness(0.95); /* 살짝 어둡게 */
    }
  `,
  ImageBox: styled.div`
    height: 90px;
    background-color: #e5e7eb;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 12px;
    color: #4b5563;
  `,
  ItemInfo: styled.div`
    padding: 10px;
    font-size: 11px;
    color: #374151;
    line-height: 1.4;
  `,
EmptyWrapper: styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    height: 150px;
    color: #999;
    font-size: 14px;
    border: 1px dashed #b8b8b8;
    border-radius: 15px;
    margin: 10px 0;
  `,
  SectionDivider: styled.div`
    height: 1px;
    background-color: #e9e9e9;
    margin: 30px 0;
  `,
  ArrowWrapper: styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 10px 0;
    cursor: pointer;
  `,
  
  ArrowIcon: styled.span`
    font-size: 24px;
    color: #8f8d8d;
    transition: transform 0.3s ease;
    transform: ${props => props.isOpen ? 'rotate(180deg)' : 'rotate(0deg)'};
  `
};