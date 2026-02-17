import React, { useState } from 'react';
import { S } from '../findaccount/style';
import FindID from '../findaccount/FindID';
import FindPassword from '../findaccount/FindPassword';

const FindAccount = () => {
  const [activeTab, setActiveTab] = useState('id');

  return (
    <S.Container>
      <S.BackButton onClick={() => window.history.back()}>←</S.BackButton>
      
      <S.TabContainer>
        <S.ActiveIndicator activeTab={activeTab} />
        <S.TabItem active={activeTab === 'id'} onClick={() => setActiveTab('id')}>
          아이디 찾기
        </S.TabItem>
        <S.TabItem active={activeTab === 'pw'} onClick={() => setActiveTab('pw')}>
          비밀번호 찾기
        </S.TabItem>
      </S.TabContainer>

      {/* ✅ key={activeTab}을 추가하여 탭 전환 시 컴포넌트 강제 리렌더링(초기화) */}
      {activeTab === 'id' ? (
        <FindID key="id" />
      ) : (
        <FindPassword key="pw" />
      )}
    </S.Container>
  );
};

export default FindAccount;