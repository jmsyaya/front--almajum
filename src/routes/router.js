import { createBrowserRouter } from "react-router-dom";
// 레이아웃
import Layout from "../pages/layout/Layout";

// 메인 및 검색 관련
import Main from "../pages/main/Main";
import MainBestList from "../pages/mainbestlist/MainBestList";
import ResultPill from "../pages/resultpill/ResultPill";
import IfNoPill from "../pages/ifnopill/IfNoPill";

// 상세 페이지
import DetailPill from "../pages/detailpill/DetailPill";

// 자가진단
import SelfDiagnosis from "../pages/selfdiagnosis/SelfDiagnosis";
import SelfDiagnosisQList from "../pages/selfdiagnosisqlist/SelfDiagnosisQList";

// 마이페이지 및 약 관리
import MyPage from "../pages/mypage/MyPage";
import Basket from "../pages/managepill/basket/Basket";

// 고객센터
import CustomerCenter from "../pages/customercenter/CustomerCenter";
import CommonQ from "../pages/customercenter/commonq/CommonQ";

// 인증(로그인/회원가입)
import Login from "../pages/login/sociallogin/Login";
import Join from "../pages/join/Join";
import FindAccount from "../pages/findaccount/FindAccount";
// import FindID from "../pages/findid/FindID2";
// import FindPassword from "../pages/findpassword/FindPassword";
import MyPageLayout from "../pages/mypagelayout/MyPageLayout";
import ManagePillLayout from "../pages/managepill/ManagePillLayout";
import BestPillsList01 from "../pages/bestpillslist/BestPillsList01";
import BestSupplementsList from "../pages/bestsupplementslist/BestSupplementsList";
import DetailSupplement from "../pages/detailsupplement/DetailSupplement";
import ResultSupplement from "../pages/resultsupplement/ResultSupplement";
import Timer from "../pages/managepill/timer/Timer";
import Withdrawal from "../pages/withdrawal/Withdrawal";
import EmailLogin from "../pages/login/emaillogin/EmailLogin";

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
            path: "bestpillslist/:id",
            element: <BestPillsList01 />,
          },
          {
            path: "bestsupplementslist/:id",
            element: <BestSupplementsList />,
          },
          {
            path: "detailpill/:id",
            element: <DetailPill />,
          },
          {
            path: "detailsupplement/:id",
            element: <DetailSupplement />,
          },
          {
            path: "search/pill",
            element: <ResultPill />,
          }, // 검색 결과: 약
          {
            path: "search/pill/:id",
            element: <DetailPill />,
          }, // 약 상세
          {
            path: "search/supplement",
            element: <ResultSupplement />,
          }, // 검색 결과: 영양제
          {
            path: "search/supplement/:id",
            element: <DetailSupplement />,
          }, // 영양제 상세
          {
            path: "search/none",
            element: <IfNoPill />,
          }, // 검색 결과 없음
        ],
      },
      // 자가진단
      {
        path: "selfdiagnosis",
        element: <SelfDiagnosis />,
        children: [
          {
            path: "",
            element: <SelfDiagnosisQList />,
          }, // 질문 리스트
        ],
      }, // 자가진단 메인

      // 마이페이지 및 약 관리
      {
        path: "mypage",
        element: <MyPageLayout />,
        children: [
          {
            path: "",
            element: <MyPage />,
          }, // 마이페이지 메인
          {
            path: "basket",
            element: <Basket />, // 나의 바구니
            children: [
              {
                path: "",
                element: <Timer/>
              }
            ]
            // children: [
            //   {
            //     path: "analysis",
            //     element: <Analysis />,
            //   }, // 성분 분석
            //   {
            //     path: "recommend",
            //     element: <Recommend />,
            //   }, // 추천 조합
            // ],                           모달(팝업)으로 구현 예정이라 필요X 마지막에 삭제 할 예정
          },
          {
            path: "withdrawal",
            element: <Withdrawal/>
          }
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
        path:"email",
        element:<EmailLogin/>
      },
      {
        path: "join",
        element: <Join />,
      }, // 회원가입
      {
        path: "find-account",
        element: <FindAccount />
      },
      // {
      //   path: "find-id",
      //   element: <FindID />,
      // }, // 아이디 찾기
      // {
      //   path: "find-password",
      //   element: <FindPassword />,
      // }, // 비밀번호 찾기

            {
        path: "customercenter",
        element: <CustomerCenter />
      },

                  {
        path: "commonq",
        element: <CommonQ />
      },

            {
        path: "timer",
        element: <Timer />,
      }, // 테스트용
    ],
  },
]);

export default router;
