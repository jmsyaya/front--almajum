import React, { useState, useMemo } from 'react';
import { S } from '../customercenter/style';

const History = () => {
  /* [변경 위치 1: 초기값을 '전체'로 설정하여 가장 먼저 활성화] */
  const [activeFilter, setActiveFilter] = useState('전체'); 
  const [isDetailOpen, setIsDetailOpen] = useState(null);
  
  /* [변경 위치 2: '전체'를 배열의 첫 번째 요소로 배치] */
  const filters = ['전체', '2주', '1개월', '3개월', '기간선택'];

  // 예시 데이터
  const allData = [
    { id: 1, date: '2026-02-15', type: '제품 문의', title: '최근 문의 내역 (2주 이내)', status: '완료' },
    { id: 2, date: '2026-01-20', type: '배송 문의', title: '한 달 전 문의 내역', status: '완료' },
    { id: 3, date: '2025-11-10', type: '기타 문의', title: '아주 오래된 문의 내역', status: '완료' },
  ];

  /* [필터링 로직: 버튼 클릭 시 즉시 반영] */
  const filteredData = useMemo(() => {
    if (activeFilter === '전체') return allData; 

    const now = new Date();
    return allData.filter((item) => {
      const itemDate = new Date(item.date);
      const diffDays = Math.ceil(Math.abs(now - itemDate) / (1000 * 60 * 60 * 24));

      if (activeFilter === '2주') return diffDays <= 14;
      if (activeFilter === '1개월') return diffDays <= 30;
      if (activeFilter === '3개월') return diffDays <= 90;
      return true; // 기간선택 시에는 검색 전까지 전체 유지
    });
  }, [activeFilter, allData]);

  
  return (
    <>
      <S.FilterWrapper>
        {/* [전체 ~ 기간선택 버튼들] */}
        {filters.map((filter) => (
          <S.FilterButton
            key={filter}
            active={activeFilter === filter}
            onClick={() => {
              setActiveFilter(filter);
              setIsDetailOpen(null);
            }}
          >
            {filter}
          </S.FilterButton>
        ))}
        {/* [변경 위치 3: 여기에 있던 기존 검색 버튼 삭제] */}
      </S.FilterWrapper>

      {/* [변경 위치 4: '기간선택'일 때만 날짜 입력창과 검색 버튼을 함께 노출] */}
      {activeFilter === '기간선택' && (
        <S.DateRangeWrapper>
          <S.DateInputBox>
            <input type="date" />
          </S.DateInputBox>
          <span className="wave">~</span>
          <S.DateInputBox>
            <input type="date" />
          </S.DateInputBox>
          {/* 기간 선택시에만 나타나는 검은색 검색 버튼 */}
          <S.SearchButton>검색</S.SearchButton> 
        </S.DateRangeWrapper>
      )}

      <S.HistoryTable>
        <S.TableHeader>
          <div>문의 날짜</div>
          <div>문의 유형</div>
          <div>제목</div>
          <div>답변 여부</div>
        </S.TableHeader>

        {filteredData.map((item) => (
          <React.Fragment key={item.id}>
            {/* 행 클릭 시 배경색 #F4D7D5 적용 */}
            <S.TableRow 
              active={isDetailOpen === item.id} 
              onClick={() => setIsDetailOpen(isDetailOpen === item.id ? null : item.id)}
            >
              <div>{item.date}</div>
              <div>{item.type}</div>
              <div className="title">{item.title}</div>
              <div className="status">{item.status}</div>
            </S.TableRow>

            {isDetailOpen === item.id && (
              <S.DetailWrapper isOpen={true}>
                <S.DetailContainer>
                  <S.ContentRow>
                    <div className="icon-area">👤?</div>
                    <div className="text-area">
                      <span className="main-text">영양제의 효능을 모르겠습니다. 사이트에 설명된 것과는 달리 효과가 느껴지지 않아요.</span>
                      <div className="sub-info">문의 날짜: OO/OO/OO</div>
                      <div className="sub-info">문의 유형: 제품 문의</div>
                      <div className="sub-info">문의 내용: ...</div>
                    </div>
                  </S.ContentRow>
                </S.DetailContainer>

                <S.DetailContainer>
                  <S.ContentRow>
                    <div className="icon-area">👤!</div>
                    <div className="text-area">
                      <span className="main-text">안녕하십니까 고객님, 상담사 OOO입니다.</span>
                      <p>우선, 효과를 보지 못하신 점에 대하여 ~ (답변 내용)</p>
                    </div>
                  </S.ContentRow>
                </S.DetailContainer>
                <div style={{textAlign: 'right', fontSize: '12px', color: '#888', marginRight: '10px', marginTop: '5px'}}>
                  만족스러운 답변이 되었나요? <S.ReInquiryButton>재문의하기</S.ReInquiryButton></div>
              </S.DetailWrapper>
            )}
          </React.Fragment>
        ))}
      </S.HistoryTable>
    </>
  );
};

export default History;