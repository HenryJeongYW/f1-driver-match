export type DimensionWeights = [number, number, number, number, number, number];
// [aggression, emotion, strategy, social, underdog, rebel]

export interface QuestionOption {
  emoji: string;
  text: string;
  weights: DimensionWeights;
}

export interface Question {
  id: number;
  context: string;
  question: string;
  options: QuestionOption[];
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    context:
      "Safety Car (사고 처리 중 전체 차량의 속도를 강제로 낮추는 차량) 이 투입됐어.",
    question: "피트스탑 할 절호의 찬스인데, 지금 타이어는 멀쩡해. 넌?",
    options: [
      {
        emoji: "📋",
        text: "바로 들어간다. 전략이 우선이야.",
        weights: [0, 0, 3, 0, 0, 1],
      },
      {
        emoji: "📍",
        text: "트랙에 남는다. 지금 위치가 더 중요해.",
        weights: [1, 0, 1, 0, 0, -1],
      },
      {
        emoji: "🎧",
        text: "팀한테 맡긴다. 그게 내 역할이야.",
        weights: [0, 0, 0, 1, 0, -2],
      },
      {
        emoji: "👀",
        text: "앞 차가 어떻게 하는지 보고 결정한다.",
        weights: [0, 0, 2, 0, 0, 0],
      },
    ],
  },
  {
    id: 2,
    context: "레이스 마지막 랩. 0.3초 차이로 뒤에서 추격당하고 있어.",
    question: "무선에서 팀이 '타이어 조심해'라고 외치는 중. 넌?",
    options: [
      {
        emoji: "🛡️",
        text: "타이어 관리하면서 완벽하게 방어한다.",
        weights: [0, 0, 2, 0, 0, 0],
      },
      {
        emoji: "💥",
        text: "더 밀어붙여서 차이를 벌린다.",
        weights: [3, 0, 0, 0, 0, 1],
      },
      {
        emoji: "😤",
        text: "무선에 욕이 좀 나올 수도... (팀이 이미 알고 있어)",
        weights: [1, 3, 0, 0, 0, 1],
      },
      {
        emoji: "🧘",
        text: "잡생각 없이 그냥 내 드라이브를 한다.",
        weights: [1, -1, 0, 0, 0, 0],
      },
    ],
  },
  {
    id: 3,
    context:
      "팀에서 오더가 내려왔어. 팀 전략상 '팀메이트에게 자리를 양보해라'.",
    question: "챔피언십 포인트 차이도 크지 않은 상황인데. 넌?",
    options: [
      {
        emoji: "✅",
        text: "따른다. 팀이 먼저야.",
        weights: [0, 0, 1, 0, 0, -3],
      },
      {
        emoji: "🤝",
        text: "협상을 시도한다. '10랩만 더 줘.'",
        weights: [0, 1, 2, 1, 0, 1],
      },
      {
        emoji: "🙃",
        text: "듣는 척하고 계속 싸운다.",
        weights: [2, 1, 0, 0, 0, 3],
      },
      {
        emoji: "❌",
        text: "대놓고 거부한다. 레이스 후에 설명할게.",
        weights: [0, 2, 0, 0, 0, 3],
      },
    ],
  },
  {
    id: 4,
    context: "퀄리파잉 (내일 그리드 순위 결정하는 예선). 마지막 아웃랩 중에",
    question: "갑자기 비가 쏟아지기 시작했어. 어떻게 해?",
    options: [
      {
        emoji: "🌧️",
        text: "비 타이어로 교체하러 들어간다. 리스크 줄여야 해.",
        weights: [0, 0, 3, 0, 0, 0],
      },
      {
        emoji: "🔥",
        text: "젖은 트랙 그냥 밀어붙인다. 이게 기회야.",
        weights: [3, 1, 0, 0, 2, 0],
      },
      {
        emoji: "📡",
        text: "팀한테 판단을 물어본다. 데이터가 있잖아.",
        weights: [0, 0, 1, 1, 0, -1],
      },
      {
        emoji: "⚡",
        text: "이런 불확실한 순간이 제일 설레. 그냥 달린다.",
        weights: [2, 2, 0, 0, 2, 1],
      },
    ],
  },
  {
    id: 5,
    context: "드디어 시즌 첫 포디엄 (3위 이내 입상)!",
    question: "레이스 후 인터뷰 마이크 앞에 선 넌?",
    options: [
      {
        emoji: "🥹",
        text: "흥분해서 말이 잘 안 나올 것 같아.",
        weights: [0, 3, 0, 0, 0, 0],
      },
      {
        emoji: "📊",
        text: "담담하게 팀 고맙다고, 다음 레이스 얘기.",
        weights: [0, -1, 1, 0, 0, 0],
      },
      {
        emoji: "😄",
        text: "팬들한테 재밌는 거 하나 남기고 싶어.",
        weights: [0, 1, 0, 3, 0, 0],
      },
      {
        emoji: "🎤",
        text: "오래 기억될 명언 하나 남기고 싶어.",
        weights: [0, 1, 0, 2, 0, 1],
      },
    ],
  },
  {
    id: 6,
    context: "팀메이트가 나보다 훨씬 좋은 차 세팅을 받았다는 걸 알게 됐어.",
    question: "확실히 불공평한 상황인데. 넌?",
    options: [
      {
        emoji: "🗣️",
        text: "팀한테 항의한다. 공평해야 해.",
        weights: [0, 1, 0, 0, 0, 2],
      },
      {
        emoji: "💪",
        text: "불리한 세팅으로 팀메이트 이겨버린다.",
        weights: [2, 0, 0, 0, 3, 2],
      },
      {
        emoji: "😌",
        text: "그러려니 한다. 다음 레이스에 잘 하면 돼.",
        weights: [0, -1, 1, 0, 0, -1],
      },
      {
        emoji: "📢",
        text: "미디어한테 살짝 흘린다.",
        weights: [0, 1, 0, 2, 0, 2],
      },
    ],
  },
  {
    id: 7,
    context:
      "DRS 존 (고속 구간에서 뒷날개를 열어 속도를 높이는 장치가 작동하는 구간)에서",
    question: "오버테이크 기회가 왔어. 근데 리스크가 꽤 높아. 넌?",
    options: [
      {
        emoji: "🚀",
        text: "무조건 시도한다. 안 하면 후회해.",
        weights: [3, 1, 0, 0, 1, 0],
      },
      {
        emoji: "⏳",
        text: "이번엔 참는다. 더 나은 타이밍이 올 거야.",
        weights: [0, 0, 2, 0, 0, 0],
      },
      {
        emoji: "🎲",
        text: "반쯤 시도하다가 상황 보고 결정.",
        weights: [1, 0, 1, 0, 0, 0],
      },
      {
        emoji: "📉",
        text: "오버테이크보다 페이스 관리가 먼저야.",
        weights: [0, -1, 2, 0, 0, 0],
      },
    ],
  },
  {
    id: 8,
    context: "오늘 레이스 결과가 처참했어. 차 문제, 전략 실수, 판단 착오...",
    question: "레이스 후 미디어 세션 (드라이버 인터뷰 시간). 넌?",
    options: [
      {
        emoji: "🔍",
        text: "솔직하게 다 말한다. 뭐가 잘못됐는지 팬들도 알아야 해.",
        weights: [0, 2, 0, 1, 0, 2],
      },
      {
        emoji: "🤐",
        text: "팀을 보호하는 선에서 말한다.",
        weights: [0, 0, 1, 0, 0, -1],
      },
      {
        emoji: "⏱️",
        text: "짧게 답하고 빨리 끝낸다.",
        weights: [0, -2, 0, -1, 0, 0],
      },
      {
        emoji: "😤",
        text: "분노나 실망을 감추지 않는다.",
        weights: [0, 3, 0, 0, 0, 1],
      },
    ],
  },
  {
    id: 9,
    context: "시즌 중반. 나는 챔피언십 4위인데 팀메이트는 2위야.",
    question: "나머지 절반, 어떤 전략으로 시즌을 끝낼래?",
    options: [
      {
        emoji: "⚔️",
        text: "팀메이트 이기는 것에 집중한다. 내부전이 시작이야.",
        weights: [2, 1, 0, 0, 0, 2],
      },
      {
        emoji: "🎯",
        text: "내 레이스 하면서 포인트를 착실히 챙긴다.",
        weights: [0, 0, 1, 0, 0, 0],
      },
      {
        emoji: "🎰",
        text: "위험한 전략 다 써서 역전을 노린다.",
        weights: [2, 0, 2, 0, 3, 1],
      },
      {
        emoji: "🤝",
        text: "팀과 상의해서 최적의 방향을 정한다.",
        weights: [0, 0, 1, 1, 0, -1],
      },
    ],
  },
  {
    id: 10,
    context: "드라이버로서의 철학을 물어봤어.",
    question: "당신을 가장 잘 표현하는 문장은?",
    options: [
      {
        emoji: "🥇",
        text: "\"1위가 아니면 의미없어.\"",
        weights: [2, 0, 0, 0, -1, 1],
      },
      {
        emoji: "📐",
        text: "\"계획이 맞아 떨어질 때 가장 짜릿해.\"",
        weights: [0, 0, 3, 0, 0, 0],
      },
      {
        emoji: "🎉",
        text: "\"팬들이 좋아해줄 때 제일 힘나.\"",
        weights: [0, 1, 0, 3, 0, 0],
      },
      {
        emoji: "🔓",
        text: "\"불가능하다고 할 때가 제일 재밌어.\"",
        weights: [2, 1, 0, 0, 3, 1],
      },
    ],
  },
];
