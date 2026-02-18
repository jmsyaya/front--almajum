import styled from "styled-components";

const S = {};

S.Wrap = styled.div`
  width: 500px;
  overflow: hidden;
  background: url("/assets/img/list_bg.png") no-repeat center / cover;
`;

S.Section = styled.section`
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

S.Grid = styled.div`
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
`;

S.Card = styled.article`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  padding: 16px;
  border-radius: 18px;
  border: 1px solid #eee;
  background: #fff;
  height: 280px;
`;

S.BestBadge = styled.div`
  position: absolute;
  top: 10px;
  left: 10px;
  width: 28px;
  height: 28px;
  background: url("/assets/img/best.png") no-repeat center / contain;
`;

S.CartIcon = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  width: 22px;
  height: 22px;
  cursor: pointer;
  z-index: 8;

  background: ${({ $added }) =>
      $added
        ? `url("/assets/img/cart-list-filled.png")`
        : `url("/assets/img/cart-list.png")`}
    no-repeat center / contain;

  transition: transform 0.15s ease;

  &:hover {
    transform: scale(1.05);
  }
`;




S.ImageWrap = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 12px;
  position: relative;
  z-index: 1;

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
  margin: 2px 0 6px;

`;

S.Count = styled.p`
display: flex;
align-items: center;
gap: 10px;
  font-size: 12px;
  color: #bbb;
  img{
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
  font-weight: 500;

  background: ${({ $pink }) => ($pink ? "#F4D7D5" : "#2E3A60")};
  color: ${({ $pink }) => ($pink ? "#333333" : "#fff")};
`;

export default S;