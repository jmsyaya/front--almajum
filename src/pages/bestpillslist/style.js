import styled from "styled-components";

const S = {};

S.Wrap = styled.div`
  background: url("/assets/img/list_bg.png") no-repeat center / cover;
`;

S.Section = styled.section`
  position: relative;
  max-width: 430px;
  margin: 0 auto;
`;

S.Title = styled.h2`
  font-size: 22px;
  font-weight: 700;
  text-align: center;
`;

S.Desc = styled.p`
  margin-top: 6px;
  font-size: 14px;
  color: #666;
  text-align: center;
`;

S.SortTabs = styled.div`
  margin: 20px 0;
  display: flex;
  justify-content: center;
  gap: 10px;

  button {
    padding: 6px 14px;
    border-radius: 999px;
    border: 1px solid #ddd;
    background: #fff;
    font-size: 13px;
    cursor: pointer;

    &.on {
      background: #2e3a60;
      color: #fff;
      border-color: #2e3a60;
    }
  }
`;

S.List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

S.Card = styled.article`
  padding: 25px;
  border-radius: 18px;
  border: 1px solid #eee;
  background: #fff;
  position: relative;
`;

S.BestBadge = styled.div`
  position: absolute;
  top: 25px;
  left: 25px;
  width: 28px;
  height: 28px;
  background: url("/assets/img/best.png") no-repeat center / contain;
`;

S.ImageWrap = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 12px;

  img {
    max-width: 90px;
  }
`;

S.Brand = styled.p`
  font-size: 12px;
  color: #999;
`;

S.Name = styled.h3`
  font-size: 15px;
  font-weight: 700;
`;

S.Price = styled.p`
  font-size: 14px;
  font-weight: 700;
`;

S.Count = styled.p`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: #bbb;

  img {
    width: 20px;
    height: 20px;
  }
`;

S.BadgeWrap = styled.div`
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

S.Badge = styled.span`
  width: fit-content;
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
  background: ${({ $pink }) => ($pink ? "#F4D7D5" : "#2E3A60")};
  color: ${({ $pink }) => ($pink ? "#333" : "#fff")};
`;

S.CartIcon = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  width: 22px;
  height: 22px;
  cursor: pointer;
  z-index: 9;
  

  background: ${({ $added }) =>
      $added
        ? `url("/assets/img/cart-list-filled.png")`
        : `url("/assets/img/cart-list.png")`}
    no-repeat center / contain;
`;
S.LiverGauge = styled.div`
  position: absolute;
  right: 14px;
  bottom: 14px;

  display: flex;
  align-items: flex-end;
  gap: 6px;

  font-size: 11px;
  color: #666;
`;

/* 게이지 바 외곽 */
S.GaugeBar = styled.div`
  width: 10px;
  height:130px;
  background: #eee;
  border-radius: 4px;
  overflow: hidden;

  display: flex;
  align-items: flex-end;
`;

/* 실제 채워지는 게이지 */
S.GaugeFill = styled.div`
  width: 100%;
  border-radius: 4px;
  transition: height 0.3s ease;

  background: ${({ $risk }) => {
    if ($risk <= 30) return "#4CAF50"; // 안전
    if ($risk <= 60) return "#FFC107"; // 주의
    return "#F44336"; // 위험
  }};
`;

S.BackButton = styled.button`
  position: absolute;
  top: 20px;
  left: 20px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;

  img {
    width: auto;
    height: 20px;
    object-fit: contain;
  }
`;


export default S;
