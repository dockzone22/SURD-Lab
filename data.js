// data.js - Content database for SURD Lab
// Easily edit this file to update the website content.

const SURD_DATA = {
  labName: {
    en: "Smart Urban housing Renewal & Development Laboratory (SURD Lab)",
    kr: "스마트도시주택정비및개발연구실",
    abbr: "SURD Lab"
  },
  university: {
    kr: "서울시립대학교 도시공학과",
    en: "Department of Urban Planning and Design, University of Seoul"
  },

  // Hero Tagline (Exact 6 lines requested)
  tagline: [
    "칼로 잰 듯 나누어 떨어지지 않는 무리수처럼,",
    "우리가 사는 도시는 단순하지 않습니다.",
    "정답이 없어 보이는 그 복잡함 속에서",
    "우리는 오히려 더 깊이 파고듭니다.",
    "",
    "SURD Lab은 도시의 복잡함을 단순하게 만들려 하지 않습니다.",
    "그 안에서 더 나은 답을 찾아갑니다."
  ],

  // Key Statistics
  stats: [
    { labelKr: "연구원 수", labelEn: "Members", value: "51", icon: "users" },
    { labelKr: "발표 논문", labelEn: "Publications", value: "124", icon: "file-text" },
    { labelKr: "수행 완료 과제", labelEn: "Completed Projects", value: "11", icon: "briefcase" },
    { labelKr: "설립 연도", labelEn: "Year Founded", value: "2003", icon: "calendar" }
  ],

  // About Section
  about: {
    philosophyKr: "SURD Lab은 급변하는 도시 환경 속에서 발생하는 주택, 인프라, 지역 쇠퇴 문제를 해결하기 위해 스마트 기술과 데이터 기반 분석을 적용합니다. 우리는 단순히 물리적인 정비를 넘어, 도시 구성원들의 삶의 질을 높이고 환경적 지속가능성을 확보할 수 있는 정책과 기술적 솔루션을 함께 고민합니다.",
    philosophyEn: "SURD Lab applies smart technology and data-driven analysis to resolve housing, infrastructure, and urban decline issues occurring in rapidly changing urban environments. Beyond mere physical renewal, we explore policy and technical solutions that enhance the quality of life for urban residents and secure environmental sustainability.",
    piWelcomeKr: "안녕하세요. 스마트도시주택정비및개발연구실(SURD Lab)의 지도교수 남진입니다. 우리 연구실은 복잡하고 다차원적인 도시 문제를 무리수(Surd)처럼 있는 그대로 받아들이고, 실질적이고 과학적인 분석을 통해 해답을 모색하는 학문 공동체입니다. 스마트 기술, 빅데이터, 공간 통계를 활용하여 더 살기 좋고 포용적인 도시의 미래를 함께 그려나갈 인재들을 환영합니다.",
    piWelcomeEn: "Welcome to the Smart Urban Renewal & Development Laboratory (SURD Lab). I am Professor Jin Nam. Our lab is an academic community that embraces complex, multidimensional urban issues as they are—much like irrational numbers (surds)—and seeks practical, scientific solutions through rigorous analysis. We welcome creative minds to join us in shaping a better, more inclusive urban future using smart technologies, big data, and spatial statistics.",
    piPhoto: "" // Empty to trigger the placeholder
  },

  // Research Areas
  research: {
    areas: [
      {
        id: "Renewal",
        titleKr: "도시개발 및 도시정비",
        titleEn: "Urban Renewal & Reconstruction",
        shortDescKr: "기성시가지의 지속가능한 개발·정비 전략과 실행방안",
        shortDescEn: "Sustainable development and renewal strategies for established urban areas.",
        descKr: "국내외 대도시의 기성시가지의 도시개발과 도시정비 전략, 계획기법, 금융구조 및 사업성을 폭넓게 연구합니다. 재개발·재건축을 비롯한 다양한 정비·개발사업의 제도와 추진 과정을 분석하고, 물리적 환경뿐만 아니라 지역의 사회·경제적 여건을 종합적으로 개선할 수 있는 실행방안을 모색합니다.",
        descEn: "Moving away from traditional total-demolition redevelopment, we establish tailored renewal strategies for aged residential areas using big data and smart sensors. We conduct research on automated building degradation diagnosis, optimization of public facility distribution, and housing performance upgrades resilient to climate change."
      },
      {
        id: "Housing Market",
        titleKr: "주택시장 분석 및 주택정책",
        titleEn: "Housing Market Analysis & Housing Policy",
        shortDescKr: "주택시장의 작동 원리와 주거문제를 분석하고 정책적 대안 모색",
        shortDescEn: "Analyzing the functioning principles of the housing market and addressing housing issues to develop policy alternatives.",
        descKr: "주택시장의 수요와 공급, 주거선택과 이동, 주택가격과 임대시장의 작동 원리를 이론 및 실증분석을 통해 연구합니다. 주택시장 변화와 다양한 주거문제를 진단하고, 주거 안정성과 정책의 실효성을 높이기 위한 주택정책의 방향을 모색합니다.",
        descEn: "We conduct theoretical and empirical research on housing supply and demand, residential choice and mobility, housing prices, and rental market dynamics. Our research diagnoses changes and challenges in housing markets and explores policies that promote residential stability and improve policy effectiveness"
      },
      {
        id: "Urban and Housing Development Analysis",
        titleKr: "도시·주택 개발사업 분석",
        titleEn: "Urban and Housing Development Analysis",
        shortDescKr: "도시·주택 개발사업의 계획, 금융구조 및 사업성 종합적 분석 ",
        shortDescEn: "Analyzing urban and housing development projects in terms of planning, financial structure, and feasibility.",
        descKr: "도시 및 주택 개발사업의 계획과 실행 과정에서 요구되는 사업성 분석, 금융기법, 제도 및 정책을 연구합니다. 시장성과 공공성을 함께 고려하여 실제 개발사업과 정책 결정에 활용할 수 있는 분석체계와 실행전략을 제시하고자 합니다.",
        descEn: "We study project feasibility, financing methods, institutions, and policies involved in the planning and implementation of urban and housing development projects. By considering both market viability and public value, we aim to develop analytical frameworks and implementation strategies applicable to real-world projects and policy decisions."
      }
    ],
    projects: [
      {
        titleKr: "서울대도시권 공간 불균형 완화를 위한 생활이동기반의 도시활동 복합화 모델 개발 : 직·주·락 활동 복합을 중심으로",
        titleEn: "",
        period: "2025.03–2028.02",
        stageKr: "기초연구",
        stageEn: "Basic Research",
        status: "ongoing"
      },
      {
        titleKr: "미래혁신성장 스마트시티 교육연구단",
        titleEn: "",
        period: "2020.09–2027.08",
        stageKr: "응용연구",
        stageEn: "Applied Research",
        status: "ongoing"
      },
      {
        titleKr: "친환경 도시재생을 위한 적정개발밀도 산정모델과 용적이양기법 개발",
        titleEn: "",
        period: "2018.11–2021.10",
        stageKr: "기초연구",
        stageEn: "Basic Research",
        status: "completed"
      },
      {
        titleKr: "친환경 도시재생을 위한 적정개발밀도 산정모델과 용적이양기법 개발",
        titleEn: "",
        period: "2015.11–2018.10",
        stageKr: "기초연구",
        stageEn: "Basic Research",
        status: "completed"
      },
      {
        titleKr: "친환경 도시재생을 위한 적정개발밀도 산정모델과 용적이양기법 개발",
        titleEn: "",
        period: "2012.05–2015.04",
        stageKr: "기초연구",
        stageEn: "Basic Research",
        status: "completed"
      },
      {
        titleKr: "지역자산을 활용한 지역 맞춤형 도시재생 기법 연구",
        titleEn: "",
        period: "2014.05–2017.04",
        stageKr: "기타",
        stageEn: "Other",
        status: "completed"
      },
      {
        titleKr: "미래지향형 창조도시재생 인재 육성팀",
        titleEn: "",
        period: "2013.09–2020.08",
        stageKr: "기타",
        stageEn: "Other",
        status: "completed"
      }
    ]
  },

  // Members Section
  members: {
    pi: {
      nameKr: "남진 교수",
      nameEn: "Prof. Jin Nam",
      initials: "JN",
      roleKr: "지도교수 / 공학박사",
      roleEn: "Principal Investigator / Ph.D.",
      image: "./assets/jin_nam.jpg",
      email: "jnam@uos.ac.kr",
      office: "Professor Nam Jin's Office: Baebong Hall, Room 301 / 배봉관 301호",
      bioKr: "남진 교수는 서울시립대학교 도시공학과를 졸업하고 동 대학원에서 석사, 일본 요코하마국립대학(Yokohama National University)에서 도시계획학 박사 학위를 취득하였습니다. 서울시립대학교 도시공학과 교수로 재직 중이며, 도시정비 및 개발, 주택시장, 스마트시티 분야에서 다수의 핵심 국책 연구 과제를 수행하고 있습니다.",
      bioEn: "Prof. Jin Nam received his B.S. in Urban Engineering from the University of Seoul, M.S. from University of Seoul, and Ph.D. in Urban Planning from the University of Yokohama. He is a professor at the University of Seoul, actively conducting major national R&D projects focusing on smart urban renewal, housing redevelopment policies, and spatial economics.",
      education: [
        {
          kr: "일본 요코하마국립대학 도시계획학 박사",
          en: "Yokohama National University, Ph.D. in Urban Planning"
        },
        {
          kr: "서울시립대학교 대학원 도시공학 석사",
          en: "University of Seoul, M.S. in Urban Planning and Design"
        },
        {
          kr: "서울시립대학교 도시공학과 학사",
          en: "University of Seoul, B.S. in Urban Planning and Design"
        },
        {
          kr: "서울특별시 도시계획위원회 위원",
          en: "Seoul Metropolitan City Planning Committee Member"
        },
        {
          kr: "KB부동산신탁 사외이사"
        },
        {
          kr: "前) 한국도시부동산학회 회장"
        },
        {
          kr: "그 외 주요 학회 이사, 공공기관 자문위원 및 정비사업 총괄계획가 등 경력 다수"
        }
      ]
    },
    researchProfessors: [
      {
        nameKr: "김진하 교수",
        nameEn: "Prof. Jinha Kim",
        initials: "JK",
        roleKr: "연구교수",
        roleEn: "Research Professor",
        image: "./assets/alumni/jinha_kim.jpg",
        email: "k_jinha@uos.ac.kr",
        office: "Baebong Hall, Room 315 / 배봉관 315호",
        bioKr: "김진하 교수는 도시와 주택을 둘러싼 다양한 현상을 연구하며, 관련 정책과 실무적 과제에 관심을 두고 있습니다.",
        bioEn: "Prof. Jinha Kim conducts research on a range of issues related to cities and housing, with an interest in relevant policy and practical challenges.",
        education: [
          "서울시립대학교 도시공학과 졸업 (B.S. in Urban Planning and Design, UOS)",
          "동 대학원 석·박사 졸업 (M.S. & Ph.D. in Urban Planning and Design, UOS)"
        ]
      },
      {
        nameKr: "이정현 교수",
        nameEn: "Prof. Junghyun Lee",
        initials: "JL",
        roleKr: "연구교수",
        roleEn: "Research Professor",
        image: "",
        email: "jh9410@uos.ac.kr",
        office: "Baebong Hall, Room 315 / 배봉관 315호",
        bioKr: "이정현 연구교수는 스마트 도시정비 및 주택 정책 분석 분야를 연구하고 있습니다.",
        bioEn: "Prof. Junghyun Lee conducts research on smart urban renewal and housing policy analysis.",
        education: [
          "서울시립대학교 도시공학과 석·박사 졸업 (M.S. & Ph.D. in Urban Planning and Design, UOS)"
        ]
      }
    ],
    phd: [
      {
        nameKr: "김성호",
        nameEn: "Seongho Kim",
        roleKr: "박사과정 (졸업)",
        roleEn: "Ph.D.",
        type: "full-time"
      },
      {
        nameKr: "김은광",
        nameEn: "Eunkwang Kim",
        roleKr: "박사과정 (수료)",
        roleEn: "Ph.D. Candidate",
        type: "full-time"
      },
      {
        nameKr: "이이주",
        nameEn: "Iiju Lee",
        roleKr: "박사과정 (수료)",
        roleEn: "Ph.D. candidate",
        type: "full-time"
      },
      {
        nameKr: "권영수",
        nameEn: "Youngsoo Kwon",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "full-time"
      },
      {
        nameKr: "최우진",
        nameEn: "Woojin Choi",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time"
      },
      {
        nameKr: "김기홍",
        nameEn: "Kihong Kim",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "LH 도시재생사업단"
      },
      {
        nameKr: "이일우",
        nameEn: "Ilwoo Lee",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "국민권익위원회"
      },
      {
        nameKr: "김재진",
        nameEn: "Jaejin Kim",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "가람감정평가법인"
      },
      {
        nameKr: "이재문",
        nameEn: "Jaemoon Lee",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "가람감정평가법인"
      },
      {
        nameKr: "박병옥",
        nameEn: "Byeongok Park",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "(주)하우드엔지니어링"
      },
      {
        nameKr: "송기욱",
        nameEn: "Kiwook Song",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "LH 연구원"
      },
      {
        nameKr: "민혜숙",
        nameEn: "Hyesook Min",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "한국자산관리공사(KAMCO)"
      },
      {
        nameKr: "박민수",
        nameEn: "Minsoo Park",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "(주)감정평가법인 이산"
      },
      {
        nameKr: "강대만",
        nameEn: "Daeman Kang",
        roleKr: "박사과정 (수료)",
        roleEn: "Ph.D. Candidate",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "이은숙",
        nameEn: "Eunsook Lee",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "김현철",
        nameEn: "Hyeoncheol Kim",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "안준영",
        nameEn: "Junyeong Ahn",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "김요한",
        nameEn: "Yohan Kim",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "류준영",
        nameEn: "Junyeong Ryu",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "한국산업단지공단"
      },
      {
        nameKr: "서윤정",
        nameEn: "Yoonjeong Seo",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "심재욱",
        nameEn: "Jaewook Shim",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "서울특별시 도시기반시설본부"
      },
      {
        nameKr: "이다원",
        nameEn: "Dawon Lee",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "김희진",
        nameEn: "Heejin Kim",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "윤혜림",
        nameEn: "Hyerim Yoon",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "송경일",
        nameEn: "Kyeongil Song",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "박미현",
        nameEn: "Mihyeon Park",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "고종환",
        nameEn: "Jongwhan Ko",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "국립소방연구원"
      },
      {
        nameKr: "류호덕",
        nameEn: "Hodeok Ryu",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "나우동인건축사사무소, 도시계획기술사협회 상임이사"
      },
      {
        nameKr: "원종혁",
        nameEn: "Jonghyeok Won",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "김혜민",
        nameEn: "Hyemin Kim",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "법무법인 송천"
      },
      {
        nameKr: "김정구",
        nameEn: "Jeonggu Kim",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "김선정",
        nameEn: "Seonjeong Kim",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "김권일",
        nameEn: "Kwonil Kim",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "(주)인토엔지니어링도시건축사사무소, 도시계획기술사"
      },
      {
        nameKr: "류인정",
        nameEn: "Injeong Ryu",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "(주)도시류, 도시계획기술사협회 상임이사"
      },
      {
        nameKr: "박동진",
        nameEn: "Dongjin Park",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "이수빈",
        nameEn: "Subin Lee",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      },
      {
        nameKr: "홍석기",
        nameEn: "Seokgi Hong",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: "(주)도시알고리즘 대표이사, 도시계획기술사협회 상임이사"
      },
      {
        nameKr: "이민현",
        nameEn: "Minhyeon Lee",
        roleKr: "박사과정",
        roleEn: "Ph.D. Student",
        type: "part-time",
        affiliation: ""
      }
    ],
    masters: [
      {
        nameKr: "이은지",
        nameEn: "Eunji Lee",
        roleKr: "석사과정",
        roleEn: "M.S. Student",
        type: "full-time"
      },
      {
        nameKr: "이채은",
        nameEn: "Chaeeun Lee",
        roleKr: "석사과정",
        roleEn: "M.S. Student",
        type: "full-time"
      },
      {
        nameKr: "정윤재",
        nameEn: "Yoonjae Jung",
        roleKr: "석사과정",
        roleEn: "M.S. Student",
        type: "full-time"
      },
      {
        nameKr: "황해운",
        nameEn: "Haewoon Hwang",
        roleKr: "석사과정",
        roleEn: "M.S. Student",
        type: "full-time"
      },
      {
        nameKr: "박서현",
        nameEn: "Seohyun Park",
        roleKr: "석사과정",
        roleEn: "M.S. Student",
        type: "full-time"
      },
      {
        nameKr: "신혜형",
        nameEn: "Hyehyung Shin",
        roleKr: "석사과정",
        roleEn: "M.S. Student",
        type: "full-time"
      },
      {
        nameKr: "윤호철",
        nameEn: "Hocheol Yun",
        roleKr: "석사과정",
        roleEn: "M.S. Student",
        type: "full-time"
      },
      {
        nameKr: "김지우",
        nameEn: "Jiwoo Kim",
        roleKr: "석사과정",
        roleEn: "M.S. Student",
        type: "full-time"
      },
      {
        nameKr: "오봉석",
        nameEn: "Bongseok Oh",
        roleKr: "석사과정",
        roleEn: "M.S. Student",
        type: "part-time"
      },
      {
        nameKr: "진수미",
        nameEn: "Soomi Jin",
        roleKr: "석사과정",
        roleEn: "M.S. Student",
        type: "part-time"
      },
      {
        nameKr: "이정훈",
        nameEn: "Jeonghoon Lee",
        roleKr: "석사과정",
        roleEn: "M.S. Student",
        type: "part-time",
        affiliation: "이지스자산운용"
      }
    ]
    /*
    비전일제 연구원(Part-time Researchers) 추가 방법:
    masters 또는 phd 배열 내에 아래의 형식으로 연구원 데이터 객체를 추가하시면
    자동으로 Members 페이지의 "비전일제 연구원" 섹션에 분리 렌더링됩니다.
    소속(affiliation) 정보가 기재된 경우에만 소속 열이 화면에 표시됩니다.

    예시:
    {
      nameKr: "홍길동",
      nameEn: "Gildong Hong",
      roleKr: "석사과정",
      roleEn: "M.S. Student",
      type: "part-time", // 반드시 소문자 "part-time"으로 기입
      affiliation: "서울도시공사" // 선택 입력 (소속 기관명)
    }
    */
  },

  // Alumni Section
  alumni: [
    {
      nameKr: "권예원",
      nameEn: "",
      photo: "./assets/alumni/yewon_kwon.jpg",
      affiliationKr: "서울특별시 기획조정실 재정담당관",
      bioKr: "(현) 서울특별시 기획조정실 재정담당관",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2026"
        }
      ]
    },
    {
      nameKr: "한지혜",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2019"
        },
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2024"
        }
      ]
    },
    {
      nameKr: "정재훈",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2019"
        },
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2026"
        }
      ]
    },
    {
      nameKr: "이정현",
      nameEn: "",
      affiliationKr: "서울시립대 도시공학과 연구교수",
      bioKr: "서울시립대 도시공학과 연구교수",
      currentMember: true,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2020"
        },
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2026"
        }
      ]
    },
    {
      nameKr: "권영필",
      nameEn: "",
      photo: "./assets/alumni/yeongpil_kwon.jpg",
      affiliationKr: "보통과이상 도시건축사사무소 대표",
      bioKr: "보통과이상 도시건축사사무소 대표",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2017"
        },
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2024"
        }
      ]
    },
    {
      nameKr: "류용상",
      nameEn: "",
      affiliationKr: "앤더스엔지니어링 대표",
      bioKr: "(현) 앤더스엔지니어링 대표\n(전) 동해종합기술공사 부사장, 한국종합기술 상무",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2009"
        },
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2021"
        }
      ]
    },
    {
      nameKr: "이지현",
      nameEn: "",
      photo: "./assets/alumni/jihyun_lee.jpg",
      affiliationKr: "경기도 정책보좌관",
      bioKr: "(현) 경기도 정책보좌관\n(전) 주택산업연구원 도시정비실장",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        },
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2021"
        }
      ]
    },
    {
      nameKr: "송선영",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2026"
        }
      ]
    },
    {
      nameKr: "이지현",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2011"
        }
      ]
    },
    {
      nameKr: "송정미",
      nameEn: "",
      affiliationKr: "서울특별시 신속통합기획과장",
      bioKr: "(현) 서울특별시 신속통합기획과장",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2026"
        }
      ]
    },
    {
      nameKr: "김창규",
      nameEn: "",
      photo: "./assets/alumni/changkyu_kim.jpg",
      affiliationKr: "서울특별시 도시공간본부장",
      bioKr: "(현) 서울특별시 도시공간본부장\n(전) 서울특별시 균형발전본부장",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2026"
        }
      ]
    },
    {
      nameKr: "천사라",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2011"
        }
      ]
    },
    {
      nameKr: "이광석",
      nameEn: "",
      photo: "./assets/alumni/kwangseok_lee.jpg",
      affiliationKr: "메이드그룹 대표이사",
      bioKr: "(현) 메이드그룹 대표이사\n(전) 서울특별시 정책특별보좌관",
      currentMember: false,
      degrees: [
        {
          degreeKr: "건축학박사",
          degreeEn: "Ph.D.",
          gradYear: "2025"
        },
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2003"
        }
      ]
    },
    {
      nameKr: "노영언",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2025"
        }
      ]
    },
    {
      nameKr: "이해인",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2025"
        }
      ]
    },
    {
      nameKr: "김경화",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2025"
        }
      ]
    },
    {
      nameKr: "노윤아",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2025"
        }
      ]
    },
    {
      nameKr: "신수경",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2008"
        }
      ]
    },
    {
      nameKr: "신수임",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2008"
        }
      ]
    },
    {
      nameKr: "박초롱",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2025"
        }
      ]
    },
    {
      nameKr: "최영운",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2024"
        }
      ]
    },
    {
      nameKr: "나기범",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2024"
        }
      ]
    },
    {
      nameKr: "장진하",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2024"
        }
      ]
    },
    {
      nameKr: "이재일",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2024"
        }
      ]
    },
    {
      nameKr: "유수민",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2024"
        }
      ]
    },
    {
      nameKr: "안애랑",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2024"
        }
      ]
    },
    {
      nameKr: "조성훈",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2024"
        }
      ]
    },
    {
      nameKr: "김은재",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2024"
        }
      ]
    },
    {
      nameKr: "조민주",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2024"
        }
      ]
    },
    {
      nameKr: "정홍",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2023"
        }
      ]
    },
    {
      nameKr: "한영민",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2023"
        }
      ]
    },
    {
      nameKr: "김민영",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2023"
        }
      ]
    },
    {
      nameKr: "김민지",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2023"
        }
      ]
    },
    {
      nameKr: "김은광",
      nameEn: "",
      currentMember: true,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2023"
        }
      ]
    },
    {
      nameKr: "안종현",
      nameEn: "",
      currentMember: true,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2010"
        }
      ]
    },
    {
      nameKr: "김상우",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2023"
        }
      ]
    },
    {
      nameKr: "김성휘",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2023"
        }
      ]
    },
    {
      nameKr: "정대혁",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2023"
        }
      ]
    },
    {
      nameKr: "주수빈",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2023"
        }
      ]
    },
    {
      nameKr: "오윤정",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2023"
        }
      ]
    },
    {
      nameKr: "오문현",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "정지우",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2023"
        }
      ]
    },
    {
      nameKr: "김도윤",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2023"
        }
      ]
    },
    {
      nameKr: "박민정",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "홍선기",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "성수연",
      nameEn: "",
      affiliationKr: "서울연구원 도시공간연구실",
      bioKr: "(현) 서울연구원 도시공간연구실",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "손수민",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "권재연",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "이이주",
      nameEn: "",
      currentMember: true,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "이종원",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2011"
        }
      ]
    },
    {
      nameKr: "이태영",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "안성재",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "조웅전",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "Bo DENG",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "김선정",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "이재국",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "Reach RIM",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "문규리",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "김나래",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2022"
        }
      ]
    },
    {
      nameKr: "김요한",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2021"
        }
      ]
    },
    {
      nameKr: "이수빈",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2021"
        }
      ]
    },
    {
      nameKr: "이수호",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2010"
        }
      ]
    },
    {
      nameKr: "김지연",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2021"
        }
      ]
    },
    {
      nameKr: "박인숙",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2021"
        }
      ]
    },
    {
      nameKr: "장제환",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2021"
        }
      ]
    },
    {
      nameKr: "김주영",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2020"
        }
      ]
    },
    {
      nameKr: "이다원",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2020"
        }
      ]
    },
    {
      nameKr: "허정문",
      nameEn: "",
      photo: "./assets/alumni/jeongmoon_heo.png",
      affiliationKr: "우대 E&P 사장",
      bioKr: "(현) 우대 E&P 사장\n(전) 수원도시공사 사장, LH 부산울산지역본부장 등",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2020"
        }
      ]
    },
    {
      nameKr: "정황호",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2010"
        }
      ]
    },
    {
      nameKr: "박미현",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2019"
        }
      ]
    },
    {
      nameKr: "강대만",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2018"
        }
      ]
    },
    {
      nameKr: "정필립",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2019"
        }
      ]
    },
    {
      nameKr: "남우림",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2019"
        }
      ]
    },
    {
      nameKr: "성진욱",
      nameEn: "",
      photo: "./assets/alumni/jinwook_sung.jpg",
      affiliationKr: "SH 도시연구원 수석연구원",
      bioKr: "(현) SH 도시연구원 수석연구원",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2019"
        }
      ]
    },
    {
      nameKr: "장하림",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2019"
        }
      ]
    },
    {
      nameKr: "이하연",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2018"
        }
      ]
    },
    {
      nameKr: "양만식",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2018"
        }
      ]
    },
    {
      nameKr: "장태현",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2018"
        }
      ]
    },
    {
      nameKr: "김사인",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2018"
        }
      ]
    },
    {
      nameKr: "전근철",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2018"
        }
      ]
    },
    {
      nameKr: "이유진",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2017"
        }
      ]
    },
    {
      nameKr: "이윤상",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2014"
        }
      ]
    },
    {
      nameKr: "심보영",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2017"
        }
      ]
    },
    {
      nameKr: "박지현",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2017"
        }
      ]
    },
    {
      nameKr: "정희종",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2017"
        }
      ]
    },
    {
      nameKr: "김상훈",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2016"
        }
      ]
    },
    {
      nameKr: "이선영",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2016"
        }
      ]
    },
    {
      nameKr: "박교관",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2015"
        }
      ]
    },
    {
      nameKr: "홍영주",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2014"
        }
      ]
    },
    {
      nameKr: "윤혜림",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2014"
        }
      ]
    },
    {
      nameKr: "김수연",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "류준영",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "노혜진",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "강분선",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "손종효",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "김희진",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "윤보현",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "김정기",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "서용준",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "이병룡",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "김건영",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "임인구",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "배병우",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "도종원",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2013"
        }
      ]
    },
    {
      nameKr: "정성국",
      nameEn: "",
      affiliationKr: "서울특별시 물순환안전국장",
      bioKr: "(현) 서울특별시 물순환안전국장",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2020"
        }
      ]
    },
    {
      nameKr: "이용훈",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2012"
        }
      ]
    },
    {
      nameKr: "심진범",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2012"
        }
      ]
    },
    {
      nameKr: "김현태",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2012"
        }
      ]
    },
    {
      nameKr: "정주석",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2012"
        }
      ]
    },
    {
      nameKr: "복선영",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2012"
        }
      ]
    },
    {
      nameKr: "김판섭",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2012"
        }
      ]
    },
    {
      nameKr: "박정훈",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2012"
        }
      ]
    },
    {
      nameKr: "김영배",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2012"
        }
      ]
    },
    {
      nameKr: "신은진",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2012"
        }
      ]
    },
    {
      nameKr: "최은선",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2012"
        }
      ]
    },
    {
      nameKr: "신철호",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2011"
        }
      ]
    },
    {
      nameKr: "이진영",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2011"
        }
      ]
    },
    {
      nameKr: "원종석",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2015"
        }
      ]
    },
    {
      nameKr: "김용배",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2011"
        }
      ]
    },
    {
      nameKr: "김만호",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2011"
        }
      ]
    },
    {
      nameKr: "배명은",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2011"
        }
      ]
    },
    {
      nameKr: "조영국",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2011"
        }
      ]
    },
    {
      nameKr: "윤병훈",
      nameEn: "",
      photo: "./assets/alumni/byeonghoon_yoon.jpg",
      affiliationKr: "LH토지주택연구원 수석연구원, 국립한밭대학교 강사",
      bioKr: "(현) LH토지주택연구원 수석연구원, 국립한밭대학교 강사\n(전) 서울시 동북4구 도시재생협력지원센터 사무국장, 서울시립대학교 연구교수",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2011"
        },
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2017"
        }
      ]
    },
    {
      nameKr: "서귀동",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2009"
        }
      ]
    },
    {
      nameKr: "김현정",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2009"
        }
      ]
    },
    {
      nameKr: "노정대",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2009"
        }
      ]
    },
    {
      nameKr: "조민중",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2009"
        }
      ]
    },
    {
      nameKr: "신미경",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2009"
        }
      ]
    },
    {
      nameKr: "신미림",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2011"
        }
      ]
    },
    {
      nameKr: "유명소",
      nameEn: "",
      photo: "./assets/alumni/myeongso_yoo.jpg",
      affiliationKr: "동림피앤디 부사장",
      bioKr: "(현) 서울시 소규모주택정비통합심의위원 등\n(전) 서울시 용산구·은평구 도시계획위원, 인천광역시 도시계획위원 등",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2009"
        },
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2017"
        }
      ]
    },
    {
      nameKr: "어유라",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2009"
        }
      ]
    },
    {
      nameKr: "이정환",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2008"
        }
      ]
    },
    {
      nameKr: "김진호",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2009"
        }
      ]
    },
    {
      nameKr: "박재언",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2009"
        }
      ]
    },
    {
      nameKr: "이상용",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2008"
        }
      ]
    },
    {
      nameKr: "이남석",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2018"
        }
      ]
    },
    {
      nameKr: "정순구",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2008"
        }
      ]
    },
    {
      nameKr: "고경곤",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2008"
        }
      ]
    },
    {
      nameKr: "김재진",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2008"
        }
      ]
    },
    {
      nameKr: "강원준",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2008"
        }
      ]
    },
    {
      nameKr: "문희정",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2005"
        }
      ]
    },
    {
      nameKr: "한종훈",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2016"
        }
      ]
    },
    {
      nameKr: "송윤선",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2007"
        }
      ]
    },
    {
      nameKr: "박수빈",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2016"
        }
      ]
    },
    {
      nameKr: "오형인",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2015"
        }
      ]
    },
    {
      nameKr: "전혜진",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2015"
        }
      ]
    },
    {
      nameKr: "박관우",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2016"
        }
      ]
    },
    {
      nameKr: "최수연",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2021"
        }
      ]
    },
    {
      nameKr: "석채원",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2026"
        }
      ]
    },
    {
      nameKr: "김진하",
      nameEn: "",
      photo: "./assets/alumni/jinha_kim.jpg",
      affiliationKr: "서울시립대 도시공학과 연구교수",
      bioKr: "서울시립대 도시공학과 연구교수",
      currentMember: true,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2013"
        },
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2008"
        }
      ]
    },
    {
      nameKr: "김성호",
      nameEn: "",
      currentMember: true,
      degrees: [
        {
          degreeKr: "공학박사",
          degreeEn: "Ph.D.",
          gradYear: "2026"
        },
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2006"
        }
      ]
    },
    {
      nameKr: "김태석",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2026"
        }
      ]
    },
    {
      nameKr: "박혜성",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2026"
        }
      ]
    },
    {
      nameKr: "정우진",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2026"
        }
      ]
    },
    {
      nameKr: "김태선",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2007"
        }
      ]
    },
    {
      nameKr: "김영관",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2008"
        }
      ]
    },
    {
      nameKr: "이정현",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2020"
        }
      ]
    },
    {
      nameKr: "김성호",
      nameEn: "",
      currentMember: true,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2006"
        }
      ]
    },
    {
      nameKr: "한지혜",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2019"
        }
      ]
    },
    {
      nameKr: "권영필",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2017"
        }
      ]
    },
    {
      nameKr: "류용상",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2009"
        }
      ]
    },
    {
      nameKr: "이지현",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2020"
        }
      ]
    },
    {
      nameKr: "정재훈",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2019"
        }
      ]
    },
    {
      nameKr: "윤병훈",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2011"
        }
      ]
    },
    {
      nameKr: "유명소",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2009"
        }
      ]
    },
    {
      nameKr: "김진하",
      nameEn: "",
      currentMember: false,
      degrees: [
        {
          degreeKr: "공학석사",
          degreeEn: "M.S.",
          gradYear: "2008"
        }
      ]
    },
  ],

  // News Section, award/paper/event
  news: [
    {
      date: "2026.12.12",
      category: "Award",
      titleKr: "신혜형, 박서현 석사과정, 한국지역학회 후기학술대회에서 논문 발표 및 우수논문상 수상 ",
      titleEn: "Master's students Hye-hyung Shin and Seo-hyun Park Present Papers and Park Receive Best Paper Award at KRSA Fall Conference",
      descKr: "2026년 한국지역학회 후기학술대회에서 신혜형, 박서현 석사과정 학생이 논문을 발표하고 박서현 학생이 우수논문상을 수상했습니다.",
      descEn: "Master's students Hye-hyung Shin and Seo-hyun Park presented papers at the KRSA Fall Conference held at Konkuk University, and Seo-hyun Park received the Best Paper Award."
    },
    {
      date: "2026.11.14",
      category: "Award",
      titleKr: "이채은 석사과정, 한국도시부동산학회 추계학술대회 우수논문상 수상",
      titleEn: "Master's student Chaeun Lee Receives Best Paper Award at KUREA Fall Conference",
      descKr: "2026년 한국도시부동산학회 추계학술대회에서 이채은 석사과정 학생이 우수논문상을 수상했습니다.",
      descEn: "Master's student Chaeun Lee received the Best Paper Award at the KUREA Fall Conference held at Konkuk University."
    },
    {
      date: "2026.10.31",
      category: "Event",
      titleKr: "김지우, 윤호철 석사과정, 대한국토도시계획학회 추계학술대회에서 논문 발표",
      titleEn: "Paper Presentation by Jiwoo Kim and Hocheol Yun at KPA Fall Conference in Busan",
      descKr: "부산대학교에서 개최된 대한국토도시계획학회 추계학술대회에서 김지우, 윤호철 학생이 논문을 발표했습니다.",
      descEn: "Jiwoo Kim and Hocheol Yun presented papers at the KPA Fall Conference held at Pusan National University in Busan, South Korea."
    },
    {
      date: "2026.08.21",
      category: "Event",
      titleKr: "2026 후기 학위수여식 개최 ",
      titleEn: "Graduation Ceremony for the Second Half of 2026",
      descKr: "김성호(박사), 송선영(박사), 석채원(석사), 김지우(학사) 학생이 학위를 수여받았습니다.",
      descEn: "Students Kim Seong-ho (Ph.D.), Song Sun-young (Ph.D.), Seok Chae-won (M.S.), and Kim Ji-woo (B.S.) received their degrees."
    },
    {
      date: "2026.08.18",
      category: "Award",
      titleKr: "이이주 박사수료 외 4명, ICAPPS에서 논문 발표 및 우수논문상 수상",
      titleEn: "ICAPPS 2026 Participation and Paper Presentation by Dr. Lee and 4 others",
      descKr: "인도네시아 자카르타에서 개최된 ICAPPS 2026에서 이이주 박사수료(우수논문상), 이채은, 이은지, 정윤재, 황해운 학생이 논문을 발표했습니다.",
      descEn: "Dr. Lee and 4 others presented papers at ICAPPS 2026 held in Jakarta, Indonesia."
    },
    {
      date: "2026.05.16",
      category: "Award",
      titleKr: "이채은 석사과정, 한국도시부동산학회 춘계학술대회 우수논문상 수상",
      titleEn: "Master's Student Chaeun Lee Receives Best Paper Award at KUREA Spring Conference",
      descKr: "2026년 한국도시부동산학회 춘계학술대회에서 이채은 석사과정 학생이 우수논문상을 수상했습니다.",
      descEn: "Master's student Chaeun Lee received the Best Paper Award at the KUREA Spring Conference held at Sungkyunkwan University Natural Science Campus."
    },
    {
      date: "2026.03.02",
      category: "Event",
      titleKr: "2026학년도 1학기 개강 및 신입생 환영회",
      titleEn: "Spring 2026 Semester Kickoff & Welcome dinner",
      descKr: "새로 입학한 석사과정 연구원들을 환영하고 이번 학기 진행 프로젝트 마일스톤을 점검하는 랩 세미나 및 친목 모임을 진행하였습니다.",
      descEn: "Held our kickoff seminar and welcome dinner to greet incoming master's students and review milestones for research projects this semester."
    }
  ],

  // Interviews and Columns Section, column/interview
  interviews: [
    {
      date: "2026.11.17",
      type: "column",
      titleKr: "서울 청년타운은 '미래 인재 키우는 인큐베이터'",
      titleEn: "Seoul's Youth Town: An Incubator for Future Talent",
      description: "청년미래타운을 주거·일자리·배움·교류가 결합된 공간으로 조성해 청년의 성장과 서울의 미래 경쟁력을 키우자는 기고문입니다.",
      source: "세계일보",
      url: "https://www.segye.com/newsView/20261116514150"
    },
    {
      date: "2025.12.10",
      type: "column",
      titleKr: "세운 도심재개발은 '강북 전성시대'의 신호탄",
      titleEn: "Seun Urban Redevelopment: The Signal of a 'Golden Age for Northern Seoul'",
      description: "종묘와 세운지구의 역사문화유산 보존과 도심 재개발의 조화를 통해 강북 도심 활성화를 도모하는 기고문입니다.",
      source: "세계일보",
      url: "https://www.segye.com/newsView/20251210513782"
    },
    {
      date: "2025.07.21",
      type: "column",
      titleKr: "서울의 새로운 엣지 도심, 창동·상계의 가능성",
      titleEn: "The Potential of Chang-dong and Sang-gye as Seoul's New Edge City",
      description: "서울아레나 및 창동차량기지 일대를 중심으로 동북권 광역중심지로서의 발전 가능성과 미래 비전을 제시합니다.",
      source: "머니투데이",
      url: "https://www.mt.co.kr/amp/estate/2025/07/21/2025072011040045033"
    },
    {
      date: "2025.01.10",
      type: "column",
      titleKr: "서울 준공업지역, 융복합 공간으로",
      titleEn: "Transforming Seoul's Semi-Industrial Areas into Convergence Spaces",
      description: "준공업지역의 시대적 변화에 맞추어 주거·산업·문화가 공존하는 융복합 혁신 공간으로의 전환 필요성을 다룹니다.",
      source: "서울신문",
      url: "https://www.seoul.co.kr/news/editOpinion/opinion/contribution/2025/01/10/20250110033004"
    },
    {
      date: "2024.12.26",
      type: "column",
      titleKr: "세운, 글로벌 도시 서울의 새로운 기회",
      titleEn: "Seun: A New Opportunity for Global City Seoul",
      description: "역사 도심과 현대 도시 기능이 공존하는 세운지구 재개발을 통해 서울의 글로벌 도시 경쟁력 강화 방안을 모색합니다.",
      source: "머니투데이",
      url: "https://www.mt.co.kr/opinion/2024/12/26/2024122414280366253"
    },
    {
      date: "2024.12.09",
      type: "column",
      titleKr: "서울역, 새로운 미래를 위한 대전환의 시작",
      titleEn: "Seoul Station, the Beginning Point of Conversion for New Future",
      description: "서울역을 해외 교통 허브와 비교하고, 서울역 일대 대개조 사업이 나아가야 할 방향을 제시합니다.",
      source: "머니투데이",
      url: "https://www.mt.co.kr/opinion/2024/12/09/2024120811275032026"
    },
    {
      date: "2024.07.11",
      type: "column",
      titleKr: "주민-행정-전문가 협력 신통기획, 정비사업 새 길 열길",
      titleEn: "Resident-Administration-Expert Collaboration: Rapid Integrated Planning Opening New Paths for Urban Renewal",
      description: "신통기획(신속통합기획)의 취지에 공감하고, 공공과 민간의 상호 협력적 파트너쉽의 중요성을 강조합니다.",
      source: "동아일보",
      url: "https://www.donga.com/news/Opinion/article/all/20240711/125894044/2"
    },
    {
      date: "2024.04.09",
      type: "interview",
      titleKr: "\"日 아키하바라처럼…크고 작은 기업·상가 연계한 융합 도시로\" [용산의 미래]",
      titleEn: "\"Like Tokyo's Akihabara... A Convergent City Linking Large and Small Businesses\" [Future of Yongsan]",
      description: "용산국제업무지구 개발과 관련하여 대기업과 중소상가가 유기적으로 연계되는 복합용도 융합 도시에 대한 인터뷰입니다.",
      source: "아시아경제",
      url: "https://view.asiae.co.kr/article/2024040517585903726"
    },
    {
      date: "2019.11.07",
      type: "column",
      titleKr: "'도시재생회사' 육성하자",
      titleEn: "Let's Foster Urban Regeneration Corporations",
      description: "도시재생 뉴딜사업의 지속가능성을 확보하기 위한 민간 참여 및 도시재생회사 육성 방안을 제안합니다.",
      source: "세계일보",
      url: "https://www.segye.com/newsView/20191107513834"
    },
    {
      date: "2019.06.05",
      type: "interview",
      titleKr: "모든 시민이 안전하고 편리하게 서비스를 영위하는 SmartCity",
      titleEn: "A Smart City Where All Citizens Enjoy Safe and Convenient Services",
      description: "서울시립대학교 도시공학과 및 스마트시티 융복합 인재 양성과 스마트 기술을 활용한 도시 서비스에 관한 인터뷰입니다.",
      source: "서울시립대학교",
      url: "https://www.uos.ac.kr/html/prom/newsletter_vol_80/index.html"
    },
    {
      date: "2016.12.10",
      type: "interview",
      titleKr: "\"'도시재생'은 마라톤이다\"",
      titleEn: "\"Urban Regeneration is a Marathon\"",
      description: "성수동과 가리봉동 등 서울의 도시재생 현장 경험과 젠트리피케이션 대응 및 지속가능한 도시재생의 호흡을 다룬 인터뷰입니다.",
      source: "프레시안",
      url: "https://www.pressian.com/pages/articles/145828"
    },
    {
      date: "2016.09.23",
      type: "interview",
      titleKr: "도시재생으로 보는 도시의 미래",
      titleEn: "Foreseeing Future of Cities with Urban Regeneration",
      description: "성수동 일대 총괄계획을 맡은 남진 교수님의 도시재생 관련 법률과 사례에 관한 인터뷰입니다.",
      source: "건축신문",
      url: "https://architecture-newspaper.com/vol19-chpt09/"
    },
    {
      date: "2016.05.27",
      type: "column",
      titleKr: "기업형임대주택 공급촉진지구, 국토교통부의 혜안을 기대하며",
      titleEn: "Enterprise-type Rental Housing Supply Acceleration Districts: Anticipating Wise Policy Decisions",
      description: "기업형임대주택(뉴스테이) 공급촉진지구 지정 및 주택 공급 정책에 대한 제언과 방향성을 담은 기고문입니다.",
      source: "아시아경제",
      url: "https://view.asiae.co.kr/news/view.htm?idxno=2016052710580831777"
    }
  ],

  // Contact Section
  contact: {
    email: "jnam@uos.ac.kr",
    tel: "02-6490-5519",
    officeKr: "서울특별시 동대문구 서울시립대로 163, 서울시립대학교 배봉관 315호",
    officeEn: "Baebong Hall, Room 315, University of Seoul, 163 Seoulsiripdae-ro, Dongdaemun-gu, Seoul, Republic of Korea",
    directionsKr: "지하철 1호선 청량리역 3번 출구 또는 경의중앙선 회기역 2번 출구에서 서울시립대학교 방면으로 오시면 편리합니다. 버스를 이용하시는 경우 서울시립대 정문 정류장(ID: 06-188)에서 하차하신 후 배봉관 315호로 오시면 편리합니다.",
    directionsEn: "A short walk from Cheongnyangni Station (Line 1, Exit 3) or Hoegi Station (Gyeongui-Jungang Line, Exit 2) towards the University of Seoul. If traveling by bus, please get off at the University of Seoul Main Gate stop (ID: 06-188) and proceed to Baebong Hall, Room 315."
  }
};
