import styled from 'styled-components';

export const S = {
  Container: styled.div`
    width: 100%;           
    max-width: 430px;      /* 최대 너비 제한 */
    margin: 0 auto;        /* 중앙 정렬 */
    box-sizing: border-box; /* 패딩이 너비에 포함되도록 */
    display: flex;
    flex-direction: column;
    padding: 20px;
    background-color: #f8f8f8;
    min-height: 100vh;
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
    background-color: #f5f5f5; /* 전체 연한 회색 배경 */
    padding: 4px;
    border-radius: 12px; /* 전체 둥근 테두리 */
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
    border: 2px solid #ddd;
    border-radius: 10px;
    background-color: #f8f8f8;
    cursor: pointer;
    font-size: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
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
    width: 100%
    height: 200px;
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