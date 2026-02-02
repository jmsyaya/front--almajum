import styled from 'styled-components';

export const S = {
  Container: styled.div`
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
  `,
  AddTimeBtn: styled.button`
  position: absolute;
  top: 22px;
  right: 10px;
    width: 46px;
    height: 46px;
    border: 1px solid #ddd;
    border-radius: 10px;
    background-color: #ffffff;
    cursor: pointer;
    font-size: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    :hover{
       background-color: #767676;
    }
  `,
  
  Grid: styled.div`
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  `,
  //
  TimerItemCard: styled.div`
  position: relative;
  display: flex;
    border: 1px solid #eee;
    border-radius: 10px;
    overflow: hidden;
    background-color: "#fff";
  `,
  ImageBox: styled.div`
  width: 100px;
    height: 60px;
    background-color: #e5e7eb;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 12px;
    color: #4b5563;
  `,
  ItemInfo: styled.div`
  margin-left: 3px;
    font-size: 13px;
    font-weight: 500;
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