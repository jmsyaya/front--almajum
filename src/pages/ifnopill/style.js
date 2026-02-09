import styled from "styled-components";

const S = {};

S.Wrap = styled.div`
  background: url("/assets/img/list_bg.png") no-repeat center / cover;
  min-height: 100vh;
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
  margin-top: 24px;
  display: flex;
  justify-content: center;
  gap: 10px;

  button {
    padding: 10px 18px;
    border-radius: 999px;
    border: none;
    background: #f2f2f2;
    font-size: 13px;

    &.on {
      background: #000;
      color: #fff;
    }
  }
`;

S.SectionTitle = styled.div`
  padding: 0 20px;
  margin: 30px 0 20px;
  text-align: center;

  h2 {
    font-size: 16px;
    font-weight: 700;
  }
`;

S.GuideCard = styled.div`
  margin: 20px;
  padding: 20px;
  border-radius: 16px;
  background: #fff;

  h3 {
    font-size: 15px;
    font-weight: 700;
    margin-bottom: 8px;
  }

  ul {
    padding-left: 18px;
    font-size: 14px;
    line-height: 1.6;
  }
`;

S.Warn = styled.p`
  margin-top: 8px;
  font-size: 13px;
  color: #d17a00;
`;

S.Danger = styled.div`
  margin: 30px 20px 0;
  padding: 16px;
  border-radius: 12px;
  background: #f9f9f9;
  font-size: 14px;
`;

export default S;
