import styled from 'styled-components';

export const S = {
  Container: styled.div`
    width: 100%;
    max-width: 500px;
    margin: 0 auto;
    background-color: white;
    min-height: 100vh;
    padding: 20px;
    box-sizing: border-box;
    font-family: 'Noto Sans KR', sans-serif;
    border: 1px solid #eee;
  `, 

  Header: styled.div`
    display: flex;
    justify-content: flex-end;
    margin-bottom: 20px;
  `,

  Logo: styled.div`
    width: 80px;
    height: 40px;
    background-color: #808080;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    font-size: 14px;
  `,

  Title: styled.h1`
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 20px;
    color: #000;
    text-align: left;
  `,

  SearchBarWrapper: styled.div`
    display: flex;
    align-items: center;
    border-bottom: 2px solid #eee;
    padding-bottom: 10px;
    margin-bottom: 20px;
  `,

  SearchIcon: styled.span`
    margin-right: 10px;
    color: #aaa;
    font-size: 18px;
    display: flex;
    align-items: center;
    
    svg {
      width: 20px;
      height: 20px;
      fill: #aaa;
    }
  `,

  SearchInput: styled.input`
    border: none;
    outline: none;
    font-size: 16px;
    width: 100%;
    &::placeholder {
      color: #aaa;
    }
  `,

  TabContainer: styled.div`
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
  `,

  TabItem: styled.div`
    padding: 10px 5px;
    cursor: pointer;
    font-size: 16px;
    font-weight: ${props => (props.active ? 'bold' : 'normal')};
    color: #000;
    border-bottom: ${props => (props.active ? '2px solid #000' : '2px solid transparent')};
    flex: 1;
    text-align: center;
  `,

  ListContainer: styled.div`
    display: flex;
    flex-direction: column;
  `,

  ListItem: styled.div`
    display: flex;
    align-items: center;
    padding: 20px 0;
    border-bottom: 1px solid #f0f0f0;
    cursor: pointer;
  `,

  QMark: styled.span`
    font-size: 18px;
    color: #888;
    margin-right: 15px;
    font-weight: 500;
  `,

  QuestionText: styled.span`
    font-size: 16px;
    color: #888;
    letter-spacing: -0.5px;
  `,

  //답변
  AnswerBox: styled.div`
    background-color: #F3F3F3;
    padding: 20px;
    display: flex;
    align-items: flex-start;
    width: 100%;
    box-sizing: border-box;
  `,

  AMark: styled.span`
    font-size: 18px;
    color: #888;
    margin-right: 15px;
    font-weight: 500;
  `,

  AnswerText: styled.span`
    font-size: 16px;
    color: #888;
    line-height: 1.5;

    word-break: break-all;
    white-space: normal;
    flex: 1;
  `,

  FaqItem: styled.div`
    display: flex;
    flex-direction: column;
  `
};
