import styled from "styled-components";
import { flexCenter } from "../../styles/common";

const S = [];

S.Div = styled.div`
padding-top: 50px;
  height: 1200px;
  background-color: ${({ theme }) => theme.PALLETE.background["main"]};
  overflow: hidden;
`;

S.SearchThemeDiv = styled.div`
  display: flex;
  width: 158px;
  height: 48px;
  gap: 10px;
  margin: 60px 0 40px 40px; // 상 우 하 좌
`;

S.ThemeButton = styled.button`
  width: 70px;
  height: 40px;
  border-radius: 80px;
  padding: 0;
  font-size: 17px;
  border: solid 2px ${({ $active }) => ($active ? "#2e3754" : "#")};
  background-color: ${({ $active }) => ($active ? "#2e3754" : "#fff")};
  color: ${({ $active }) => ($active ? "#fff" : "#2e3754")};
  &:hover {
    background-color: ${({ $active }) => ($active ? "" : "#828282")};
    color: ${({ $active }) => ($active ? "" : "#fff")};
  }
`;

S.SearchWrapper = styled.div`
  ${flexCenter}
  margin-bottom: 30px;
`;

S.SearchDiv = styled.div`
  width: 418px;
  height: 100px;
  border: solid 1px ${({ theme }) => theme.PALLETE.gray["100"]};
  border-radius: 20px;
  background-color: #fff;
`;

S.H3Search = styled.h3`
  font-size: 21px;
  line-height: 30px;
  font-weight: 600;
  margin: 15px 0 10px 20px;
`;

S.H2 = styled.h2`
  font-size: 21px;
  line-height: ${({ theme }) => theme.FONT_LINE["h2"]};
  font-weight: 700;
  margin: 15px 0 10px 45px;
`;

S.SearchInput = styled.input`
  width: 378px;
  border: none;
  border-bottom: solid 1px rgba(0, 0, 0, 0.1);
  margin-left: 18px;
  font-size: 17px;
  color: ${({ theme }) => theme.PALLETE.gray["300"]};
  padding-bottom: 5px;
  &::placeholder {
    font-size: 17px;
    color: ${({ theme }) => theme.PALLETE.gray["300"]};
  }
  &:focus {
    outline: none;
  }
`;

S.ListWrapper = styled.div`
  ${flexCenter}
  flex-wrap: wrap;
  gap: 13px;

  overflow: hidden;
  transition: max-height 0.3s ease-in-out;
  max-height: ${({$active})=>$active ? "200px" : "100px"}
`;

S.SymptomsButton = styled.button`
  width: 128px;
  height: 40px;
  border-radius: 20px;
  border: solid 1px ${({ theme }) => theme.PALLETE.gray["100"]};
  font-size: 17px;
  background-color: ${({ $active }) => ($active ? "#2e3754" : "#fff")};
  color: ${({ $active }) => ($active ? "#fff" : "#2e3754")};
  &:hover {
    background-color: ${({ $active }) => ($active ? "#2e3754" : "#c7c7c7")};
  }
`;

S.MoreButtonWrapper = styled.div`
  ${flexCenter}
  width:100%;
`;

S.MoreButton = styled.button`
  font-size: 22px;
  background-color: inherit;
  color: #595959;
  transition: transform 0.3s ease;
  transform: ${({ $active }) => ($active ? "rotate(180deg)" : "rotate(0deg)")};
`;

export default S;
