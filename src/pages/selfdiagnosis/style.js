import styled from "styled-components";
import { flexCenter } from "../../styles/common";

const S = [];

S.Div = styled.div`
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
  width: 74px;
  height: 48px;
  border-radius: 80px;
  padding: 0;
  font-size: 17px;
  background-color: ${({$active}) => ($active ? "#000000d6" : "#fff")};
  color: ${({$active}) => ($active ? "#fff":"#000000d6") };
  &:hover {
    background-color: ${({$active}) => ($active ? "#000000d6" : "#c7c7c7")};;
  };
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
S.H2Search = styled.h2`
  font-size: ${({ theme }) => theme.FONT_SIZE["h2"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h2"]};
  font-weight: 600;
  margin: 15px 0 10px 20px;
`;
S.H2 = styled.h2`
  font-size: ${({ theme }) => theme.FONT_SIZE["h2"]};
  line-height: ${({ theme }) => theme.FONT_LINE["h2"]};
  font-weight: 700;
  margin: 15px 0 10px 40px;
  `;
S.SearchInput = styled.input`
  width: 378px;
  border: none;
  border-bottom: solid 1px rgba(0, 0, 0, 0.1);
  margin-left: 18px;
  font-size: 19px;
  color: ${({ theme }) => theme.PALLETE.gray["300"]};
  padding-bottom: 5px;
  &::placeholder {
    font-size: 19px;
    color: ${({ theme }) => theme.PALLETE.gray["300"]};
  }
  &:focus {
    outline: none;
    border-bottom: solid 1px rgba(0, 0, 0, 1);
  }
  `;
S.ListWrapper = styled.div`
${flexCenter}
flex-wrap: wrap;
gap: 13px;
`;

S.SymptomsButton = styled.button`
  width: 128px;
  height: 40px;
  border-radius: 20px;
  border: solid 1px ${({ theme }) => theme.PALLETE.gray["100"]};
  font-size:17px;
  background-color: ${({$active}) => ($active ? "#000000d6" : "#fff")};
  color: ${({$active}) => ($active ? "#fff":"#000000d6") };
  &:hover {
    background-color: ${({$active}) => ($active ? "#000000d6" : "#c7c7c7")};;
  };
  `;
  
S.MoreButton = styled.button`
  width: 108px;
  height: 38px;
  border-radius: 20px;
  border: solid 1px ${({ theme }) => theme.PALLETE.gray["100"]};
  font-size:17px;
  background-color: ${({$active}) => ($active ? "#485990ff" : "#2E3A60")};
  color: ${({$active}) => ($active ? "#fff":"#ffffffff") };
  &:hover {
    background-color: #6f6f6f;
  }
  `;

S.MoreButton = styled.button`
  width: 108px;
  height: 38px;
  border-radius: 20px;
  border: solid 1px ${({ theme }) => theme.PALLETE.gray["100"]};
  font-size:17px;
  background-color:${({ theme }) => theme.PALLETE["secondary"]};
  color: #fff;
  &:hover {
    background-color: #576caf;
  };
`;
  
  export default S;
  