export type DriverProfile = [number, number, number, number, number, number];
// [aggression, emotion, strategy, social, underdog, rebel]

export type TeamId =
  | "red-bull"
  | "mclaren"
  | "ferrari"
  | "mercedes"
  | "aston-martin"
  | "alpine"
  | "williams"
  | "haas"
  | "racing-bulls"
  | "audi"
  | "cadillac";

export interface Driver {
  id: string;
  name: string;
  shortName: string;
  team: string;
  teamId: TeamId;
  teamColor: string;
  teamColorSecondary: string;
  tagline: string;
  description: string;
  profile: DriverProfile;
  photoUrl: string; // transparent cutout PNG from TheSportsDB
  isReserve?: boolean;
  nationality: string;
  flag: string;
}

export const DRIVERS: Driver[] = [
  {
    id: "verstappen",
    name: "Max Verstappen",
    shortName: "VER",
    team: "Red Bull Racing",
    teamId: "red-bull",
    teamColor: "#1E41FF",
    teamColorSecondary: "#CC1E2E",
    tagline: "감정 없이 이긴다",
    nationality: "네덜란드",
    flag: "🇳🇱",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/fiyui61769371945.png",
    description:
      "챔피언십 4연패. 더 이상 설명이 필요할까. 팀 라디오에서 별로 할 말이 없어 — 결과가 다 말해주거든. 인터뷰에서 쓸 말만 하고 끝내는 스타일. 트랙 위에서만큼은 비정하게 냉정하고, 0.001초도 양보하지 않는다. 논란이 있어도 개의치 않는다 — 어차피 우승하면 그만이니까.",
    profile: [9, 3, 8, 3, 2, 5],
  },
  {
    id: "hadjar",
    name: "Isack Hadjar",
    shortName: "HAD",
    team: "Red Bull Racing",
    teamId: "red-bull",
    teamColor: "#1E41FF",
    teamColorSecondary: "#CC1E2E",
    tagline: "조용히, 그리고 빠르게",
    nationality: "프랑스",
    flag: "🇫🇷",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/ifqmow1772534127.png",
    description:
      "말이 없는 프랑스-알제리 출신 신예. 레이싱 불스에서 실력을 증명하고 레드불 메인팀까지 올라왔다. 포커페이스로 모든 걸 처리하지만, 트랙 위에서는 데이터가 말해준다. 아직 많은 팬들이 모르지만, 알고 나면 주목하게 되는 타입.",
    profile: [6, 3, 7, 4, 6, 4],
  },
  {
    id: "norris",
    name: "Lando Norris",
    shortName: "NOR",
    team: "McLaren",
    teamId: "mclaren",
    teamColor: "#FF8000",
    teamColorSecondary: "#000000",
    tagline: "게임 방송하다 F1 챔피언 후보가 됐다",
    nationality: "영국",
    flag: "🇬🇧",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/og7n5r1769371379.png",
    description:
      "공식 트위치 스트리머이자 F1 드라이버. 소셜미디어에서 자기 실수를 밈으로 만들어 올리고, 팬들과 진짜 친구처럼 논다. 근데 차 타면 다르다 — 2024 마이애미 GP 첫 우승 이후 맥라렌의 에이스로 자리잡았다. 가장 친근하면서도 가장 빠른 드라이버.",
    profile: [6, 7, 5, 9, 6, 6],
  },
  {
    id: "piastri",
    name: "Oscar Piastri",
    shortName: "PIA",
    team: "McLaren",
    teamId: "mclaren",
    teamColor: "#FF8000",
    teamColorSecondary: "#000000",
    tagline: "말은 필요없어, 결과가 다야",
    nationality: "호주",
    flag: "🇦🇺",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/ce3zpq1769371471.png",
    description:
      "인터뷰해도 별 말이 없다. 우승해도 별 감흥이 없는 것처럼 보인다. 그런데 랩타임은 항상 거기 있다. 호주 특유의 쿨한 태도로 2024년 카타르 GP 우승을 포함해 데뷔 첫 해부터 팀메이트 노리스와 당당히 맞섰다. 아이스맨의 계보를 잇는 드라이버.",
    profile: [6, 2, 7, 4, 5, 3],
  },
  {
    id: "leclerc",
    name: "Charles Leclerc",
    shortName: "LEC",
    team: "Ferrari",
    teamId: "ferrari",
    teamColor: "#DC0000",
    teamColorSecondary: "#FFCF00",
    tagline: "모나코 왕자, 감정의 화신",
    nationality: "모나코",
    flag: "🇲🇨",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/t7asa51769372100.png",
    description:
      "모나코 출신이 모나코 GP에서 우승하지 못한다는 저주를 2024년 마침내 깨뜨렸다. 기쁨도 실망도 얼굴에 바로 나온다 — F1에서 가장 솔직한 감정의 드라이버. 피아노도 치는 예술가 감성. 페라리의 팬들이 가장 열정적으로 응원하는 스타.",
    profile: [7, 9, 5, 7, 4, 4],
  },
  {
    id: "hamilton",
    name: "Lewis Hamilton",
    shortName: "HAM",
    team: "Ferrari",
    teamId: "ferrari",
    teamColor: "#DC0000",
    teamColorSecondary: "#FFCF00",
    tagline: "트랙 안팎에서 모두 F1 그 자체",
    nationality: "영국",
    flag: "🇬🇧",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/exado51769372031.png",
    description:
      "F1 역사상 최다 우승(103승)과 최다 폴포지션 기록 보유자. 2025년 페라리로 이적하며 새 챕터를 열었다. 패션, 음악, 사회운동까지 — 스포츠의 경계를 넘어 문화 아이콘이 된 드라이버. 트랙 위에서 뿐만 아니라 트랙 밖에서도 F1의 역사를 바꾸고 있다.",
    profile: [6, 7, 8, 9, 5, 8],
  },
  {
    id: "russell",
    name: "George Russell",
    shortName: "RUS",
    team: "Mercedes",
    teamId: "mercedes",
    teamColor: "#00D2BE",
    teamColorSecondary: "#FFFFFF",
    tagline: "계획대로, 데이터대로",
    nationality: "영국",
    flag: "🇬🇧",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/cmqswc1769371629.png",
    description:
      "윌리엄스에서 최하위권 차로도 인상적인 성적을 보여줬고, 메르세데스에 합류해 자신의 가치를 꾸준히 증명하고 있다. 엔지니어들이 가장 좋아하는 드라이버 — 피드백이 정밀하고 데이터 기반으로 움직인다. 감정보다 계획, 충동보다 분석. 미래 챔피언이 될 거라는 예측이 가장 많은 드라이버.",
    profile: [5, 4, 7, 6, 5, 4],
  },
  {
    id: "antonelli",
    name: "Andrea Kimi Antonelli",
    shortName: "ANT",
    team: "Mercedes",
    teamId: "mercedes",
    teamColor: "#00D2BE",
    teamColorSecondary: "#FFFFFF",
    tagline: "18살, 해밀턴의 자리를 물려받다",
    nationality: "이탈리아",
    flag: "🇮🇹",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/8s9ouj1769371565.png",
    description:
      "루이스 해밀턴의 페라리 이적으로 비어버린 메르세데스 시트를 18살에 꿰찼다. 유소년 때부터 천재 소리를 들었던 이탈리아 출신. '킴이(Kimi)'라는 이름도 갖고 있어 핀란드 팬들의 시선도 끈다. F1 역사상 가장 큰 압박 속에서 데뷔한 드라이버.",
    profile: [7, 6, 5, 6, 8, 6],
  },
  {
    id: "alonso",
    name: "Fernando Alonso",
    shortName: "ALO",
    team: "Aston Martin",
    teamId: "aston-martin",
    teamColor: "#006F62",
    teamColorSecondary: "#CEDC00",
    tagline: "43살에도 포디엄을 노린다",
    nationality: "스페인",
    flag: "🇪🇸",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/rmczq21677931848.png",
    description:
      "2005, 2006년 더블 챔피언. 20년이 지난 지금도 현역으로 포디엄을 노린다. \"팀의 선택이 잘못됐다\"고 무선에서 직접 팀을 비판하는 유일한 드라이버. F1 역사에서 가장 오랫동안 활약 중인 전략가. 은퇴? 그게 뭔데요.",
    profile: [8, 6, 10, 5, 7, 9],
  },
  {
    id: "stroll",
    name: "Lance Stroll",
    shortName: "STR",
    team: "Aston Martin",
    teamId: "aston-martin",
    teamColor: "#006F62",
    teamColorSecondary: "#CEDC00",
    tagline: "아빠 팀에서 뛰는 캐나다 왕자",
    nationality: "캐나다",
    flag: "🇨🇦",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/25otva1679827137.png",
    description:
      "아버지 로렌스 스트롤이 아스톤 마틴을 인수해 만든 팀. 항상 배경 때문에 비판을 받지만, 2021 터키 GP 폴포지션 같은 진짜 빛나는 순간들이 있다. 매주 알론소와 비교당하는 가장 어려운 포지션에서도 자기 페이스를 잃지 않는다.",
    profile: [4, 5, 4, 5, 3, 3],
  },
  {
    id: "gasly",
    name: "Pierre Gasly",
    shortName: "GAS",
    team: "Alpine",
    teamId: "alpine",
    teamColor: "#0090FF",
    teamColorSecondary: "#FF87BC",
    tagline: "강등의 끝에서 우승을 꺼냈다",
    nationality: "프랑스",
    flag: "🇫🇷",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/6tef141769371181.png",
    description:
      "레드불 메인팀에서 강등된 후 알파타우리(현 레이싱 불스)에서 2020 이탈리아 GP 우승을 해냈다. 친구 앙투안 위베르를 잃은 비극적인 순간을 겪으며 드라이버로서의 의미를 다시 찾아간 인물. 감성적인 스토리와 전투적인 레이싱이 공존하는 드라이버.",
    profile: [6, 8, 5, 7, 6, 5],
  },
  {
    id: "colapinto",
    name: "Franco Colapinto",
    shortName: "COL",
    team: "Alpine",
    teamId: "alpine",
    teamColor: "#0090FF",
    teamColorSecondary: "#FF87BC",
    tagline: "아르헨티나가 들썩였다",
    nationality: "아르헨티나",
    flag: "🇦🇷",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/uztkh41769371230.png",
    description:
      "2024년 시즌 중반 윌리엄스에 긴급 투입되자마자 아르헨티나 전체가 들썩였다. 데뷔하자마자 팬덤이 폭발적으로 형성된 신예. 거침없고 열정적인 레이싱 스타일로 단번에 눈도장을 찍었다. 소셜에서도 팬들과 직접 소통하며 최단기간 팬덤을 키운 드라이버.",
    profile: [8, 9, 5, 9, 8, 7],
  },
  {
    id: "sainz",
    name: "Carlos Sainz",
    shortName: "SAI",
    team: "Williams",
    teamId: "williams",
    teamColor: "#005AFF",
    teamColorSecondary: "#FFFFFF",
    tagline: "엘 플란 — 계획하고, 실행하고, 이긴다",
    nationality: "스페인",
    flag: "🇪🇸",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/4ojzdf1769372410.png",
    description:
      "\"엘 플란\" — 항상 계획적이고 안정적인 레이싱. 2024년 페라리에서 나와야 했음에도 시즌 내내 우승을 챙겨냈다(호주, 싱가포르, 멕시코). 팬들에게 가장 사랑받는 드라이버 중 하나. 어떤 상황에서도 흔들리지 않는 멘탈과 꾸준함이 강점.",
    profile: [6, 6, 7, 7, 5, 5],
  },
  {
    id: "albon",
    name: "Alex Albon",
    shortName: "ALB",
    team: "Williams",
    teamId: "williams",
    teamColor: "#005AFF",
    teamColorSecondary: "#FFFFFF",
    tagline: "F1에서 가장 좋은 사람",
    nationality: "태국",
    flag: "🇹🇭",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/x6mxpp1769372345.png",
    description:
      "레드불 메인팀에서 강등당하고, 윌리엄스에서 커리어를 재건 중. \"F1에서 가장 좋은 사람\"이라는 별명이 있을 만큼 팬과의 소통이 뛰어나다. 태국-영국 혼혈로 아시아 팬들의 열렬한 지지를 받는다. 역경을 조용히 이겨내는 스타일.",
    profile: [4, 5, 5, 8, 7, 4],
  },
  {
    id: "ocon",
    name: "Esteban Ocon",
    shortName: "OCO",
    team: "Haas",
    teamId: "haas",
    teamColor: "#B6BABD",
    teamColorSecondary: "#FFFFFF",
    tagline: "투사, 절대 물러서지 않는다",
    nationality: "프랑스",
    flag: "🇫🇷",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/m7uhbe1769371819.png",
    description:
      "2021 헝가리 GP, 전 팀메이트 알론소와의 충돌로 알려진 투사. 어려운 가정환경을 이겨내고 F1까지 올라온 언더독 스토리의 주인공. 어떤 팀에서든 타협하지 않고 자신의 레이싱을 하는 드라이버. 하스에서 새 출발로 반전을 꿈꾼다.",
    profile: [7, 8, 5, 5, 6, 7],
  },
  {
    id: "bearman",
    name: "Oliver Bearman",
    shortName: "BEA",
    team: "Haas",
    teamId: "haas",
    teamColor: "#B6BABD",
    teamColorSecondary: "#FFFFFF",
    tagline: "16살에 페라리 차로 포인트를 땄다",
    nationality: "영국",
    flag: "🇬🇧",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/f4stqe1769371755.png",
    description:
      "2024 사우디 아라비아 GP, 사이나스의 갑작스러운 부상으로 16살에 페라리 차로 깜짝 데뷔 — 그리고 포인트 득점. 두려움이 없다는 게 이런 건가. 하스의 정규 드라이버로 자리잡아 자신의 가능성을 증명하고 있다. F1 미래를 책임질 영국 신예.",
    profile: [8, 6, 5, 6, 8, 6],
  },
  {
    id: "lawson",
    name: "Liam Lawson",
    shortName: "LAW",
    team: "Racing Bulls",
    teamId: "racing-bulls",
    teamColor: "#1434CB",
    teamColorSecondary: "#CC0000",
    tagline: "두려움이 없는 뉴질랜드 신예",
    nationality: "뉴질랜드",
    flag: "🇳🇿",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/3wa7ut1769372613.png",
    description:
      "레드불 주니어 프로그램을 통해 레이싱 불스에서 기회를 잡은 뉴질랜드 출신. 거침없는 공격적인 레이싱으로 단번에 눈에 띄었다. 아직 어리지만 이미 겁이 없다는 걸 트랙 위에서 증명했다. 지금은 레이싱 불스에서 팀을 이끄는 역할.",
    profile: [8, 7, 5, 5, 7, 7],
  },
  {
    id: "lindblad",
    name: "Arvid Lindblad",
    shortName: "LIN",
    team: "Racing Bulls",
    teamId: "racing-bulls",
    teamColor: "#1434CB",
    teamColorSecondary: "#CC0000",
    tagline: "스웨덴에서 온 미지의 가능성",
    nationality: "스웨덴",
    flag: "🇸🇪",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/fspuvx1770026197.png",
    description:
      "2026 시즌 F1 최연소 데뷔 기록을 보유한 스웨덴 출신 신예. 레드불 주니어 프로그램에서 빠르게 성장했다. 아직 많이 알려지지 않았지만, 그게 오히려 매력. 아직 틀이 잡히지 않은 가능성 그 자체.",
    profile: [7, 5, 6, 5, 8, 5],
  },
  {
    id: "hulkenberg",
    name: "Nico Hülkenberg",
    shortName: "HUL",
    team: "Audi",
    teamId: "audi",
    teamColor: "#BB0020",
    teamColorSecondary: "#FFFFFF",
    tagline: "포디엄 없는 F1 최다 레이스 기록",
    nationality: "독일",
    flag: "🇩🇪",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/90zkg81773160744.png",
    description:
      "F1 역사상 포디엄 없이 가장 많은 레이스에 출전한 드라이버. 조용하고 묵묵하게 자신의 일을 한다. 이미 F1을 떠났다가 돌아온 경험도 있는 생존자. 아우디라는 새 프로젝트와 함께 F1의 새 챕터를 쓰고 있다.",
    profile: [5, 4, 7, 4, 7, 4],
  },
  {
    id: "bortoleto",
    name: "Gabriel Bortoleto",
    shortName: "BOR",
    team: "Audi",
    teamId: "audi",
    teamColor: "#BB0020",
    teamColorSecondary: "#FFFFFF",
    tagline: "알론소의 제자, 브라질의 천재",
    nationality: "브라질",
    flag: "🇧🇷",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/dw6mi31773160637.png",
    description:
      "2024 F2 챔피언. 알론소 매니지먼트 소속으로 '알론소의 제자'로 불린다. 브라질 출신으로 세나의 후계자를 기대받는 신예. 아우디 프로젝트의 핵심 미래 자산. 아직 F1에서 자신을 증명할 기회를 노리고 있다.",
    profile: [7, 6, 6, 6, 7, 5],
  },
  {
    id: "perez",
    name: "Sergio Perez",
    shortName: "PER",
    team: "Cadillac",
    teamId: "cadillac",
    teamColor: "#0033A0",
    teamColorSecondary: "#F5C518",
    tagline: "멕시코의 심장, 가장 뜨거운 팬베이스",
    nationality: "멕시코",
    flag: "🇲🇽",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/tk90eh1662920615.png",
    description:
      "멕시코 GP에서 팬들의 환호가 가장 뜨거운 드라이버. 레드불에서 6시즌 동안 팀 플레이어로 묵묵히 팀을 도왔다. 이제 캐딜락이라는 새 팀의 얼굴이 되어 새 도전. 부드럽고 일관된 레이싱 스타일로 충성도 높은 팬덤을 보유하고 있다.",
    profile: [5, 6, 6, 8, 5, 4],
  },
  {
    id: "bottas",
    name: "Valtteri Bottas",
    shortName: "BOT",
    team: "Cadillac",
    teamId: "cadillac",
    teamColor: "#0033A0",
    teamColorSecondary: "#F5C518",
    tagline: "\"To whom it may concern\"",
    nationality: "핀란드",
    flag: "🇫🇮",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/kf5lq01772535017.png",
    description:
      "이별 후 인스타그램에 올린 'To whom it may concern' 한 줄로 전 세계 팬들을 웃겼다. 핀란드 특유의 건조한 유머와 냉소로 팬들과 소통한다. 메르세데스에서 해밀턴 팀메이트로 7시즌을 버텼고, 이제 캐딜락에서 새 출발. 사실 진짜 빠르다.",
    profile: [4, 4, 6, 7, 5, 5],
  },
  {
    id: "tsunoda",
    name: "Yuki Tsunoda",
    shortName: "TSU",
    team: "Red Bull (테스트 드라이버)",
    teamId: "red-bull",
    teamColor: "#1E41FF",
    teamColorSecondary: "#CC1E2E",
    tagline: "무선 욕설을 예술의 경지로",
    nationality: "일본",
    flag: "🇯🇵",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/i2n4tt1769371881.png",
    description:
      "\"What the f***\" — 팀 라디오 하이라이트에 반드시 등장하는 드라이버. 감정 표현이 너무 솔직해서 욕이 나온다. 시트를 잃고 레드불 테스트 드라이버가 됐지만 그 열정은 변함없다. 아시아 F1 팬들의 절대적인 지지를 받는 일본 최고의 F1 드라이버.",
    profile: [9, 9, 4, 7, 8, 8],
    isReserve: true,
  },
  {
    id: "drugovich",
    name: "Felipe Drugovich",
    shortName: "DRU",
    team: "Aston Martin (리저브)",
    teamId: "aston-martin",
    teamColor: "#006F62",
    teamColorSecondary: "#CEDC00",
    tagline: "F2 챔피언, 조용히 기회를 기다린다",
    nationality: "브라질",
    flag: "🇧🇷",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/81k5tv1765130411.png",
    description:
      "2022 F2 챔피언임에도 F1 정규 시트를 아직 얻지 못한 드라이버. 조용하고 묵묵하게 아스톤 마틴 리저브로 자신의 차례를 기다린다. 실력이 있다는 건 모두가 알고 있다. 기회가 왔을 때 폭발할 준비가 된 드라이버.",
    profile: [5, 4, 6, 4, 6, 3],
    isReserve: true,
  },
  {
    id: "schumacher",
    name: "Mick Schumacher",
    shortName: "MSC",
    team: "Mercedes (리저브)",
    teamId: "mercedes",
    teamColor: "#00D2BE",
    teamColorSecondary: "#FFFFFF",
    tagline: "그 이름의 무게를 견디며",
    nationality: "독일",
    flag: "🇩🇪",
    photoUrl: "https://r2.thesportsdb.com/images/media/player/cutout/s0gwnt1772637476.png",
    description:
      "미하엘 슈마허의 아들. 이름만으로도 온 세계의 시선이 집중된다. 하스에서 정규 시트를 잃었지만 메르세데스 리저브로 F1의 문 앞에 서 있다. 아버지의 이름이 아닌 자신의 이름으로 F1에 남고 싶은 드라이버.",
    profile: [5, 6, 5, 5, 7, 4],
    isReserve: true,
  },
];

export function getDriver(id: string): Driver | undefined {
  return DRIVERS.find((d) => d.id === id);
}
