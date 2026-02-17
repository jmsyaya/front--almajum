import styled from 'styled-components';

export const S = {
  Container: styled.div`
    width: 100%;
    margin: 0 auto;
    background-color: #f8f8f8;
    min-height: 100vh;
    padding: 20px;
    box-sizing: border-box;
    font-family: 'Noto Sans KR';
  `,

  TabContainer: styled.div`
    display: flex;
    border: 1px solid #ddd;
    border-radius: 25px;
    overflow: hidden;
    margin-bottom: 20px;
    background-color: #fff;
  `,

  // ActiveIndicator: styled.div`
  //   position: absolute;
  //   top: 2px; /* 외곽선과의 간격 */
  //   left: 2px;
  //   width: calc(50% - 4px); /* 전체의 절반에서 간격을 뺌 */
  //   height: calc(100% - 4px);
  //   background-color: #fff; /* 활성화된 탭의 배경색 */
  //   border-radius: 25px;
  //   transition: transform 0.3s ease-in-out; /* 슬라이딩 애니메이션 */
    
  //   /* 활성화된 인덱스가 1(오른쪽)이면 100% 이동 */
  //   transform: ${(props) => (props.activeIndex === 1 ? 'translateX(100%)' : 'translateX(0)')};
  // `,

  Tab: styled.div`
    flex: 1;
    text-align: center;
    padding: 12px 0;
    font-size: 14px;
    cursor: pointer;
    border-radius: 25px;
    font-weight: bold;
    z-index: 1; /* Indicator보다 위에 글자가 오도록 설정 */
    /* 활성화 여부에 따라 글자색 변경 */
    color: ${(props) => (props.active ? '#ff4d4d' : '#666')}; 
    transition: color 0.3s ease;

  `,

  FormWrapper: styled.div`
    display: flex;
    flex-direction: column;
    gap: 15px;
  `,

  RequiredNotice: styled.p`
    font-size: 12px;
    margin-bottom: 5px;
    color: #FF4B4B;
  `,

  // 입력창들

  InputGroup: styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    margin-bottom: 24px;
    align-items: flex-start;
  `,


InputBox: styled.input`
    display: flex;
    align-items: center;
    width: 100%;
    height: 48px;
    border: 1px solid #ccc;
    border-radius: 4px; 
    padding: 0 15px;
    box-sizing: border-box;
    position: relative;
    background-color: #fff;

    &::placeholder {
      color: #b5b5b5;
    }

    &:focus {
      outline: none;
      border-color: #ff4d4d;
    }
  `,

  TextArea: styled.textarea`
    width: 100%;
    height: 200px;
    background-color: #ffffff;
    border: 1px solid #ddd;
    border-radius: 4px;
    padding: 15px;
    font-size: 14px;
    box-sizing: border-box;
    resize: none;

    &::placeholder {
      color: #b5b5b5;
    }

    &:focus {
      outline: none;
      border-color: #ff4d4d;
    }
  `,

  Row: styled.div`
    display: flex;
    gap: 10px;
    align-items: center;
    
    /* Row 내부의 입력창들이 1:1 비율을 갖도록 설정 */
    & > input {
      flex: 1;
    }
  `,
  
  // 파일 첨부 버튼 스타일
  FileButton: styled.button`
    width: 100px;
    height: 40px;
    background-color: #2c334d;
    color: #fff;
    border: none;
    border-radius: 20px;
    font-size: 13px;
    cursor: pointer;
    margin-top: 20px;
  `,

  /* 탭 컨테이너: 전체적인 둥근 테두리 및 배경 */
  TabContainer: styled.div`
    display: flex;
    border: 1px solid #ddd;
    border-radius: 30px; 
    overflow: hidden;
    margin-bottom: 20px;
    background-color: #f2f2f2; /* 비활성 배경색 */
    height: 50px;
  `,

  /* 개별 탭: active 프롭스에 따라 테두리와 색상 변경 */
  Tab: styled.div`
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    
    /* 활성화 상태 스타일 */
    background-color: ${(props) => (props.active ? '#ffffff' : 'transparent')};
    color: ${(props) => (props.active ? '#FF4B4B' : '#555')};
    border: ${(props) => (props.active ? '1.5px solid #FF4B4B' : 'none')};
    border-radius: 30px;
    margin: -1px; /* 테두리가 겹칠 때 자연스럽게 보이도록 조정 */
    z-index: ${(props) => (props.active ? '1' : '0')};
  `,

  ButtonWrapper: styled.div`
  display: flex;
  justify-content: center;
  margin-top: 20px;
  gap: 90px;
  `,

  BlkButton: styled.button`
    width: 150px;
    height: 40px;
    background-color: #000000;
    color: #ffffff;
    border: none;
    border-radius: 20px;
    font-size: 13px;
    cursor: pointer;
    margin-top: 20px;
  `,

// 경고 메시지 스타일
  ErrorMessage: styled.p`
    color: #FF4B4B;
    font-size: 13px;
    margin: 4px 0 10px 5px; /* 입력창과의 간격 조정 */
    text-align: left;
    font-weight: 500;
  `,

// =================== 문의 내역 페이지 스타일 컴포넌트 ===========================

/* 기간 선택 필터 영역 */
  FilterWrapper: styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    margin: 20px 0;
  `,

  /* 기간 선택 버튼 (2주, 1개월 등) */
  FilterButton: styled.button`
    flex: 1;
    height: 40px;
    border-radius: 20px;
    font-size: 13px;
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.2s ease;

    /* 비활성 상태 (기본) */
    background-color: #ffffff;
    border: 1px solid #ddd;
    color: #888;

    /* 활성 상태 (active) */
    ${(props) =>
      props.active &&
      `
      background-color: #f6dbdb; /* 이미지와 유사한 연한 분홍색 배경 */
      border: 1px solid #FF4B4B; /* 강조된 테두리색 */
      color: #333;               /* 글자색을 좀 더 선명하게 */
      font-weight: bold;
    `}

    &:hover {
      background-color: ${(props) => (props.active ? '#f6dbdb' : '#f9f9f9')};
    }`,

  /* 검정색 검색 버튼 */
  SearchButton: styled.button`
    width: 80px;
    height: 40px;
    background-color: #000;
    color: #fff;
    border: none;
    border-radius: 20px;
    font-size: 13px;
    font-weight: bold;
    cursor: pointer;
  `,

  /* 내역 테이블 컨테이너 */
  HistoryTable: styled.div`
    width: 100%;
    border-top: 2px solid #CCCCCC;
    margin-top: 10px;
  `,

  /* 테이블 헤더 */
  TableHeader: styled.div`
    display: grid;
    grid-template-columns: 1.5fr 1.5fr 3fr 1.2fr; /* 문의날짜, 유형, 제목, 답변여부 비율 */
    padding: 12px 5px;
    border-bottom: 1px solid #ddd;
    background-color: #fcfcfc;
    font-size: 13px;
    font-weight: bold;
    text-align: center;
  `,

  /* 테이블 로우 (내용) */
  TableRow: styled.div`
    display: grid;
    grid-template-columns: 1.5fr 1.5fr 3fr 1.2fr;
    padding: 15px 5px;
    border-top: 1px solid #CCCCCC;
    border-bottom: 1px solid #CCCCCC;
    font-size: 13px;
    text-align: center;
    align-items: center;
    background-color: transparent;

    /* 제목 열 왼쪽 정렬 및 말줄임 처리 */
    & > .title {
      text-align: left;
      padding-left: 10px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* 답변 완료 강조 */
    & > .status {
      font-weight: bold;
      color: #333;
    }
  `,

  // 문의 상세 내용과 답변

  /* 상세 내용 래퍼: 부드러운 슬라이드 효과 */
  DetailWrapper: styled.div`
    overflow: hidden;
    max-height: ${(props) => (props.isOpen ? '1000px' : '0')};
    opacity: ${(props) => (props.isOpen ? '1' : '0')};
    transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    background-color: #fcfcfc;
  `,

  /* 상세 내용 컨테이너 (분홍색 박스) */
  DetailContainer: styled.div`
    display: flex;
    flex-direction: column;
    gap: 15px;
    padding: 20px;
    background-color: #F4D7D5; 
    border-radius: 15px;
    margin: 10px 0;
    border: 10px #DCC1C0;
  `,

  /* 질문/답변 로우 (아이콘 + 텍스트) */
  ContentRow: styled.div`
    display: flex;
    gap: 15px;
    
    .icon-area {
      font-size: 24px;
      display: flex;
      flex-direction: column;
      align-items: center;
      min-width: 40px;
    }

    .text-area {
      flex: 1;
      font-size: 14px;
      line-height: 1.6;
      color: #333;
      
      .main-text {
        font-weight: bold;
        margin-bottom: 10px;
        display: block;
      }
      
      .sub-info {
        font-size: 12px;
        color: #333;
        margin-bottom: 5px;
      }
    }
  `,

  /* 기간 선택 입력창들을 감싸는 영역 */
  DateRangeWrapper: styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
    
    .wave {
      font-size: 18px;
      color: #333;
    }
  `,

  /* 달력 아이콘이 포함된 날짜 입력창 */
  DateInputBox: styled.div`
    flex: 1;
    height: 45px;
    border: 1px solid #ddd;
    border-radius: 25px;
    background-color: #fff;
    display: flex;
    align-items: center;
    padding: 0 15px;
    gap: 10px;

    input {
      border: none;
      outline: none;
      width: 100%;
      font-size: 14px;
      color: #333;
      background: transparent;
      &::placeholder {
        color: #b5b5b5;
      }
    }

    .calendar-icon {
      font-size: 18px;
      color: #333;
    }
  `,

  // 검색 버튼이 기간 선택창 옆으로 올 때를 위해 가변 너비 설정
  SearchButton: styled.button`
    width: 80px;
    height: 45px;
    background-color: #000;
    color: #fff;
    border: none;
    border-radius: 25px;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
  `,

  /* 달력 입력창 (날짜 선택 시 부드러운 효과를 위함) */
  DateInputBox: styled.div`
    flex: 1;
    height: 45px;
    border: 1px solid #ddd;
    border-radius: 25px;
    background-color: #fff;
    display: flex;
    align-items: center;
    padding: 0 15px;
    cursor: pointer;

    input {
      border: none;
      outline: none;
      width: 100%;
      cursor: pointer;
      font-size: 13px;
    }

    .calendar-icon {
      margin-right: 8px;
      font-size: 18px;
    }
  `,

  /* 하단 재문의하기 버튼 */
  ReInquiryButton: styled.button`
    align-self: flex-end;
    background-color: #000;
    color: #fff;
    border: none;
    border-radius: 20px;
    padding: 10px 20px;
    font-size: 13px;
    font-weight: bold;
    cursor: pointer;
    margin-top: 10px;
  `
};