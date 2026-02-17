import styled from "styled-components";

const S = {};

S.MainHero = styled.section`
  position: relative;
  height: 600px;
  width: 500px;
  width: 100%;
  background: url("/assets/img/main-intro-bg1.png") no-repeat center / cover;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 24px;
  padding: 0 16px;
  padding-top: 140px;

  .main-text {
    max-width: 430px;
    width: 100%;
    margin: 0 auto;
    font-size: ${({ theme }) => theme.FONT_SIZE.main};
    font-weight: 700;
    line-height: 1.2;
    color: #fff;
  }
`;
/* Apple 스타일 투명(프로스트 글래스) 바 */
S.SelfTest = styled.div`
  width: 100%;
  position: absolute;
  bottom: 0;
  left: 0;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  color: #fff;
  padding: 14px 16px;

  .inner {
    max-width: 430px;
    width: 100%;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: -0.02em;
  }
  i {
    width: 100%;
    opacity: 0.95;
  }
  a {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 270px;
  }
  span {
    width: fit-content;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 25px;
    color: #1d1d1f;
    padding: 10px 24px;
    font-weight: 600;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    transition:
      background-color 0.25s ease,
      transform 0.2s ease,
      box-shadow 0.25s ease;
  }

  span:hover {
    background: #fff;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
    transform: translateY(-1px);
  }
`;

S.SearchBox = styled.div`
  width: 100%;
  margin: 0;
  max-width: 430px;
  background: #fff;
  border-radius: 25px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3px 25px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  position: relative;
  left: 50%;
  transform: translateX(-50%);
`;

S.IconGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  margin-right: 20px;
  span {
    font-size: 20px;
  }
  span img {
    width: 20px;
    height: 20px;
    object-fit: contain;
  }
`;

S.SearchInput = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  border-radius: 12px;
  padding: 8px 12px;

  input {
    flex: 1;
    border: none;
    outline: none;
    font-size: 19px;
    font-weight: 700;
    font-family: "paperlogy";
  }

  button {
    all: unset;
    cursor: pointer;
    font-size: 16px;
    color: #c4c8ce;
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
    width: 85px;
    font-size: 14px;
    padding: 6px 10px;
    background: rgba(244, 215, 213, 0.6);
    border-radius: 25px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }
`;

export default S;
