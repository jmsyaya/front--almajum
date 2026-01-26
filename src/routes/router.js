import { createBrowserRouter } from "react-router-dom";

// 레이아웃
import Layout from "../pages/layout/Layout";

// 메인 및 검색 관련
import Main from "../pages/main/Main";
import MainBestList from "../pages/mainbestlist/MainBestList";
import ResultPill from "../pages/resultpill/ResultPill";
import ResultNutrition from "../pages/resultnutrition/ResultNutrition";
import IfNoPill from "../pages/ifnopill/IfNoPill";

// 상세 페이지
import DetailPill from "../pages/detailpill/DetailPill";
import DetailNutrition from "../pages/detailnutrition/DetailNutrition";

// 자가진단
import SelfDiagnosisLayout from "../pages/selfdiagnosislayout/SelfDiagnosisLayout";
import SelfDiagnosisQList from "../pages/selfdiagnosisqlist/SelfDiagnosisQList";

// 마이페이지 및 약 관리
import MyPage from "../pages/mypage/MyPage";
import Basket from "../pages/managepill/basket/Basket";
import Analysis from "../pages/managepill/analysis/Analysis";
import Recommend from "../pages/managepill/recommend/Recommend";
import Timer from "../pages/managepill/timer/Timer";

// 고객센터
import CustomerCenter from "../pages/customercenter/CustomerCenter";
import CommonQ from "../pages/customercenter/commonq/CommonQ";

// 인증(로그인/회원가입)
import Login from "../pages/login/sociallogin/Login";
import Join from "../pages/join/Join";
import FindID from "../pages/findid/FindID";
import FindPassword from "../pages/findpassword/FindPassword";
import MyPageLayout from "../pages/mypagelayout/MyPageLayout";
import EmailLogin from "../pages/login/emaillogin/EmailLogin";
import EmailLoginLayout from "../pages/login/emaillogin/EmailLoginLayout";
import Withdrawal from "../pages/withdrawal/Withdrawal";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // 상단 헤더, 하단 푸터 공통 적용
    children: [
      {
        path: "",
        element: <Main />, // 검색바가 포함된 메인 레이아웃
        children: [
          {
            path: "",
            element: <MainBestList />,
          }, // 초기 화면: 베스트 리스트
          {
            path: "search/pill",
            element: <ResultPill />,
          }, // 검색 결과: 약
          {
            path: "search/pill/:id",
            element: <DetailPill />,
          }, // 약 상세
          {
            path: "search/nutrition",
            element: <ResultNutrition />,
          }, // 검색 결과: 영양제
          {
            path: "search/nutrition/:id",
            element: <DetailNutrition />,
          }, // 영양제 상세
          {
            path: "search/none",
            element: <IfNoPill />,
          }, // 검색 결과 없음
        ],
      },
      // 자가진단
      {
        path: "diagnosis",
        element: <SelfDiagnosisLayout />,
        children:[
          {
            path:"",
            element: <SelfDiagnosisQList />,
          }
        ]
      }, // 자가진단 메인

      // 마이페이지 및 약 관리
      {
        path: "mypage",
        element: <MyPageLayout />,
        children: [
          {
            path: "mypage",
            element: <MyPage />,
          }, // 마이페이지 메인
          {
            path: "mypage/basket",
            element: <Basket />, // 나의 바구니(약관리)
            children: [
              {
                path: "analysis",
                element: <Analysis />,
              }, // 성분 분석
              {
                path: "recommend",
                element: <Recommend />, //성분 분석과 추천조합은 페이지가 아닌 버튼으로 구현해도될듯
              }, // 추천 조합
              {
                path: "mypage/timer",
                element: <Timer />,
              }, // 복용 타이머
            ],
          },
          {
            path: "withdrawal",
            element: <Withdrawal /> 
          },
        ],
      },

      // 고객센터
      {
        path: "customer-center",
        element: <CustomerCenter />,
      }, // 문의내역/등록
      {
        path: "customer-center/faq",
        element: <CommonQ />,
      }, // 자주 묻는 질문

      // 로그인 및 회원 정보
      {
        path: "login",
        element: <Login />,
      }, // 로그인
      {
        path: "email",
        element: <EmailLoginLayout />,
        children: [
          {
            path: "",
            element: <EmailLogin />,
          },
          {
            path: "find-id",
            element: <FindID />,
          }, // 아이디 찾기
          {
            path: "find-password",
            element: <FindPassword />,
          }, // 비밀번호 찾기
        ],
      },
      {
        path: "join",
        element: <Join />,
      }, // 회원가입
    ],
  },
]);

export default router;
