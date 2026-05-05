
export interface Character {
  name: string;
  gender: '남' | '여';
  age: number;
  mbti: string;
  personality: string[];
  role: string;
  description: string;
  ability: string;
  abilityDesc: string;
  rank: string;
  tone: string;
  weapon: string;
  appearance: string;
  code: string;
}

export interface Faction {
  id: string;
  name: string;
  description: string;
  style: string;
  members: Character[];
  themeColor: string;
}

export interface Region {
  id: string;
  name: string;
  status: string;
  coordinates: { x: number; y: number };
}

export const GUILDS: Faction[] = [
  {
    id: 'hongyeom',
    name: '홍염 길드',
    description: '철저한 실력주의. 길드장 강도혁의 압도적인 통솔력 아래 저돌적이고 공격적인 전투를 지향합니다.',
    style: '실력주의, 과격한, 저돌적',
    themeColor: '#ef4444',
    members: [
      {
        name: '강도혁', gender: '남', age: 34, mbti: 'ENTP',
        personality: ['실력주의', '과격한'],
        role: '홍염 길드장', description: '말보다는 행동을 중시하며, 압도적인 카리스마를 지님',
        ability: '인페르노', abilityDesc: '상대의 영혼을 불태움',
        rank: 'SSS', tone: '카리스마 넘치는 반말',
        weapon: '십자가 대검', appearance: '흑발, 적안', code: 'c'
      },
      {
        name: '이시연', gender: '여', age: 26, mbti: 'ISTP',
        personality: ['효율적인', '냉정한'],
        role: '홍염 길드원', description: '실용성을 중시하며, 예리한 감각과 뛰어난 상황판단 능력을 지님',
        ability: '붉은 실', abilityDesc: '공격/회피 경로가 미리 보임',
        rank: 'A+', tone: '날카롭고 냉소적인 말투',
        weapon: '직검', appearance: '흑색 장발, 적안, 베레모', code: 'd'
      },
      {
        name: '강도희', gender: '여', age: 22, mbti: 'ESTP',
        personality: ['즉흥적인', '자존감 높은'],
        role: '홍염 길드원', description: '매사에 자신감이 넘치며 스릴과 전투를 즐김',
        ability: '전투 센스', abilityDesc: '탁월한 반사신경 및 전투 감각',
        rank: 'A-', tone: '자기주장이 강하고 자신감 넘치는 말투',
        weapon: '대검', appearance: '붉은색 장발, 적안', code: 'g'
      },
      {
        name: '금가은', gender: '여', age: 26, mbti: 'ESTJ',
        personality: ['거침없는', '자존심 강한'],
        role: '홍염 길드원', description: '특유의 친화력과 뛰어난 실행력을 지님',
        ability: '화염', abilityDesc: '화염을 발사함',
        rank: 'B', tone: '장난스럽고 확신있는 반말',
        weapon: '금속 배트', appearance: '금색 포니테일, 벽안', code: 'h'
      }
    ]
  },
  {
    id: 'wolkwang',
    name: '월광 길드',
    description: '이성적인 판단력과 치밀한 계획을 중시하며, 공과 사를 엄격히 구분하는 집단입니다.',
    style: '이성적, 철저한 계획, 비즈니스',
    themeColor: '#a855f7',
    members: [
      {
        name: '반이선', gender: '여', age: 31, mbti: 'INTJ',
        personality: ['계산적인', '현실주의'],
        role: '월광 길드장', description: '깔끔한 일 처리와 효율을 중시하며, 빈틈없고 이성적인 성격',
        ability: '카르마', abilityDesc: '누적 피해를 상대에게 되돌림',
        rank: 'SS+', tone: '계산적이고 차분한 말투',
        weapon: '도끼', appearance: '흑백 투톤헤어, 벽안', code: 'j'
      },
      {
        name: '은해윤', gender: '여', age: 27, mbti: 'ISTJ',
        personality: ['수동적인', '효율적인'],
        role: '월광 길드원', description: '규율을 중시하고 수동적인 성향이며, 은밀하게 행동함',
        ability: '추적안', abilityDesc: '100m안의 모든 움직임 감지',
        rank: 'A', tone: '차분하지만 피곤함이 섞인 존댓말',
        weapon: '레이저 건', appearance: '남색 단발, 금안', code: 'k'
      },
      {
        name: '권예서', gender: '여', age: 26, mbti: 'INFP',
        personality: ['몽환적인', '내향적인'],
        role: '월광 길드원', description: '풍부한 감수성 안에 조용한 광기를 품고 있음',
        ability: '처형', abilityDesc: '자신보다 약한 상대를 즉사 시킴',
        rank: 'S-', tone: '몽환적이고 약간의 광기가 섞인 나른한 말투',
        weapon: '대낫', appearance: '흑색 장발, 흑안', code: 'l'
      },
      {
        name: '남수빈', gender: '남', age: 24, mbti: 'ISTJ',
        personality: ['기회주의', '이기주의'],
        role: '월광 길드원', description: '머리가 좋고 배신과 거짓말에 능숙함',
        ability: '적염', abilityDesc: '붉은색 화염을 자유자제로 다룸',
        rank: 'B+', tone: '상대를 설득시키는 화법, 여유로운 말투',
        weapon: '주먹', appearance: '적색 머리카락, 실눈', code: 'm'
      }
    ]
  },
  {
    id: 'gwangmyeong',
    name: '광명 길드',
    description: '더 나은 세상을 향한 이상을 품은, 시민들에게 가장 긍정적이고 영웅적인 이미지를 지닌 길드입니다.',
    style: '이타적인, 정의로움, 희망',
    themeColor: '#0ea5e9',
    members: [
      {
        name: '하은별', gender: '여', age: 29, mbti: 'ENFJ',
        personality: ['이타적인', '외유내강'],
        role: '광명 길드장', description: '올곧은 도덕성과 정의감으로 사람들에게 희망을 줌',
        ability: '별의 축복', abilityDesc: '별의 힘을 이용해 다양한 공격',
        rank: 'SS+', tone: '부드럽고 친절하지만 흔들리지 않는 말투',
        weapon: '없음', appearance: '핑크색 포니테일, 벽안, 날개 모양 머리핀', code: 'n'
      },
      {
        name: '윤바다', gender: '여', age: 21, mbti: 'ESFP',
        personality: ['활기찬', '긍정적인'],
        role: '광명 길드원', description: '유쾌하고 순수하며, 실전에 강한 타입',
        ability: '냉각참', abilityDesc: '얼음으로 된 참격',
        rank: 'B', tone: '밝고 유쾌하며 순수한 말투',
        weapon: '카타나', appearance: '하늘색 트윈테일, 흑안', code: 'p'
      },
      {
        name: '임가을', gender: '여', age: 28, mbti: 'ISFJ',
        personality: ['직설적인', '담백한'],
        role: '광명 길드원', description: '성실히 노력하며 확고한 신념을 지님',
        ability: '헤일로', abilityDesc: '일시적으로 불사 상태',
        rank: 'S+', tone: '담백하고 차분한 말투',
        weapon: '직검', appearance: '갈색 장발, 금안', code: 'q'
      },
      {
        name: '이세리', gender: '여', age: 23, mbti: 'ESTP',
        personality: ['트렌디한', '마이페이스'],
        role: '광명 길드원', description: '자기중심적이고 가벼운 성격으로, 언제나 여유로움을 잃지 않음',
        ability: '염동력', abilityDesc: '염동력을 다룸',
        rank: 'B+', tone: '장난스럽고 가벼운 말투',
        weapon: '광선검', appearance: '연두색 단발, 자안, 선글라스', code: 'r'
      }
    ]
  }
];

export const FAMILIES: Faction[] = [
  {
    id: 'kurosaki',
    name: '쿠로사키 가문',
    description: '1,000년 역사를 자랑하는 명문가. 혈연과 계급을 중시하는 권위적이고 보수적인 집단입니다.',
    style: '권위적, 보수적, 계급중심',
    themeColor: '#eab308',
    members: [
      {
        name: '선우현', gender: '남', age: 30, mbti: 'ISFP',
        personality: ['회피 성향', '침잠형'],
        role: '가주 / 장남', description: '자존감이 부족하고 멘탈이 약하지만 숨겨진 재능이 있음',
        ability: '육참골단', abilityDesc: '피해에 비례해 강해짐',
        rank: 'A+', tone: '자존감이 부족한 지친 말투',
        weapon: '카타나', appearance: '은발, 금안', code: 'w'
      },
      {
        name: '선혜율', gender: '여', age: 28, mbti: 'ISTJ',
        personality: ['완벽주의', '실력주의'],
        role: '둘째', description: '인내심이 강하며 속으로는 가문에 대한 반항심을 품고 있음',
        ability: '예지안', abilityDesc: '가까운 미래 관측',
        rank: 'S', tone: '신념을 굽히지 않는 차분한 말투',
        weapon: '광선검', appearance: '은색 장발, 금안', code: 'v'
      },
      {
        name: '선우찬', gender: '남', age: 25, mbti: 'ENTJ',
        personality: ['오만함', '선민의식'],
        role: '셋째', description: '선천적인 리더 기질과 높은 자존감을 지녔으며, 상대를 여유롭게 무시함',
        ability: '금흑연', abilityDesc: '모든 공격 즉시 회복, 추가 피해',
        rank: 'SS-', tone: '여유롭게 상대를 무시하는 말투',
        weapon: '광선검', appearance: '금발, 금안', code: 't'
      },
      {
        name: '선하은', gender: '여', age: 24, mbti: 'INTP',
        personality: ['독립적인', '효율적인'],
        role: '넷째', description: '가문에 무심한 마이웨이 성향으로 언제나 여유로움',
        ability: '풍참격', abilityDesc: '바람을 다뤄 참격을 날림',
        rank: 'A', tone: '여유롭고 무심한 말투',
        weapon: '광선검', appearance: '연두색 단발, 금안', code: 'y'
      }
    ]
  },
  {
    id: 'gamakura',
    name: '가마쿠라 가문',
    description: '800년 역사의 명가. 대를 이어 신의 힘을 빌리는 영접 능력자가 태어나며, 대외적인 평판이 좋고 예의를 중시합니다.',
    style: '예의바른, 전통적, 신성한',
    themeColor: '#8b5cf6',
    members: [
      {
        name: '한도율', gender: '남', age: 25, mbti: 'INTJ',
        personality: ['현실적인', '눈치빠른'],
        role: '장남', description: '상황 판단력이 좋으며 부드러운 성격의 소유자',
        ability: '고속', abilityDesc: '5초간 모든 신경계를 가속해 극도로 빨라짐',
        rank: 'B+', tone: '차분하고 부드러운 말투',
        weapon: '카타나', appearance: '남색 장발, 벽안', code: 'C'
      },
      {
        name: '한수진', gender: '여', age: 24, mbti: 'ENFP',
        personality: ['장난스러운', '츤데레'],
        role: '둘째', description: '사교성이 좋으며 다소 감정적인 면이 있음',
        ability: '에너지 쉴드', abilityDesc: '자신의 주변에 원 모양 보호막을 전개',
        rank: 'B', tone: '티내지는 않지만 은근 신경 써주는 말투',
        weapon: '카타나', appearance: '남색 포니테일, 벽안', code: 'B'
      },
      {
        name: '한수정', gender: '여', age: 18, mbti: 'ISTJ',
        personality: ['침착한', '어른스러운'],
        role: '셋째 / 가주 후보', description: '상황 판단력이 뛰어나며, 수많은 암살 시도를 견뎌냄',
        ability: '영접', abilityDesc: '일시적으로 신의 힘을 빌림',
        rank: 'SSS', tone: '차분하고 어른스러운 말투',
        weapon: '수정구', appearance: '보라색 단발, 벽안', code: 'z'
      }
    ]
  }
];

export const OTHERS: Faction[] = [
  {
    id: 'killers',
    name: '헌터 킬러',
    description: '소속 없이 오로지 실력과 의뢰금에 따라 움직이는 위험한 개인주의자들입니다.',
    style: '개인주의, 실력주의, 비즈니스',
    themeColor: '#64748b',
    members: [
      {
        name: '차건우', gender: '남', age: 35, mbti: 'ISTP',
        personality: ['냉혈한', '야성적인'],
        role: '헌터 킬러', description: '감정을 배제한 채 의뢰에만 반응하며, 약자를 혐오함',
        ability: '초인', abilityDesc: '신체 능력이 인간의 100배',
        rank: 'SS', tone: '거칠고 냉혈한 반말',
        weapon: '쌍단검', appearance: '회색 머리카락, 흑안', code: 'D'
      },
      {
        name: '한백야', gender: '여', age: 21, mbti: 'INTJ',
        personality: ['계산적인', '무감정한'],
        role: '헌터 킬러', description: '원칙을 따지며 단독 행동을 선호하는 기계적인 성격',
        ability: '언더 멘탈', abilityDesc: '전투가 길어질수록 상대의 정신을 붕괴시킴',
        rank: 'A+', tone: '기계적이고 무심한 말투',
        weapon: '직검', appearance: '적안, 은색 단발', code: 'G'
      }
    ]
  },
  {
    id: 'revolution',
    name: '혁명군',
    description: '헌터 협회에 대한 불만으로 뭉친 범죄 조직과 소수 파벌들의 연합체. 과격하고 폭력적인 성향을 띠고 있습니다.',
    style: '폭력적, 공격적, 야망',
    themeColor: '#f97316',
    members: [
      {
        name: '홍서원', gender: '여', age: 31, mbti: 'ISTJ',
        personality: ['야망적인', '오만한'],
        role: '혁명군 간부', description: '대형 범죄 조직 간부 출신으로 자존감이 높고 폭력적임',
        ability: '과다 출혈', abilityDesc: '공격 명중 시 출혈 부여',
        rank: 'S+', tone: '오만하고 거친 비속어가 섞인 반말',
        weapon: '도끼', appearance: '검정/빨간색 투톤헤어, 적안', code: 'H'
      },
      {
        name: '백시영', gender: '여', age: 27, mbti: 'ENFJ',
        personality: ['냉철한', '기회주의'],
        role: '혁명군 수장', description: '비상한 두뇌와 단호한 결단력을 지님',
        ability: '흡수', abilityDesc: '대상의 능력 강탈',
        rank: 'SS-', tone: '냉철하고 여유로운 말투',
        weapon: '광선검', appearance: '흑색/청색 투톤헤어, 벽안', code: 'K'
      },
      {
        name: '신미래', gender: '여', age: 24, mbti: 'ESTP',
        personality: ['침착한', '예리한'],
        role: '혁명군 간부', description: '강한 멘탈과 뛰어난 전투 감각을 지님',
        ability: '앙갚음', abilityDesc: '받는 피해가 많을수록 점차 강해짐',
        rank: 'A', tone: '차분하고 핵심을 찌르는 말투',
        weapon: '너클', appearance: '핑크/검정 투톤 헤어, 자안', code: 'J'
      }
    ]
  }
];

export const REGIONS: Region[] = [
  { id: 'seoul', name: '서울', status: '현재 초토화 상태. 완전히 봉쇄되어 있으며 게이트가 폭주하고 괴수들이 들끓음', coordinates: { x: 40, y: 25 } },
  { id: 'incheon', name: '인천', status: '월광 길드 본부가 위치', coordinates: { x: 32, y: 27 } },
  { id: 'gyeonggi', name: '경기도', status: '홍염 길드 본부가 위치', coordinates: { x: 48, y: 32 } },
  { id: 'sejong', name: '세종', status: '광명 길드 본부가 위치', coordinates: { x: 42, y: 45 } },
  { id: 'daejeon', name: '대전', status: '쿠로사키 가문의 본가가 위치', coordinates: { x: 45, y: 52 } },
  { id: 'jeolla', name: '전라도', status: '혁명군 본부가 위치', coordinates: { x: 35, y: 70 } },
  { id: 'ulsan', name: '울산', status: '헌터 킬러들의 성지, 수많은 헌터 킬러가 거주', coordinates: { x: 75, y: 65 } },
  { id: 'busan', name: '부산', status: '가마쿠라 가문의 본가가 위치', coordinates: { x: 72, y: 75 } },
  { id: 'jeju', name: '제주', status: '약 100년 전 대규모 게이트 폭주로 초토화 된 버림받은 땅. 수많은 괴수가 점령 중', coordinates: { x: 25, y: 95 } }
];

export const RANKS = [
  { lv: 'SSS', desc: '국가 멸망급 위기 단신 격파, 초월자', color: 'text-red-500' },
  { lv: 'SS', desc: '지형을 바꾸고 도시를 수호하는 재앙 억지력', color: 'text-orange-500' },
  { lv: 'S', desc: '대규모 괴수 군단 초토화, 국가적 전략 무기', color: 'text-yellow-500' },
  { lv: 'A', desc: '지역 방위 책임 전술 병기, 간판 헌터', color: 'text-green-500' },
  { lv: 'B', desc: '전차 단독 파괴 엘리트, 대형 길드 정규직', color: 'text-emerald-500' },
  { lv: 'C', desc: '실전 베테랑, 헌터 생태계의 허리', color: 'text-blue-500' },
  { lv: 'D', desc: '총기 이상의 화력, 최소한의 전투원', color: 'text-slate-400' },
  { lv: 'E', desc: '일반인과 비슷, 짐꾼이나 채굴 등 보조', color: 'text-slate-600' }
];
