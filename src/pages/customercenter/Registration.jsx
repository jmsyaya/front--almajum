import React, { useState } from 'react';
import { S } from '../customercenter/style';

const Registration = () => {
  // 파일 객체 자체를 저장 (파일명뿐만 아니라 데이터 전송을 위해 필요)
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // 이미지 파일 확장자 체크 (보안 및 유효성 검사)
      const allowedExtensions = ['jpg', 'jpeg', 'png'];
      const fileExtension = file.name.split('.').pop().toLowerCase();

      if (!allowedExtensions.includes(fileExtension)) {
        alert('jpg, png 파일만 업로드 가능합니다.');
        e.target.value = ''; // input 초기화
        return;
      }

      setSelectedFile(file);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
  };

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
      
{/* 파일 첨부 섹션 */}
      <S.FileSection>
        <S.FileButton>
          첨부파일 추가
        </S.FileButton>
        <input 
          id="file-upload" 
          type="file" 
          accept="image/jpeg, image/png" // jpg와 jpeg 모두 허용
          onChange={handleFileChange}
          style={{ display: 'none' }} // S.HiddenFileInput 대신 인라인 예시
        />
        
        <S.FileNameContainer>
          {selectedFile ? (
            <S.FileNameDisplay>
              <span>{selectedFile.name}</span>
              {/* 파일 삭제 버튼 추가 */}
              <button type="button" onClick={handleRemoveFile} style={{ marginLeft: '10px', cursor: 'pointer' }}>
                ✕
              </button>
            </S.FileNameDisplay>
          ) : (
            <S.FileInfoText>
              파일 첨부는 jpg, png 등 이미지 파일만 가능합니다.
            </S.FileInfoText>
          )}
        </S.FileNameContainer>
      </S.FileSection>

      <S.ButtonWrapper>
        <S.BlkButton>등록하기</S.BlkButton>
      </S.ButtonWrapper>
    </>
  ); 
}; 

export default Registration;