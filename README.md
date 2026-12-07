# 💊 Almajum (알맞음)

> 나에게 알맞은 약과 영양제를 관리하는 서비스

**Almajum**은 사용자가 복용하는 약과 영양제를 한곳에서 관리하고, 제품 간 성분 중복 및 상충 성분 정보를 확인할 수 있도록 돕는 웹 애플리케이션입니다.

자가진단부터 약과 영양제 관리, 복용 시간 설정, 성분 분석 및 추천 조합까지 다양한 기능을 통해 보다 체계적인 복용 관리를 목표로 합니다.

---

## 📌 Project Overview

| 구분 | 내용 |
|---|---|
| 프로젝트명 | Almajum (알맞음) |
| 프로젝트 유형 | Team Project |
| 프로젝트 분야 | 약 & 영양제 관리 웹 애플리케이션 |
| 담당 분야 | Frontend |
| 개발 기간 | 2026.01 ~ 2026.02 |
| 팀 구성 | 이태호, 정명식, 김하림, 이정혜 |

---

## ✨ Main Features

### 1. 자가진단 (Self Diagnosis)

사용자가 질문지에 O/X로 응답하며 자신의 상태를 확인할 수 있도록 구성한 자가진단 UI입니다.

- 자가진단 질문 목록 및 응답 화면
- O/X 선택 방식의 응답 UI
- 질문별 응답 상태 표시
- 자가진단 진행을 위한 사용자 인터페이스

### 2. 장바구니 (Shopping Cart)

약과 영양제를 장바구니에 담아 한곳에서 관리할 수 있는 기능입니다.

- 약과 영양제 카테고리별 제품 구분
- 장바구니 제품 추가 및 삭제
- 전체 제품 및 카테고리별 목록 조회
- 제품 상세 정보 확인

### 3. 복용 시간 관리 (Medication Timer)

약과 영양제별 복용 시간을 설정하고 관리할 수 있는 기능입니다.

- 복용 항목별 시간 설정 및 변경
- 복용 시간 추가 및 삭제
- 항목별 최대 6개 복용 시간 설정
- 복용 주의 안내 메시지 표시
- 복용 항목 목록 더보기 및 접기

### 4. 성분 분석 (Ingredient Analysis)

약과 영양제의 성분 정보를 확인하고 제품 간 중복 및 상충 성분 관련 정보를 제공하는 기능입니다.

- 제품 간 중복 성분 정보 제공
- 동일 성분의 총 섭취량 확인
- 일일 권장 섭취량 관련 안내
- 상충 성분 및 복용 시 주의사항 표시

### 5. 추천 조합 (Recommended Combination)

약과 영양제의 조합 및 관련 제품 정보를 확인할 수 있는 기능입니다.

- 추천 제품 및 조합 정보 제공
- 제품별 성분 및 효능 정보 확인
- 추천 결과 및 관련 설명 제공

---

## 🛠 Tech Stack

프로젝트 전체에서 사용한 기술 스택입니다.

### Frontend
- React 19
- JavaScript
- HTML5
- CSS3

### Styling
- Styled Components
- styled-reset

### State Management & Data Fetching
- Zustand
- TanStack Query

### Routing & Form
- React Router DOM
- React Hook Form

### UI Libraries
- Font Awesome
- Swiper

### Development Environment
- Create React App
- Yarn

---

## 👨‍💻 My Contributions

**Frontend Developer**

### 1. 장바구니 (Shopping Cart)

- React `useState`를 활용한 장바구니 데이터 및 UI 상태 관리
- 약 / 영양제 / 전체 카테고리별 제품 필터링 기능 구현
- 제품 추가 및 삭제 기능과 최대 등록 개수 제한 구현
- `filter()`, `map()`, `slice()`를 활용한 제품 목록 데이터 처리
- 6개 단위 제품 목록 표시 및 더보기 기능 구현
- 제품 상세 정보 모달 연동
- 성분 분석 및 추천 조합 모달 상태 관리
- Timer 컴포넌트 연동

### 2. 복용 타이머 (Medication Timer)

- React `useState`를 활용한 복용 항목 및 복용 시간 상태 관리
- 약 및 영양제별 복용 항목 추가 및 삭제 기능 구현
- 항목별 복용 시간 추가, 개별 변경 및 삭제 기능 구현
- 복용 항목별 최대 6개의 복용 시간 설정 제한
- `useEffect`를 활용한 항목 개수 변경에 따른 목록 확장 상태 초기화
- `useMemo`를 활용한 복용 항목 조합별 주의 안내 데이터 계산
- 더미 규칙 데이터를 활용한 약 및 영양제 간 복용 간격 주의 메시지 표시
- `map()`, `filter()`, `slice()`를 활용한 복용 시간 및 목록 데이터 처리
- 복용 항목이 4개를 초과할 경우 더보기 및 접기 기능 구현
- 여러 주의 안내 메시지를 펼쳐볼 수 있는 UI 구현

### 3. 성분 분석 (Ingredient Analysis)

- 중복 성분 및 상충 성분 분석 결과 모달 UI 구현
- 제품별 성분 함량 및 관련 정보 표시
- 일일 권장 섭취량 관련 안내 UI 구성
- 제품별 분석 결과를 카드 형태로 시각화
- 더미 데이터를 활용한 분석 결과 렌더링

### 4. 추천 조합 (Recommended Combination)

- 추천 조합 결과 모달 UI 구현
- 추천 제품 목록 및 제품별 효능 정보 표시
- 추천 조합에 대한 설명 및 부가 정보 구성
- 더미 데이터를 활용한 추천 결과 화면 구현

---

## 💻 My Tech Stack

담당 기능을 구현하면서 직접 사용한 기술입니다.

### Core
- React 19
- JavaScript
- JSX

### React Hooks
- `useState` : 장바구니, 복용 항목 및 UI 상태 관리
- `useEffect` : 항목 개수 변화에 따른 목록 상태 관리
- `useMemo` : 복용 항목 조합에 따른 주의 안내 데이터 계산

### Component & Data Processing
- Props
- Conditional Rendering
- `map()`, `filter()`, `slice()`

### Styling
- Styled Components
- CSS

---

## 📷 Screenshots

### Main Home

알맞음의 메인 홈 화면입니다.

<img width="387" height="695" alt="알맞음메인" src="https://github.com/user-attachments/assets/5b35bc2f-7062-4d3f-803a-d4bb51eebdbf" />


### Self Diagnosis

O/X 선택 방식으로 질문에 응답하는 자가진단 화면입니다.

<img width="387" height="695" alt="알맞음자가진단" src="https://github.com/user-attachments/assets/ffbcc0a5-2490-48e9-81e9-935663472928" />


### Shopping Cart & Medication Timer

장바구니에 담긴 약과 영양제를 카테고리별로 관리하는 화면 +
약 및 영양제별 복용 시간을 설정하고 복용 주의 안내를 확인하는 화면입니다.

<img width="387" height="695" alt="알맞음장바구니" src="https://github.com/user-attachments/assets/7b2d8e6d-2c19-4ddb-a904-fb52ff584474" />


### Ingredient Analysis

제품 간 중복 성분 및 총 섭취량 정보를 확인할 수 있는 성분 분석 화면입니다.

<img width="387" height="695" alt="알맞음성분분석" src="https://github.com/user-attachments/assets/c94111c8-2aaa-43fc-ace6-cd8b8f6df2c5" />


### Recommended Combination

추천 조합 및 제품별 관련 정보를 확인할 수 있는 화면입니다.

<img width="387" height="695" alt="알맞음추천조합" src="https://github.com/user-attachments/assets/5b634bb5-7b6b-46a3-b599-b195e1cf589c" />


---

## 💡 Development Notes

본 프로젝트에서는 프론트엔드 기능 및 UI 구현을 중심으로 개발을 진행했습니다.

장바구니와 복용 타이머에서는 React Hooks를 활용하여 데이터와 UI 상태를 관리하고, 배열 메서드를 통해 항목별 데이터 추가 및 변경 기능을 구현했습니다.

자가진단은 팀원이 O/X 응답 UI를 구현했으며, 응답에 따른 결과지 생성 기능은 구현 범위에 포함되지 않았습니다.

성분 분석 및 추천 조합은 더미 데이터를 활용하여 UI와 화면 렌더링을 구현했습니다. 복용 주의 안내 역시 코드에 정의된 더미 규칙을 기반으로 동작하며, 실제 의약품 데이터베이스 연동이나 의학적 분석 알고리즘은 구현하지 않았습니다.

복용 타이머는 사용자가 직접 복용 시간을 설정하고 관리하는 기능이며, 실제 알림 발송 기능은 구현하지 않았습니다.

이 프로젝트를 통해 상태 관리 및 데이터 처리 구현을 경험하였습니다.

---

## 🚀 Getting Started

### 1. Clone Repository

```bash
git clone https://github.com/jmsyaya/front--almajum.git
```

### 2. Move to Project Directory

```bash
cd front--almajum
```

### 3. Install Dependencies

```bash
yarn install
```

### 4. Run Development Server

```bash
yarn start
```

### 5. Access Local Server

브라우저에서 아래 주소로 접속합니다.

```text
http://localhost:3000
```
