import styled from "styled-components";
import {
  flexBeetweenRow,
  flexCenterColumn,
  flexCenterRow,
  h5Medium,
  h6Medium,
  h7Medium,
  pRegular,
} from "../../styles/common";

/** page frame */
export const Page = styled.div`
  width: 100%;/* 260224 추가 */
  max-width: 480px; /* 모바일 프레임 대응 */
  margin: 0 auto;
  /* padding: 18px 16px 40px; */ /* 260224 제거 */

  padding-top: 80px;    /* 헤더 높이 */ /* 260224 추가 */
  padding-bottom: 40px; /* 하단 고정 푸터 높이 */ /* 260224 추가 */
`;

/** greeting */
export const Greeting = styled.div`
  ${flexBeetweenRow};
  gap: 12px;
  align-items: center;
  margin: 10px 0 24px; /* 260224 */
`;

export const GreetingLeft = styled.div`
  ${flexCenterRow};
  gap: 12px;
  min-width: 0;
`;

export const Avatar = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${({ theme }) => theme.PALLETE.gray["100"]};
  flex: 0 0 auto;
`;

export const GreetingText = styled.div`
  min-width: 0;

  .hello {
    ${h6Medium};
    color: ${({ theme }) => theme.PALLETE.black["main"]};
  }

  .email {
    ${h7Medium};
    color: ${({ theme }) => theme.PALLETE.gray["300"]};
    margin-top: 4px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

/** menu card (2x2) */
export const MenuCard = styled.div`
  width: 100%;
  background: ${({ theme }) => theme.PALLETE.primary["main"]};
  border-radius: 18px;
  padding: 18px 14px;
  border: 1px solid ${({ theme }) => theme.PALLETE.gray["100"]};
`;

export const MenuGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
`;

export const MenuItem = styled.button`
  border: 0;
  background: transparent;
  padding: 18px 10px;
  cursor: pointer;

  ${flexCenterColumn};
  gap: 10px;

  /* divider */
  position: relative;

/*
  &:nth-child(1),
  &:nth-child(2) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  }
*/ /* 260224 제거 */

  &:nth-child(1),
  &:nth-child(3) {
    border-right: 1px solid rgba(0, 0, 0, 0.08);
  }

  .title {
    ${h6Medium};
    color: ${({ theme }) => theme.PALLETE.black["main"]};
  }

  .desc {
    ${h7Medium};
    color: ${({ theme }) => theme.PALLETE.black["sub"]};
    opacity: 0.8;
    margin-top: 2px;
    text-align: center;
  }

  &:active {
    transform: scale(0.99);
  }
`;

/** section title */
export const SectionTitle = styled.div`
  ${h7Medium};
  color: ${({ theme }) => theme.PALLETE.gray["300"]};
  margin: 18px 0 10px;
`;

/** help list */
export const HelpList = styled.div`
  margin-top: 20px; /* 공지사항 위 여백 추가 260224 */
  // margin-top: 20px; /* ✅ 공지사항 위 여백 추가 */border-top: 1px solid ${({ theme }) => theme.PALLETE.gray["100"]};
`;

export const HelpItem = styled.button`
  width: 100%;
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 14px 4px;

  ${flexBeetweenRow};
  gap: 12px;

  border-bottom: 1px solid ${({ theme }) => theme.PALLETE.gray["100"]};

  .left {
    ${flexCenterRow};
    gap: 10px;
    min-width: 0;
  }

  .label {
    ${pRegular};
    color: ${({ theme }) => theme.PALLETE.black["main"]};
    text-align: left;
  }

  .right {
    ${flexCenterRow};
    gap: 8px;
  }

  .chev {
    opacity: 0.55;
  }

  &:active {
    background: rgba(0, 0, 0, 0.03);
  }
`;

/** small action row */
export const ActionRow = styled.div`
  margin-top: 32px;
  ${flexBeetweenRow};
  gap: 10px;
`;

export const ActionButton = styled.button`
  flex: 1;
  border: 1px solid ${({ theme }) => theme.PALLETE.gray["100"]};
  background: ${({ theme }) => theme.PALLETE.background["white"]};
  border-radius: 12px;
  padding: 14px 10px;
  cursor: pointer;

  ${h6Medium};
  color: ${({ theme }) => theme.PALLETE.black["main"]};

  &:active {
    transform: scale(0.99);
  }
`;

