import styled from "styled-components";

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
  AddTimeBtn: styled.button`
    position: absolute;
    top: 28%;
    right: 10px;
    width: 40px;
    height: 40px;
    border: 1px solid #ddd;
    border-radius: 10px;
    background-color: #ffffff;
    cursor: pointer;
    font-size: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #888; /* 기호 색상도 살짝 연하게 */
    transition: all 0.2s ease-in-out;

    &:hover {
      background-color: #f3f3f3; 
      border-color: #ddd; /* 테두리만 살짝 진해지도록 */
      color: #333; /* 마우스 올렸을 때 기호만 또렷하게 */
    }
    
    &:active {
      background-color: #ebebeb;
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
    width: 100%;
    min-height: 60px;
    height: 67%;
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
  EmptyTimerWrapper: styled.div`
    width: 100px;
    color: #828282;
    font-size: 13px;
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
    transform: ${(props) => (props.isOpen ? "rotate(180deg)" : "rotate(0deg)")};
  `,

  LeftWrapper: styled.div`
    display: flex;
    flex-direction: column;
    width: 100px;
  `,

  TimeWrapper: styled.div`
    width: 100px;
    padding: 10px;
  `,

  TimeInput: styled.input`
    width: 100%;
    font-size: 11px;
    padding: 3px;
    border-radius: 6px;
    border: solid 1px #ddd;
  `,

  TimeGrid: styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 6px;
  `,

  AlarmWrapper: styled.div`
    display: flex;
    align-items: center;
    gap: 4px;
  `,

  RemoveTimeBtn: styled.button`
    border: none;
    background-color: inherit;
    color: #ff4d4f;
    cursor: pointer;
    font-size: 16px;
    padding: 0 2px 0 0;
  `,
  WarningTab: styled.div`
    background-color: #fffef4;
    border: 1px solid #ffeacc;
    border-radius: 12px;
    padding: 12px;
    margin: 10px 0 20px 0;
  `,

  WarningHeader: styled.div`
    font-weight: bold;
    color: #ff6200;
    font-size: 16px;
    margin-bottom: 8px;
  `,

  WarningList: styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
  `,

  WarningItem: styled.ul`
    font-size: 14px;
    color: #333;
    line-height: 1.4;
    padding-left: 8px;
  `,

  WarningMoreBtn: styled.button`
    background: none;
    border: none;
    color: #666;
    font-size: 0.8rem;
    margin-top: 8px;
    cursor: pointer;
    width: 100%;
    text-align: center;
  `,
};
