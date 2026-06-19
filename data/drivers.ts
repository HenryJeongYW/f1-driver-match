export type DriverProfile = [number, number, number, number, number, number, number, number];
// [aggression, consistency, technical, emotion, narrative, teamPlayer, legacy, rebel]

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

export interface DriverNarrative {
  headline: string;
  story: string;
  keyMoment: string;
}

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
  narrative: DriverNarrative;
  profile: DriverProfile;
  photoUrl: string;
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
    narrative: {
      headline: "기록의 지배자, 시대를 초월한 챔피언",
      story:
        "2021년 아부다비 마지막 랩의 드라마로 첫 챔피언십을 차지한 후, 2022년부터 무자비한 지배력으로 3년 연속 챔피언에 등극했다. 2023년엔 22경기 중 19승을 달성하며 단일 시즌 최다 우승 기록을 새로 썼다. 트랙에서의 냉정함과 결과만으로 말하는 스타일은 그를 2020년대 F1의 지배자로 만들었다.",
      keyMoment:
        "\"나는 팀메이트를 돕지 않겠어.\" — 2022 브라질 GP, 페레즈에 대한 팀 오더 거부",
    },
    profile: [9, 8, 8, 3, 4, 2, 10, 8],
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
    narrative: {
      headline: "침묵 속의 속도, 레드불의 새 에이스",
      story:
        "2025년 레이싱 불스 데뷔 시즌에 꾸준한 포인트를 쌓으며 레드불 시스템의 신뢰를 얻었다. 프랑스-알제리 이중 국적으로 두 나라의 열렬한 응원을 받는 신예. 말보다 랩타임으로 자신을 표현하는 스타일이 레드불 메인팀에 부른 이유다.",
      keyMoment: "\"저는 그냥 달릴 뿐이에요. 결과는 나중에 봐요.\" — 데뷔 시즌 인터뷰",
    },
    profile: [5, 9, 8, 3, 5, 6, 2, 3],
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
    narrative: {
      headline: "스트리머에서 챔피언 후보로, 가장 진정성 있는 드라이버",
      story:
        "게임 방송과 소셜미디어로 팬들과 어울리면서도 트랙에서는 F1 최정상급 드라이버로 성장했다. 2024년 마이애미 GP에서 첫 우승을 차지하며 맥라렌의 진정한 에이스임을 증명했다. 자기 실수를 밈으로 만들어 올리는 투명함이 전 세계 팬들의 마음을 사로잡았다.",
      keyMoment:
        "여러 빅팀의 러브콜을 거절하며: \"나는 우승을 기다려도 맥라렌에서 할 거야.\"",
    },
    profile: [6, 6, 6, 8, 6, 7, 5, 5],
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
    narrative: {
      headline: "침묵 속에 완성되는 완벽함, 새로운 아이스맨",
      story:
        "F3, F2 연속 챔피언임에도 정규 F1 시트를 얻지 못하는 기막힌 상황에서 극적인 계약 반전으로 맥라렌에 합류했다. 데뷔 첫 해부터 팀메이트 노리스와 당당히 맞서며 2024 카타르 GP 등 다수의 우승을 차지했다. 우승해도 침착, 실수해도 침착 — 냉철함 그 자체.",
      keyMoment: "2024 카타르 GP 우승 후 담담하게: \"좋은 레이스였습니다. 그게 다예요.\"",
    },
    profile: [5, 8, 8, 1, 4, 7, 3, 4],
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
    narrative: {
      headline: "티포시의 심장을 짊어진 모나코 프린스",
      story:
        "어린 시절 멘토였던 줄스 비앙키를 사고로 잃은 슬픔을 레이싱에 대한 열정으로 승화시켰다. 2024년 마침내 자신의 홈 레이스인 모나코 GP를 제패하며 오랜 아쉬움을 씻어냈다. 기쁨도 실망도 얼굴에 바로 드러내는 솔직함이 전 세계 페라리 팬들의 사랑을 받는 이유다.",
      keyMoment:
        "2024 모나코 GP 우승 후 눈물을 훔치며: \"이 우승은 당신을 위한 것이에요, 줄스.\"",
    },
    profile: [7, 6, 5, 9, 8, 5, 6, 5],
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
    narrative: {
      headline: "7번의 별을 넘어, 멈추지 않는 8번째 여정",
      story:
        "F1 최다 우승(103승), 최다 폴포지션 기록 보유자. 흑인 드라이버로서 편견이 가득한 모터스포츠에서 스포츠의 역사를 바꿔왔다. 2025년 페라리로 이적이라는 파격적인 선택으로 40대에 새 챕터를 시작했다. 트랙 밖에서도 사회운동과 문화 활동으로 F1의 경계를 허문 유일한 드라이버.",
      keyMoment:
        "\"We did it, Bono. We did it.\" — 2020 터키 GP, 7번째 챔피언십 확정 순간",
    },
    profile: [6, 9, 8, 8, 9, 5, 10, 8],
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
    narrative: {
      headline: "완벽주의자의 꼼꼼한 상승 곡선",
      story:
        "윌리엄스에서 3년간 최하위권 차로도 꾸준한 실력을 보여줬고, 2020 사히르 GP에서는 해밀턴 대신 출전해 우승 직전까지 달렸다. 메르세데스 이적 후 2022 브라질 GP 첫 우승을 차지하며 자신의 가치를 증명했다. 엔지니어들이 가장 신뢰하는 드라이버로, 조용하지만 분명히 올라가고 있다.",
      keyMoment:
        "2020 사히르 GP, 해밀턴 대신 출전해 압도적인 선두를 달리다 피트스톱 실수로 탈락 — 그 냉정함은 변하지 않았다",
    },
    profile: [4, 9, 8, 4, 5, 7, 5, 4],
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
    narrative: {
      headline: "18살에 전설의 자리를 이어받다",
      story:
        "루이스 해밀턴이 페라리로 떠난 메르세데스 시트를 18살에 물려받은, 역대 가장 큰 압박 속에서 데뷔한 드라이버. 유소년 시절부터 '이탈리아의 천재'로 주목받았고, 'Kimi'라는 이름은 킴미 라이코넨 팬인 아버지가 붙여줬다. 가장 무거운 기대를 짊어지고 그리드에 선 신예다.",
      keyMoment:
        "\"저는 그냥 제 레이스를 하면 돼요. 나머지는 신경 쓰지 않아요.\" — 데뷔 전 인터뷰",
    },
    profile: [7, 5, 6, 7, 9, 5, 2, 5],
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
    narrative: {
      headline: "40대에도 꺼지지 않는 불꽃, F1 역사 최고의 투사",
      story:
        "2005, 2006년 더블 챔피언 이후 20년 가까이 우승 트로피를 손에 넣지 못한 채 계속 싸우고 있다. 맥라렌-혼다와의 처참한 시절도, 2023 아스톤 마틴과의 8번의 포디엄도 모두 그의 불꺼지지 않는 투지를 보여준다. '팀이 잘못했다'를 무선에서 직접 말하는 유일한 드라이버, 은퇴는 그의 사전에 없다.",
      keyMoment:
        "\"I am not a rookie, do not negotiate with me.\" — 2023 스페인 GP 팀 무선",
    },
    profile: [8, 8, 10, 7, 9, 3, 9, 9],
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
    narrative: {
      headline: "비판 속에서도 흔들리지 않는, 자기만의 페이스",
      story:
        "아버지가 팀 오너인 드라이버라는 꼬리표는 평생 따라다닌다. 하지만 2021 터키 GP 폴포지션은 순수한 실력으로 빼낸 것이었다. 세계 최고의 드라이버 알론소와 매주 비교당하는 가장 어려운 포지션에서도 자기 페이스를 잃지 않고 버텨내고 있다.",
      keyMoment: "2021 터키 GP 폴포지션 — 모두가 의심했던 그가 가장 빠른 랩을 찍었다",
    },
    profile: [4, 6, 4, 6, 4, 7, 3, 3],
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
    narrative: {
      headline: "강등의 바닥에서 피워낸 기적의 우승",
      story:
        "레드불 메인팀에서 강등된 치욕을 딛고 2020 이탈리아 GP에서 기적 같은 우승을 해냈다. 절친 앙투안 위베르를 2019년 사고로 잃은 비극적인 순간을 겪으며 레이싱의 의미를 다시 찾았다. 감성적인 스토리와 투지 있는 레이싱이 공존하는 프랑스 드라이버.",
      keyMoment:
        "2020 이탈리아 GP 우승 후 눈물을 글썽이며: \"앙투안, 이건 너를 위한 거야.\"",
    },
    profile: [6, 6, 5, 9, 9, 6, 5, 3],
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
    narrative: {
      headline: "아르헨티나를 들썩인 돌풍, 역대 가장 빠른 팬덤 폭발",
      story:
        "2024년 시즌 중반 윌리엄스에 긴급 투입되자마자 아르헨티나 전체가 F1에 주목했다. 거침없고 열정적인 레이싱으로 단번에 강렬한 인상을 남겼고, 알핀으로 이적해 새 시즌을 맞이한다. 소셜에서 팬들과 직접 소통하며 역대 가장 빠르게 팬덤을 키운 드라이버.",
      keyMoment:
        "데뷔 레이스 후 담담하게: \"오늘은 배운 게 많아요. 다음 주엔 더 빠를게요.\"",
    },
    profile: [8, 4, 5, 10, 9, 5, 2, 7],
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
    narrative: {
      headline: "엘 플란 — 어떤 상황에도 흔들리지 않는 전략가",
      story:
        "페라리로부터 계약 종료 통보를 받고도 같은 시즌에 호주, 싱가포르, 멕시코 3승을 해낸 전무후무한 멘탈의 드라이버. '엘 플란(The Plan)'이 별명이 될 만큼 철저한 계획과 안정적인 레이싱이 강점이다. 팀을 떠날 때도 웃으며 떠나는 진정한 프로페셔널.",
      keyMoment:
        "페라리 퇴출 통보 후 시즌 첫 레이스 우승 직후: \"계획대로 됐네요.\"",
    },
    profile: [7, 8, 8, 8, 6, 7, 6, 4],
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
    narrative: {
      headline: "F1에서 가장 따뜻한 사람, 역경을 조용히 이겨낸 드라이버",
      story:
        "레드불 메인팀에서 강등된 후 1년간 시트를 잃었다가 윌리엄스에서 커리어를 재건했다. 2023년에는 중대한 수술을 이겨내고 다시 시트를 지켰다. 'F1에서 가장 좋은 사람'이라는 별명답게 팬들과의 진심 어린 소통이 그를 더욱 특별하게 만든다.",
      keyMoment:
        "2023년 심각한 수술 후 그리드로 복귀하며: \"살아있다는 게 먼저고, 레이싱은 그다음이에요.\"",
    },
    profile: [4, 7, 4, 9, 7, 8, 3, 3],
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
    narrative: {
      headline: "투사, 어려움을 딛고 F1까지 올라온 언더독",
      story:
        "어릴 적 어려운 가정 형편에 레이싱을 계속하기 위해 가족 모두가 집을 팔고 캠핑카 생활을 했다. 그 끝에 도달한 F1에서 2021 헝가리 GP 첫 우승을 이뤄냈다. 어떤 팀에서도 타협하지 않는 투지의 드라이버, 하스에서 새 챕터를 쓰고 있다.",
      keyMoment:
        "2021 헝가리 GP 우승 후 눈물을 글썽이며: \"이 우승은 가족 모두를 위한 거예요.\"",
    },
    profile: [7, 5, 5, 6, 9, 5, 4, 8],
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
    narrative: {
      headline: "두려움 없이 페라리로 포인트를 딴 역대 최연소 데뷔",
      story:
        "2024 사우디 아라비아 GP, 사이나스의 부상으로 갑작스럽게 페라리에 탑승해 포인트를 획득했다. 두려움이 없다는 게 이런 건지, 첫 레이스에서 7위를 기록하며 모두를 놀라게 했다. 이후 하스의 정규 드라이버로 자신의 가능성을 증명 중이다.",
      keyMoment:
        "페라리 첫 레이스 전날 밤: \"긴장된다고요? 아니요, 그냥 달리면 돼요.\"",
    },
    profile: [8, 6, 5, 6, 8, 5, 2, 7],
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
    narrative: {
      headline: "두려움이 없는 뉴질랜드의 돌풍",
      story:
        "대체 출전 기회마다 강렬한 인상을 남기며 결국 레이싱 불스의 주전 자리를 꿰찼다. 거침없는 공격적인 레이싱이 트레이드마크로, 아직 어리지만 그리드에서 두려울 것이 없어 보인다. 뉴질랜드 출신으로 국민적인 기대를 한 몸에 받고 있다.",
      keyMoment:
        "2023 시즌 중반 긴급 투입 첫 레이스에서 전 팀메이트를 오버테이크하며: \"그냥 제 드라이브를 했어요.\"",
    },
    profile: [9, 4, 5, 4, 6, 3, 2, 9],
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
    narrative: {
      headline: "미지의 가능성, F1 최연소 데뷔의 스웨덴 신예",
      story:
        "2026 시즌 F1 최연소 드라이버로 데뷔해 모든 기대를 짊어지고 그리드에 올랐다. 레드불 주니어 프로그램에서 빠르게 성장했으며, 아직 틀이 잡히지 않은 가능성 그 자체다. 이야기는 이제 막 시작됐다.",
      keyMoment: "데뷔 기자회견에서: \"두렵지 않아요. 그냥 제 레이스를 할 거예요.\"",
    },
    profile: [6, 4, 6, 5, 6, 5, 1, 7],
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
    narrative: {
      headline: "포디엄 없는 F1 최다 레이스, 침묵의 생존자",
      story:
        "F1 역사상 포디엄 없이 가장 많은 레이스에 출전한 드라이버. F1을 떠났다 돌아온 경험도 있고, 하스에서 팀을 이끄는 리더십도 보여줬다. 조용하고 묵묵하게 자기 일을 하는 스타일로, 아우디라는 새 프로젝트와 함께 마지막 챕터를 쓰고 있다.",
      keyMoment:
        "F1 복귀 후: \"저는 끝났다고 생각한 사람들에게 보여주고 싶었어요. 아직 여기 있어요.\"",
    },
    profile: [5, 8, 8, 3, 9, 6, 7, 4],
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
    narrative: {
      headline: "알론소의 제자, 브라질이 기다린 새 영웅",
      story:
        "2024 F2 챔피언으로 알론소 매니지먼트 소속의 '알론소의 제자'. 브라질 출신으로 세나, 바리첼로, 마사의 계보를 잇는 후계자를 기대받는 신예. 아우디 프로젝트의 핵심 자산으로 브라질 F1 팬들의 새 희망이 되고 있다.",
      keyMoment:
        "2024 F2 챔피언십 확정 후: \"알론소에게 배운 것들이 있어요. 그것을 F1에서 보여줄 거예요.\"",
    },
    profile: [7, 6, 7, 5, 8, 5, 2, 4],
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
    narrative: {
      headline: "멕시코의 심장, 팀을 위해 헌신한 영원한 팀 플레이어",
      story:
        "레드불에서 6시즌 동안 베르스타펜의 파트너로 활약하며 팀 챔피언십에 결정적으로 기여했다. 멕시코 GP에서 가장 뜨거운 팬들의 응원을 받는 드라이버로, 2021 바쿠 GP에서 역대 가장 드라마틱한 우승 중 하나를 만들어냈다. 이제 캐딜락이라는 새 도전에서 자신만의 챕터를 쓴다.",
      keyMoment: "2021 바쿠 GP 우승 후: \"이건 멕시코 전체를 위한 우승이에요.\"",
    },
    profile: [4, 7, 6, 8, 6, 10, 5, 3],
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
    narrative: {
      headline: "\"To Whom It May Concern\" — 침묵의 유머, 7년 인내의 사나이",
      story:
        "해밀턴 팀메이트로 메르세데스에서 7시즌을 보내며 4번의 팀 챔피언십에 기여했다. 연인과 이별 후 인스타그램에 올린 'To whom it may concern' 한 줄이 전 세계를 웃겼다. 핀란드 특유의 건조한 유머와 냉소로 팬들과 소통하는 개성 있는 드라이버.",
      keyMoment:
        "인스타그램 업로드: \"To Whom It May Concern\" — 이후 수백만 팔로워가 그를 알게 됐다",
    },
    profile: [3, 7, 6, 3, 8, 7, 5, 8],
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
    narrative: {
      headline: "무선 욕설을 예술로 승화한, F1 최고의 감성 드라이버",
      story:
        "팀 라디오 하이라이트에 반드시 등장하는 솔직한 감정 표현으로 전 세계 팬들의 밈이 됐다. 2026년 정규 시트를 잃고 레드불 테스트 드라이버가 됐지만, 그 열정과 솔직함은 변함이 없다. 아시아 F1 팬들의 절대적인 지지를 받는 일본 최고의 F1 드라이버.",
      keyMoment:
        "\"What the f***!\" — 매 레이스 팀 라디오 하이라이트의 단골 주인공",
    },
    profile: [9, 3, 4, 9, 8, 4, 3, 10],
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
    narrative: {
      headline: "F2 챔피언이지만 시트가 없다, 조용히 기회를 기다리는 자",
      story:
        "2022 F2 챔피언임에도 정규 F1 시트를 얻지 못한 가장 억울한 드라이버 중 하나. 아스톤 마틴 리저브로 조용히 자기 차례를 기다리며 실력을 갈고닦고 있다. 실력이 있다는 건 모두가 알고 있다 — 기회가 오면 폭발할 준비가 돼 있다.",
      keyMoment:
        "2022 F2 챔피언십 확정 후: \"기회는 반드시 와요. 준비되어 있을 거예요.\"",
    },
    profile: [3, 9, 7, 2, 9, 7, 2, 1],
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
    narrative: {
      headline: "그 이름의 무게를 견디며, 자신의 이름을 찾는 여정",
      story:
        "미하엘 슈마허의 아들로 이름만으로도 온 세계의 시선이 집중된다. 하스에서 정규 시트를 잃고 메르세데스 리저브가 됐지만, 아버지의 이름이 아닌 자신의 이름으로 F1에 남고 싶어한다. 가장 무거운 성을 짊어진 드라이버의 조용한 투쟁이 계속되고 있다.",
      keyMoment:
        "\"나는 미하엘의 아들 이전에 나 자신이에요. 내 이름을 만들고 싶어요.\"",
    },
    profile: [4, 6, 5, 5, 10, 5, 5, 3],
    isReserve: true,
  },
];

export function getDriver(id: string): Driver | undefined {
  return DRIVERS.find((d) => d.id === id);
}
