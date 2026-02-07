import styled from "styled-components";

const S = {};

S.Wrap = styled.div`
  width: 100%;
  position: relative;
  min-height: 100vh;
  background: #fff;
  overflow: hidden;
`;
S.WrapInner = styled.div`
  width: 100%;

`;
/* 배경 원 */
S.BgCirclePurple = styled.div`
  position: absolute;
  top: -120px;
  right: -120px;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(183, 169, 255, 0.3) 0%,
    rgba(183, 169, 255, 0) 70%
  );
  z-index: 0;
`;

S.BgCircleMint = styled.div`
  position: absolute;
  top: 260px;
  left: -140px;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(184, 241, 229, 0.3) 0%,
    rgba(184, 241, 229, 0) 70%
  );
  z-index: 0;
`;

/* 헤더 */
S.Header = styled.div`

  h1 {
    text-align: center;
    font-size: 26px;
    font-weight: 700;
    margin-bottom: 8px;
  }

  p {
    text-align: center;
    font-size: 14px;
  }
`;

S.Tab = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 16px;

  button {
    padding: 8px 16px;
    border-radius: 999px;
    background: #fff;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
    font-size: 13px;
    transition: all 0.2s ease;
    &.on {
      background: #000;
      color: #fff;
      border-color: #fff;
      font-weight: 600;
    }
  }
`;

/* 설명 */
S.Desc = styled.div`
  padding: 0 20px 30px;

  h2 {
    font-weight: 800;
    font-size: 16px;
    margin-bottom: 10px;
  }

  p {
    font-size: 13px;
    line-height: 1.7;
    color: #333333;
  }
`;

/* 카드 */
S.CardGrid = styled.div`
position: relative;
z-index: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
`;
S.CardWrap = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  strong {
    display: block;
    font-size: 14px;
    margin-bottom: 4px;
  }

  span {
    font-size: 12px;
    color: #666;
  }
`;

S.Card = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #fff;
  color: #000;
  border-radius: 16px;
  padding: 15px;
  text-align: center;
  border: 1px solid #eee;

  img {
    width: 56px;
  }


`;


/* 약 없을 때 */
S.Guide = styled.div`
  margin: 0 20px;
  padding: 20px;
  border-radius: 16px;

  li {
    font-size: 14px;
    line-height: 1.7;
  }
`;

/* 하단 버튼 */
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
  img{
    width: 16px;
  }
`;

S.CartIcon = styled.div`
  position: absolute;
  bottom: 55px;
  right: 10px;

  width: 15px;
  height: 15px;
  cursor: pointer;
  z-index: 5;

  background: ${({ $added }) =>
      $added
        ? `url("/assets/img/cart-list-filled.png")`
        : `url("/assets/img/cart-list.png")`}
    no-repeat center / contain;

  transition: transform 0.15s ease, opacity 0.15s ease;

  &:hover {
    transform: scale(1.15);
    opacity: 0.9;
  }
`;

S.SupplementList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  margin-bottom: 120px;
`;

S.SupplementCard = styled.div`
  background: #fff;
  border-radius: 20px;
  padding: 20px;
`;

S.Top = styled.div`
  display: flex;
  gap: 14px;
  margin-bottom: 16px;

  h3 {
    font-size: 16px;
    font-weight: 700;
  }

  p {
    font-size: 13px;
    color: #666;
  }
`;

S.Thumb = styled.div`
  position: relative;
  width: 64px;
  height: 64px;
  border-radius: 14px;
  background: #f5f5f5;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

S.Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
`;

S.Col = styled.div`
  h4 {
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 8px;
  }

  li {
    font-size: 13px;
    color: #444;
    line-height: 1.6;
  }
`;

S.Footer = styled.div`
  margin-top: 16px;
  font-size: 13px;

  .warn {
    margin-top: 6px;
    color: #d32f2f;
    font-weight: 600;
  }
`;


export default S;
