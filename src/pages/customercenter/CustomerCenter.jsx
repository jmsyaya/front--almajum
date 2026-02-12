import React, { useState } from 'react';
import { S } from '../customercenter/style';
  // 문의 등록 = registration
  // 문의 내역 = history

/**
 * CustomerCenter (일대일 문의-silver1229)
 * - React state로 UI/검증
 * - src/styles/common.js + theme.js
 */
const CustomerCenter = () => {
   const [activeTab, setActiveTab] = useState('history');
  const [activeFilter, setActiveFilter] = useState('2주'); // 현재 선택된 필터
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const filters = ['2주', '1개월', '3개월', '기간선택'];

  return (
    <S.Container>
      {/* 상단 탭 영역 */}
      <S.TabContainer>
        <S.Tab active={activeTab === 'registration'} onClick={() => setActiveTab('registration')}>
          문의 등록
        </S.Tab>
        <S.Tab active={activeTab === 'history'} onClick={() => setActiveTab('history')}>
          문의 내역
        </S.Tab>
      </S.TabContainer>


      {activeTab === 'registration' ? (
         
      /* ============================문의 등록 부분============================= */

      <>
      <S.FormWrapper>
        {/* 문의 유형 */}
        <S.InputBox placeholder="* 문의 유형을 선택해 주세요." />
         
        {/* 제약 / 영양제 번호 */}
        <S.InputBox placeholder="제약 / 영양제 품목별 번호" />
        
        {/* 문의자 성함 */}
        <S.InputBox placeholder="* 문의자 성함" />
        
        {/* 연락처 및 이메일 */}
        <S.Row>
          <S.InputBox placeholder="전화번호(-없이 입력)" />
          <span>또는</span>
          <S.InputBox placeholder="이메일" />
        </S.Row>
        
        {/* 제목 */}
        <S.InputBox placeholder="* 제목" />
        
        {/* 내용 */}
        <S.TextArea placeholder="* 내용" />
      </S.FormWrapper>
      
      <div><S.FileButton>첨부파일 추가</S.FileButton></div>
      <S.BlkButton>등록하기</S.BlkButton>
      <S.BlkButton>뒤로가기</S.BlkButton>
      </>


      /* ============================문의 내역 부분============================= */

      ) : (

        <>
<S.FilterWrapper>
            {filters.map((filter) => (
              <S.FilterButton
                key={filter}
                active={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </S.FilterButton>
            ))}
            {/* '기간선택'이 아닐 때만 필터 줄에 검색 버튼 표시 (선택 사항) */}
            {activeFilter !== '기간선택' && <S.SearchButton>검색</S.SearchButton>}
          </S.FilterWrapper>

          {/* '기간선택' 버튼이 활성화되었을 때만 나타나는 상세 날짜 선택창 */}
          {activeFilter === '기간선택' && (
            <S.DateRangeWrapper>
              <S.DateInputBox>
                <span className="calendar-icon">📅</span>
                <input type="text" placeholder="기간 선택" onFocus={(e) => (e.target.type = 'date')} />
              </S.DateInputBox>
              
              <span className="wave">~</span>

              <S.DateInputBox>
                <span className="calendar-icon">📅</span>
                <input type="text" placeholder="기간 선택" onFocus={(e) => (e.target.type = 'date')} />
              </S.DateInputBox>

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

            {/* 행 클릭 시 상세 내용 토글 */}

            <S.TableRow onClick={() => setIsDetailOpen(!isDetailOpen)} style={{cursor: 'pointer'}}>
              <div>OO/OO/OO</div>
              <div>제품 문의</div>
              <div className="title">영양제의 효능을 모르겠습니다...</div>
              <div className="status">완료</div>
            </S.TableRow>

            {/* 상세 내용 영역: 클릭 시에만 출력 */}
            
            {isDetailOpen && (
              <>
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
                
                <div style={{textAlign: 'right', fontSize: '12px', color: '#888', marginTop: '10px'}}>
                  만족스러운 답변이 되었나요? <S.ReInquiryButton>재문의하기</S.ReInquiryButton>
                </div>
              </>
            )}
          </S.HistoryTable>
        </>
      )}
    </S.Container>
  );
};

export default CustomerCenter;