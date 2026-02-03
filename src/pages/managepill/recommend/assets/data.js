export const MOCK_RECOMMENDATIONS = [
  {
    id: 1,
    targetPill: "감기약",
    title: "회복을 돕는 면역력 강화 조합",
    combinedPills: [
      { id: 101, name: "아연 영양제", effect: "면역 기능", img: "/path/to/img" },
      { id: 102, name: "칼슘", effect: "뼈 건강", img: "/path/to/img" },
      { id: 103, name: "철분", effect: "에너지 생성", img: "/path/to/img" },
      { id: 104, name: "비타민C", effect: "피로 회복", img: "/path/to/img" }
    ],
    mainDescription: "감기를 위해 담으신 약과 어울리는 조합이에요!\n회복을 돕는 아연 성분이 포함된 영양제와 면역력 증진에 좋은 칼슘과 철분 영양제를 조합했습니다.",
    subDescription: "칼슘과 철분은 서로 흡수를 방해하니 3시간 간격으로 복용해주세요."
  },
  {
    id: 2,
    targetPill: "오메가3",
    title: "눈 건강 시너지 조합",
    combinedPills: [
      { id: 201, name: "루테인", effect: "황반 색소 유지", img: "/path/to/img" },
      { id: 202, name: "비타민A", effect: "야간 시력 보호", img: "/path/to/img" }
    ],
    mainDescription: "혈행 개선을 위해 담으신 오메가3와 루테인을 함께 드셔보세요.\n지용성 영양소들이라 함께 복용 시 흡수율이 높아집니다.",
    subDescription: "식사 직후에 함께 복용하는 것이 가장 효과적입니다."
  }
];