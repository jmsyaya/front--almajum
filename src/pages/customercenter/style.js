import styled from "styled-components";
import {
  flexBeetweenRow,
  flexCenter,
  flexCenterRow,
  h6Medium,
  h7Medium,
  pRegular,
} from "../../styles/common";

const S = {};

S.Page = styled.div`
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 14px 16px 28px;
`;

S.TopRow = styled.div`
  ${flexBeetweenRow};
  gap: 12px;
  margin: 8px 0 14px;
`;

S.TabGroup = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  width: 230px;
`;

S.TabButton = styled.button`
  height: 34px;
  border-radius: 999px;
  background: ${({ theme }) => theme.PALLETE.background["white"]};
  border: 1px solid
    ${({ theme, $active }) =>
      $active ? theme.PALLETE.error : theme.PALLETE.gray["100"]};
  color: ${({ theme, $active }) =>
    $active ? theme.PALLETE.error : theme.PALLETE.black["main"]};
  cursor: pointer;
  ${h7Medium};
`;

S.FaqButton = styled.button`
  height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  border: 0;
  cursor: pointer;
  background: ${({ theme }) => theme.PALLETE.secondary};
  color: ${({ theme }) => theme.PALLETE.white};
  ${h7Medium};
`;

S.Form = styled.form`
  width: 100%;
`;

S.Field = styled.div`
  margin-bottom: 14px;
`;

S.Label = styled.div`
  ${h7Medium};
  color: ${({ theme }) => theme.PALLETE.black["main"]};
  margin-bottom: 8px;
`;

const baseControl = `
  width: 100%;
  height: 42px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid var(--cc-border);
  background: #fff;
  outline: none;
  ${pRegular};
  &::placeholder {
    color: ${({ theme }) => theme.PALLETE.gray["300"]};
  }
`;

S.Select = styled.select`
  --cc-border: ${({ theme, $hasError }) =>
    $hasError ? theme.PALLETE.error : theme.PALLETE.gray["100"]};
  ${baseControl}
`;

S.Input = styled.input`
  --cc-border: ${({ theme, $hasError }) =>
    $hasError ? theme.PALLETE.error : theme.PALLETE.gray["100"]};
  ${baseControl}
`;

S.Row = styled.div`
  ${flexCenterRow};
  gap: 8px;
`;

S.At = styled.span`
  ${h6Medium};
  color: ${({ theme }) => theme.PALLETE.gray["300"]};
`;

S.EmailLeft = styled.input`
  --cc-border: ${({ theme, $hasError }) =>
    $hasError ? theme.PALLETE.error : theme.PALLETE.gray["100"]};
  ${baseControl}
  width: 48%;
`;

S.EmailRight = styled.input`
  --cc-border: ${({ theme, $hasError }) =>
    $hasError ? theme.PALLETE.error : theme.PALLETE.gray["100"]};
  ${baseControl}
  width: 48%;
`;

S.Textarea = styled.textarea`
  --cc-border: ${({ theme, $hasError }) =>
    $hasError ? theme.PALLETE.error : theme.PALLETE.gray["100"]};
  width: 100%;
  min-height: 260px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid var(--cc-border);
  background: #fff;
  outline: none;
  resize: none;
  ${pRegular};
  &::placeholder {
    color: ${({ theme }) => theme.PALLETE.gray["300"]};
  }
`;

S.Error = styled.div`
  margin-top: 6px;
  ${h7Medium};
  color: ${({ theme }) => theme.PALLETE.error};
`;

S.FileRow = styled.div`
  ${flexCenterRow};
  gap: 10px;
`;

S.FileButton = styled.button`
  height: 36px;
  padding: 0 14px;
  border-radius: 999px;
  border: 0;
  cursor: pointer;
  background: ${({ theme }) => theme.PALLETE.secondary};
  color: ${({ theme }) => theme.PALLETE.white};
  ${h7Medium};
`;

S.FileName = styled.div`
  flex: 1;
  min-width: 0;
  ${h7Medium};
  color: ${({ theme }) => theme.PALLETE.gray["300"]};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

S.Helper = styled.div`
  margin-top: 6px;
  ${h7Medium};
  color: ${({ theme }) => theme.PALLETE.gray["300"]};
`;

S.ActionRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 10px;
`;

S.PrimaryButton = styled.button`
  height: 40px;
  border-radius: 999px;
  border: 0;
  cursor: pointer;
  background: ${({ theme }) => theme.PALLETE.black["main"]};
  color: ${({ theme }) => theme.PALLETE.white};
  ${h7Medium};
`;

S.SecondaryButton = styled.button`
  height: 40px;
  border-radius: 999px;
  border: 0;
  cursor: pointer;
  background: ${({ theme }) => theme.PALLETE.black["main"]};
  color: ${({ theme }) => theme.PALLETE.white};
  ${h7Medium};
`;

// --- 문의 내역 탭(간단 골격) ---
S.ListWrap = styled.div``;

S.FilterRow = styled.div`
  ${flexBeetweenRow};
  gap: 12px;
  margin: 6px 0 12px;
`;

S.Chips = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

S.ChipButton = styled.button`
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  cursor: pointer;
  border: 1px solid
    ${({ theme, $active }) =>
      $active ? theme.PALLETE.black["main"] : theme.PALLETE.gray["100"]};
  background: ${({ theme, $active }) =>
    $active ? theme.PALLETE.black["main"] : theme.PALLETE.background["white"]};
  color: ${({ theme, $active }) =>
    $active ? theme.PALLETE.white : theme.PALLETE.black["main"]};
  ${h7Medium};
`;

S.SearchButton = styled.button`
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  border: 0;
  cursor: pointer;
  background: ${({ theme }) => theme.PALLETE.secondary};
  color: ${({ theme }) => theme.PALLETE.white};
  ${h7Medium};
`;

S.Table = styled.div`
  border-top: 1px solid ${({ theme }) => theme.PALLETE.gray["100"]};
`;

S.TableHead = styled.div`
  display: grid;
  grid-template-columns: 88px 84px 1fr 70px;
  gap: 10px;
  padding: 10px 4px;
  ${h7Medium};
  color: ${({ theme }) => theme.PALLETE.gray["300"]};
  border-bottom: 1px solid ${({ theme }) => theme.PALLETE.gray["100"]};
`;

S.Empty = styled.div`
  padding: 24px 4px;
  ${flexCenter};
  ${h6Medium};
  color: ${({ theme }) => theme.PALLETE.gray["300"]};
`;

export default S;