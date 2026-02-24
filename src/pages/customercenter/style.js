import styled from 'styled-components';

export const S = {

  BackButton: styled.div`
  cursor: pointer;
  margin-top: 100px;
  margin-bottom: 20px;
  font-size: 30px;
`,

  Container: styled.div`
    width: 100%;
    margin: 0 auto;
    background-color: #f8f8f8;
    min-height: 100vh;
    padding: 20px;
    box-sizing: border-box;
  `,

// 탭 버튼 컨테이너 (문의하기 / 문의내역)
TabContainer: styled.div`
  display: flex;
  position: relative; //이 안에서만 움직이기
  width: 100%;
  height: 48px;
  background-color: #fff;
  border: 1px solid #C1C1C1;
  border-radius: 30px;
  margin-bottom: 30px;
  overflow: hidden; 
`,

// 슬라이딩하는 회색 배경 박스
ActiveIndicator: styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 50%; 
  height: 100%; 
  background-color: #999;
  border-radius: 30px;
  transition: transform 0.3s ease-in-out;
  
  transform: ${props => (props.activeTab === 'registration' ? 'translateX(0)' : 'translateX(100%)')};
`,

TabItem: styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 16px;
  z-index: 2; 
  
  color: ${props => (props.active ? '#fff' : '#000')};
  transition: color 0.3s ease;
`,

/* 자주 묻는 질문 안내 문구와 버튼을 감쌈 */
InquiryNoticeWrapper: styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end; 
  gap: 8px;
  margin-bottom: 20px;
  padding-right: 5px;
`,

/* "문의하기 전에 잠깐!" 문구 */
InquiryNoticeText: styled.p`
  font-size: 12px;
  color: #999;
  text-align: right;
  line-height: 1.4;
  margin: 0;
`,

//자주묻는질문 버튼
FAQButton: styled.button`
  background-color: #2c334d; 
  color: #fff;
  border: none;
  border-radius: 20px;
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #2c334d;
  }`,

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
    transition: all 0.2s;
    margin-right: 10px;

    &:hover {
      background-color: #000000;
    }
  `,

HiddenFileInput: styled.input`
    display: none;
  `,

  FileSection: styled.div`
    display: flex;
    align-items: center;
    gap: 15px;
    margin-top: 15px;
    margin-bottom: 20px;
  `,

  FileNameContainer: styled.div`
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #333;`,

  FileNameDisplay: styled.span`
    font-size: 13px;
    color: #333;
    font-weight: 500;
    /* 파일명이 길어질 경우를 대비해 살짝 밑줄 추가 가능 */
    text-decoration: underline;
    text-underline-offset: 3px`,

    //파일 삭제 버튼 임시
    button: styled.button`
    background-color: none;
    border: none;
    color: #000;
    font-weight: bold;
  `,

  FileInfoText: styled.span`
    font-size: 11px;
    color: #FF4B4B;
    line-height: 1.4;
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
    margin-top: 10px;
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
    background-color: #999;
    color: #fff;
    border: none;
    border-radius: 20px;
    font-size: 13px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.2s ease;

        &:hover {
      background-color: #000000;
    }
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


  /* 하단 재문의하기 버튼 */
  ReInquiryButton: styled.button`
    align-self: flex-end;
    background-color: #000;
    color: #fff;
    border: none;
    border-radius: 20px;
    font-size: 13px;
    font-weight: bold;
    cursor: pointer;
    margin-top: 10px;
    padding: 10px;
  `
};