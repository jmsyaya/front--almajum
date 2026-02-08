import styled from "styled-components";

const S = {};

S.Wrap = styled.div`
  background: url("/assets/img/list_bg.png") no-repeat center / cover;
`;

S.Inner = styled.div`
  max-width: 420px;
  margin: 0 auto;
`;

S.TitleArea = styled.div`
  text-align: center;
  margin-bottom: 40px;

  h1 {
    font-size: 22px;
    font-weight: 700;
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    color: #666;
  }
`;

S.Tab = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 24px;

  button {
    padding: 10px 16px;
    border-radius: 20px;
    border: none;
    background: #f2f2f2;
    font-size: 13px;
    color: #777;
    cursor: pointer;
  }

  .on {
    background: #000;
    color: #fff;
  }
`;

S.SectionTitle = styled.h2`
  font-size: 18px;
  font-weight: 700;
  margin: 40px 0 16px;
`;

S.Card = styled.div`
  border-radius: 20px;
  padding: 20px;
`;

S.CardTop = styled.div`
  display: flex;
  gap: 14px;
`;

S.Thumb = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 12px;
  background: #fff;
  border: 2px solid rgba(0, 0, 0, 0.05);
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  strong {
    display: block;
    font-size: 15px;
    margin-bottom: 4px;
  }

  span {
    font-size: 12px;
    color: #999;
  }
  title {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
`;

S.Desc = styled.div`
  strong {
    font-weight: 700;
  }
  span {
    font-size: 1;
    color: rgba(0, 0, 0, 0.4);
  }
  p {
    margin-top: 8px;
    font-size: 13px;
    line-height: 1.5;
    color: #555;
  }
`;

S.InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;

  h4 {
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 8px;
  }

  ul {
    li {
      font-size: 13px;
      margin-bottom: 6px;
      position: relative;
      padding-left: 18px;
      display: flex;
      align-items: center;

      &::before {
        content: "";
        width: 12px;
        height: 12px;
        background: url("/assets/img/result-check.png") no-repeat center / contain;
        position: absolute;
        left: 0;
      }
    }
  }
`;

S.Caution = styled.div`
  font-size: 13px;
  color: #555;

  p {
    font-weight: 700;
    margin-bottom: 4px;
  }

  em {
    display: block;
    margin-top: 4px;
    color: #ff9800;
    font-style: normal;
  }
`;
S.BottomButton = styled.button`
  width: calc(100% - 40px);
  margin: 0 auto;
  max-width: 420px;
  height: 56px;
  border-radius: 18px;
  border: none;
  background: #000;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  img {
    width: 16px;
  }
`;

export default S;
