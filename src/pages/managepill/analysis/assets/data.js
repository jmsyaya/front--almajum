import vitaminC from '../assets/vitaminC.jpg'
import calcium from '../assets/ca.jpg'
import iron from '../assets/fe.jpg'

// 임시 데이터
export const MOCK_ANALYSIS_DATA = {
  duplicate: [
    { 
      id: 1, 
      name: "멀티비타민", 
      dosage: "1회 500mg", 
      img: vitaminC
    },
    { 
      id: 2, 
      name: "메가비타민", 
      dosage: "1회 1000mg", 
      img: vitaminC 
    },
    { 
      id: 3, 
      name: "감기약", 
      dosage: "1회 500mg", 
      img: vitaminC
    },
    { 
      id: 4, 
      name: "C-복합체", 
      dosage: "1회 250mg", 
      img: vitaminC
    },
    { 
      id: 5, 
      name: "에너지붐", 
      dosage: "1회 300mg", 
      img: vitaminC
    },
  ],
  conflict: [
    { 
      id: 4, 
      name: "액상철분", 
      dosage: "철분", 
      img: iron
    },
    { 
      id: 5, 
      name: "구연산칼슘", 
      dosage: "칼슘", 
      img: calcium
    },
  ]
};
