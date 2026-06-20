// Mock data for the Wanted app UI kit (fictional content, Wanted-style).
window.WANTED_JOBS = [
  { id: 1, role: '프로덕트 디자이너', company: '토스', logo: 'T', location: '서울 강남구', career: '경력 3~7년',
    type: '정규직', reward: '합격축하금 200만원', badges: ['정규직'], accent: 'violet', tags: ['Figma','디자인시스템','B2C'],
    bookmarked: false, dday: 'D-7', match: 92, applicants: 48 },
  { id: 2, role: '프론트엔드 개발자', company: '당근', logo: 'C', location: '서울 서초구', career: '경력 5년 이상',
    type: '정규직', reward: '합격축하금 100만원', badges: ['정규직','신입가능'], accent: 'primary', tags: ['React','TypeScript','Next.js'],
    bookmarked: true, dday: '상시', match: 88, applicants: 132 },
  { id: 3, role: 'AI 리서치 엔지니어', company: '네이버', logo: 'N', location: '경기 성남시', career: '경력 무관',
    type: '정규직', reward: '합격축하금 300만원', badges: ['정규직'], accent: 'cyan', tags: ['Python','LLM','PyTorch'],
    bookmarked: false, dday: 'D-3', match: 81, applicants: 64 },
  { id: 4, role: '그로스 마케터', company: '쿠팡', logo: 'C', location: '서울 송파구', career: '경력 2~5년',
    type: '정규직', reward: '합격축하금 150만원', badges: ['정규직'], accent: 'lime', tags: ['Growth','퍼포먼스','데이터'],
    bookmarked: false, dday: 'D-14', match: 76, applicants: 27 },
  { id: 5, role: '백엔드 개발자', company: '배달의민족', logo: 'B', location: '서울 송파구', career: '경력 3년 이상',
    type: '정규직', reward: '합격축하금 100만원', badges: ['정규직'], accent: 'primary', tags: ['Java','Spring','MSA'],
    bookmarked: false, dday: 'D-5', match: 84, applicants: 91 },
];

window.WANTED_CATEGORIES = [
  { value: 'all', label: '전체', icon: null },
  { value: 'dev', label: '개발', icon: 'code' },
  { value: 'design', label: '디자인', icon: 'palette' },
  { value: 'pm', label: '기획·PM', icon: 'document' },
  { value: 'marketing', label: '마케팅', icon: 'megaphone' },
  { value: 'data', label: '데이터', icon: 'storage' },
];
