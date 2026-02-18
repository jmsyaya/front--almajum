import React, { useState } from 'react';
import { S } from '../customercenter/style';

// 1. 함수 컴포넌트 선언 시작!
const Registration = () => {
  // 2. Hook은 반드시 함수 안에 있어야 합니다.
  const [fileName, setFileName] = useState('');

  // 3. 파일 변경 핸들러
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
    } else {
      setFileName('');
    }
  };

  // 4. 화면을 그리는 return 문
  return (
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
      
      <S.FileSection>
        <S.FileButton htmlFor="file-upload">
          첨부파일 추가
        </S.FileButton>
        <S.HiddenFileInput 
          id="file-upload" 
          type="file" 
          accept="image/jpg, image/png"
          onChange={handleFileChange}
        />
        
        {/* 파일이 있으면 파일명을 보여주고, 없으면 안내 문구를 보여줌 */}
        {fileName ? (
          <S.FileNameDisplay>선택된 파일: {fileName}</S.FileNameDisplay>
        ) : (
          <S.FileInfoText>
            파일 첨부는 jpg, png 등 이미지 파일만 가능합니다.
          </S.FileInfoText>
        )}
      </S.FileSection>

      <S.ButtonWrapper>
        <S.BlkButton>등록하기</S.BlkButton>
      </S.ButtonWrapper>
    </>
  ); 
}; 

export default Registration;