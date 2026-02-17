import styled from "styled-components";

const S = {};

S.Wrap = styled.div`
  position: relative;
  background: #fff;
  min-height: 100vh;
  overflow: hidden;
`;
S.WrapInner = styled.div`
  width: 100%;
`;
S.CartIcon = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  width: 22px;
  height: 22px;
  cursor: pointer;
  z-index: 20;

  background: ${({ $added }) =>
      $added
        ? `url("/assets/img/cart-list-filled.png")`
        : `url("/assets/img/cart-list.png")`}
    no-repeat center / contain;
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

S.BackButton = styled.button`
  position: absolute;
  top: 80px;
  left: 50px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 10;

  img {
    width: auto;
    height: 20px;
    object-fit: contain;
  }
`;

/* 카드 */
S.Card = styled.div`
  position: relative;
  z-index: 2;
  max-width: 180px;
  margin: 0 auto 40px;
  padding: 15px;
  border-radius: 20px;
  background: #fff;
  text-align: center;
  border: 1px solid #eee;
`;

S.ImageWrap = styled.div`
  width: 120px;
  height: 120px;
  margin: 0 auto 14px;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

S.Brand = styled.p`
  font-size: 12px;
  color: #888;
`;

S.Name = styled.h2`
  font-size: 18px;
  margin: 6px 0 16px;
`;

/* 간수치 */
S.Liver = styled.div`
  span {
    font-size: 12px;
    color: #666;
  }
`;

S.Gauge = styled.div`
  width: 100%;
  height: 6px;
  background: #eee;
  border-radius: 10px;
  margin: 6px 0;
  overflow: hidden;
`;

S.GaugeFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #6adfbc, #6bc5ff);
`;

S.GaugeText = styled.p`
  font-size: 12px;
  color: #000;
`;
S.description = styled.p`
  font-size: 14px;
  color: #000;
`;
/* 설명 */
S.InfoSection = styled.section`
  position: relative;
  z-index: 1;
  max-width: 600px;
  margin: 0 auto 60px;
  h4 {
    font-weight: 600;
  }
  h3 {
    font-size: 18px;
    margin-bottom: 12px;
  }

  p {
    font-size: 14px;
    color: #555;
    line-height: 1.6;
    margin-bottom: 14px;
  }

  ul {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
  }
`;

/* 지도 */
S.MapSection = styled.section`
  max-width: 600px;
  margin: 0 auto;

  h3 {
    font-size: 18px;
    margin-bottom: 12px;
  }
`;

S.MapGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 16px;
  align-items: center;
`;

S.MapLeft = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;

  .guide {
    font-size: 15px;
    font-weight: 600;
    line-height: 1.4;
  }

  .hint {
    font-size: 12px;
    color: #888;
  }
`;
S.Arrow = styled.div`
  width: fit-content;
  color: #222;

  svg {
    display: block;
  }
`;
S.MapBox = styled.div`
  height: 220px;
  border-radius: 14px;
  background: #f1f1f1;
  overflow: hidden;

  display: flex;
  align-items: center;
  justify-content: center;

  iframe {
    width: 100%;
    height: 100%;
    border: 0;
  }
`;

export default S;
