import styled from "styled-components";

const S = {};

S.MainContent = styled.main`
  flex: 1;
  padding: 0 12px;
  overflow: auto;
`;

S.MainHero = styled.section`
  height: 600px;
  width: 100%;
  background: url("/assets/img/main-intro-bg1.png") no-repeat center / cover;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  padding: 0 16px;
`;

S.SearchBox = styled.div`
  width: 100%;
  max-width: 420px;
  background: #fff;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

S.IconGroup = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 8px;

  span {
    font-size: 20px;
  }
`;

S.SearchInput = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 8px 12px;

  input {
    flex: 1;
    border: none;
    outline: none;
    font-size: 14px;
  }

  button {
    all: unset;
    cursor: pointer;
    font-size: 16px;
    color: #555;
  }
`;

S.ExampleList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  div {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    justify-content: center;
  }

  span {
    font-size: 12px;
    padding: 6px 10px;
    background: rgba(255, 255, 255, 0.8);
    border-radius: 20px;
  }
`;

S.HelperText = styled.p`
  font-size: 12px;
  color: #fff;
  opacity: 0.9;
`;

export default S;
