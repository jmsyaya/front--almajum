import tylenol from "../assets/tylenol.jpg"
import omega3 from "../assets/omega3.jpg"
import vitaminC from "../assets/vitaminC.jpg"
import advil from "../assets/advil.png"
import magnesium from "../assets/magnesium.jpg"
import lutein from "../assets/lutein.jpg"

export const MOCK_ITEMS = [
  {
    id: 1,
    name: "타이레놀",
    category: "약",
    efficacy: "해열, 진통, 소염",
    dosage: "1일 3~4회, 1~2정씩",
    caution: "음주 후 복용 절대 금지",
    img: tylenol
  },
  {
    id: 2,
    name: "오메가3",
    category: "영양제",
    efficacy: "혈행 개선, 눈 건강",
    dosage: "1일 1회, 1캡슐 식후",
    caution: "어패류 알레르기 주의",
    img: omega3
  },
  {
    id: 3,
    name: "비타민C 1000",
    category: "영양제",
    efficacy: "결합조직 형성과 기능유지",
    dosage: "1일 1회, 1정 식사 중",
    caution: "공복 복용 시 속쓰림 유발",
    img: vitaminC
  },
  {
    id: 4,
    name: "애드빌",
    category: "약",
    efficacy: "근육통, 감기로 인한 통증",
    dosage: "1일 3회, 식후 복용",
    caution: "위장 장애가 나타날 수 있음",
    img: advil
  },
  {
    id: 5,
    name: "마그네슘",
    category: "영양제",
    efficacy: "에너지 이용, 신경 유지",
    dosage: "1일 1회, 저녁 식후",
    caution: "과다 복용 시 설사 유발",
    img: magnesium
  },
  {
    id: 6,
    name: "루테인",
    category: "영양제",
    efficacy: "황반 색소 밀도 유지",
    dosage: "1일 1회, 식사 직후",
    caution: "흡연자는 전문가와 상담 권장",
    img: lutein
  }
];