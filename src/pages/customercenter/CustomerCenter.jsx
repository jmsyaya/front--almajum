import React, { useState } from 'react';
import { S } from '../customercenter/style';
import Registration from '../customercenter/Registration';
import History from '../customercenter/History';

const CustomerCenter = () => {
  const [activeTab, setActiveTab] = useState('history');

  return (
    <S.Container>
    <S.BackButton>←</S.BackButton>
        <S.TabContainer>
          <S.ActiveIndicator activeTab={activeTab} />
          <S.TabItem active={activeTab === 'registration'} onClick={() => setActiveTab('registration')}>
            문의하기
          </S.TabItem>
          <S.TabItem active={activeTab === 'history'} onClick={() => setActiveTab('history')}>
            문의내역
          </S.TabItem>
        </S.TabContainer>

      {/* 탭 상태에 따라 다른 컴포넌트 */}
      {activeTab === 'registration' ? <Registration /> : <History />}
    </S.Container>
  );
};

export default CustomerCenter;