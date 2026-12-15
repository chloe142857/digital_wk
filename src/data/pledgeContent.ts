/**
 * ============================================================================
 * [콘텐츠 통합 관리 파일]
 * 학교명, 약속 이름, 표지 줄바꿈, 교표·배지 이미지, 5대 핵심 가치별
 * 단계(설명 → 상황 미션 → 약속 체크)와 다짐서 문구를 한곳에서 수정할 수 있습니다.
 * ============================================================================
 */

import mission1BackpackImg from '../assets/images/mission_1_backpack_1797245398700.jpg';

export interface SchoolInfo {
  schoolName: string;
  academicYear: string;
  pledgeTitle: string;
  /** 여권 표지 제목 줄바꿈 라인 */
  coverTitleLines: [string, string];
  crestName: string;
  /** 교표 이미지 경로 (null이면 회색 자리+이름 표시) */
  crestImageUrl: string | null;
  certificateTitle: string;
  pledgeStatement: string;
}

export interface PledgeItem {
  id: string;
  text: string;
  sourceNote?: string;
}

export type MissionKind = 'backpack' | 'dilemmas' | 'bubbles' | 'shield' | 'stickers';

export interface MissionOption {
  id: string;
  text: string;
  /** backpack / shield / bubbles / stickers 에서 정답(또는 고칠 대상) 여부 */
  isCorrect: boolean;
  /** bubbles 전용: 고쳐진 포용적 말풍선 문장 + 화자 이름 */
  speaker?: string;
  correctedText?: string;
  /** shield 전용: 3단 방패 라벨 */
  shieldTier?: '1단 · 정보 보호' | '2단 · 시간 조절' | '3단 · 계정·건강';
  /** stickers 전용: 매칭되는 인증 스티커 라벨 */
  stickerLabel?: '기준 확인' | '출처·검증' | 'AI 범위 표기';
  /** 오답 선택 시 안내 문장 */
  wrongFeedback?: string;
}

export interface MissionSceneChoice {
  id: string;
  text: string;
  isCorrect: boolean;
  wrongFeedback?: string;
}

export interface MissionScene {
  id: string;
  phaseLabel: string;
  boardBadge: string;
  situationText: string;
  choices: [MissionSceneChoice, MissionSceneChoice];
}

export interface MissionStepData {
  id: string;
  type: 'mission';
  stepTitle: string;
  missionKind: MissionKind;
  situationText: string;
  guideText: string;
  directionHint: string;
  illustrationUrl: string;
  secondaryIllustrationUrl?: string;
  options: MissionOption[];
  scenes?: MissionScene[];
}

export type ValueStep =
  | {
      id: string;
      type: 'description';
      stepTitle: string;
      content: string;
    }
  | MissionStepData
  | {
      id: string;
      type: 'pledges';
      stepTitle: string;
      guideText?: string;
      items: PledgeItem[];
    }
  | {
      id: string;
      type: 'note';
      stepTitle: string;
      content: string;
    };

export interface CoreValueConfig {
  id: string;
  order: number;
  code: string;
  name: string;
  subtitle: string;
  badgeName: string;
  badgeImageUrl: string | null;
  accentColor: string;
  accentSoftBg: string;
  accentBorder: string;
  tapeVariant: 'gold' | 'mint' | 'blue';
  celebrationMessage: string;
  /** 순서대로 이어지는 단계 목록 (핵심 가치 설명 → 상황 미션 → 실천 약속 체크) */
  steps: ValueStep[];
}

export const SCHOOL_INFO: SchoolInfo = {
  schoolName: '불암고등학교',
  academicYear: '2027학년도',
  pledgeTitle: '2027학년도 AI·에듀테크 활용 약속',
  coverTitleLines: ['2027학년도', 'AI·에듀테크 활용 약속'],
  crestName: '불암고 교표',
  crestImageUrl: './assets/aistudio/image_45edcc46.png',
  certificateTitle: 'AI·에듀테크 활용 실천 다짐서',
  pledgeStatement:
    '나는 불암고등학교 학생으로서 5대 핵심 가치를 깊이 이해하고,\n스스로 생각하고 책임감 있게 AI와 에듀테크를 활용할 것을 약속합니다.',
};

export const CORE_VALUES: CoreValueConfig[] = [
  {
    id: 'agency',
    order: 1,
    code: 'VALUE 01',
    name: '주도성',
    subtitle: '스스로 질문하고 판단하는 힘',
    badgeName: '주도성 배지',
    badgeImageUrl: './assets/badges/badge_1_agency.png',
    accentColor: '#4B5BF5',
    accentSoftBg: '#EEF0FE',
    accentBorder: '#BFC6FA',
    tapeVariant: 'blue',
    celebrationMessage: '스스로 생각하고 결정하는\n주도성 배지를 얻었어요!',
    steps: [
      {
        id: 'agency-desc',
        type: 'description',
        stepTitle: '핵심 가치 설명',
        content: 'AI는 배움을 돕는 도구이며\n최종 판단의 주체는 나입니다.',
      },
      {
        id: 'agency-mission',
        type: 'mission',
        stepTitle: '상황 미션 · 내 탐구 가방에 담기',
        missionKind: 'backpack',
        situationText: '수행평가 주제를 정하고 보고서를 쓰는 상황이에요.',
        guideText: '주도적인 배움에 맞는 행동 3개를 눌러 가방에 담으세요.',
        directionHint: '스스로 생각하지 않는 행동 2개는 누르지 말고 건너뛰세요.',
        illustrationUrl: mission1BackpackImg,
        options: [
          {
            id: 'agency-m1',
            text: '배운 수업 내용을 떠올리며 내가 풀고 싶은 탐구 질문 정하기',
            isCorrect: true,
          },
          {
            id: 'agency-m2',
            text: '주제 고민할 시간 줄이려 AI가 뽑아준 인기 탐구 주제 그대로 고르기',
            isCorrect: false,
            wrongFeedback:
              'AI가 정해 준 주제를 그대로 쓰면 스스로 탐구 문제를 정하는 주도성을 놓치게 됩니다.',
          },
          {
            id: 'agency-m3',
            text: 'AI가 정리한 초안을 읽고 이해 안 되는 부분을 내 말로 고쳐 쓰기',
            isCorrect: true,
          },
          {
            id: 'agency-m4',
            text: 'AI 답변이 매끄러워서 어색한 단어 한두 개만 바꾼 뒤 보고서에 붙이기',
            isCorrect: false,
            wrongFeedback:
              '겉표현만 살짝 손보고 넘어가면 AI의 문장이 나의 판단과 논증을 대신하게 됩니다.',
          },
          {
            id: 'agency-m5',
            text: '내 주장과 근거 흐름에 맞게 발표 문장과 순서를 직접 다듬어 완성하기',
            isCorrect: true,
          },
        ],
      },
      {
        id: 'agency-pledges',
        type: 'pledges',
        stepTitle: '실천 약속 체크',
        guideText: '아래 약속 3가지를 모두 확인하고\n터치해 주세요.',
        items: [
          {
            id: 'agency-p1',
            text: '수업 목표와 연결된 탐구 질문이나 문제를 스스로 결정하겠습니다.',
            sourceNote: '활용 전·54쪽',
          },
          {
            id: 'agency-p2',
            text: 'AI 결과를 그대로 복사하지 않고 내 해석과 질문으로 다시 정리하겠습니다.',
            sourceNote: '활용 중·54쪽',
          },
          {
            id: 'agency-p3',
            text: '최종 결과물이 AI의 문장이 아니라 나의 판단과 논증으로 정리되도록 하겠습니다.',
            sourceNote: '활용 후·55쪽',
          },
        ],
      },
    ],
  },
  {
    id: 'purpose',
    order: 2,
    code: 'VALUE 02',
    name: '합목적성',
    subtitle: '배움의 본질에 맞는 활용',
    badgeName: '합목적성 배지',
    badgeImageUrl: './assets/badges/badge_2_purpose.png',
    accentColor: '#C89223',
    accentSoftBg: '#FCF5E3',
    accentBorder: '#EBD399',
    tapeVariant: 'gold',
    celebrationMessage: '배움의 목표를 잊지 않는\n합목적성 배지를 얻었어요!',
    steps: [
      {
        id: 'purpose-desc',
        type: 'description',
        stepTitle: '핵심 가치 설명',
        content: '기술 자체보다 나의 성장과 배움에\n도움 될 때만 활용합니다.',
      },
      {
        id: 'purpose-mission',
        type: 'mission',
        stepTitle: '상황 미션 · 수업 목표 지키는 선택',
        missionKind: 'dilemmas',
        situationText: '실제 수업과 시험 대비 상황에서 내 배움에 맞는 AI 활용을 골라요.',
        guideText: '각 수업 상황에서 내 성장과 배움에 도움이 되는 AI 활용을 누르세요.',
        directionHint: '4가지 교실 상황에서 목적에 맞는 활용을 선택하면 완료됩니다.',
        illustrationUrl: '',
        options: [],
        scenes: [
          {
            id: 'purpose-s1',
            phaseLabel: '01 · 활용 전 · 개념 정리',
            boardBadge: '내 약점부터 확인',
            situationText:
              '내일이 수행평가인데, 수업 시간에 배운 개념이 아직 헷갈리는 상황이에요.',
            choices: [
              {
                id: 'purpose-s1-a',
                text: 'AI에게 오늘 수업 핵심 요약본만 깔끔하게 정리해 달라고 한다',
                isCorrect: false,
                wrongFeedback:
                  'AI가 정리해 준 글만 훑어보면 다 아는 것처럼 느껴지지만, 막상 문제를 풀 때 내 생각이 막히기 쉬워요.',
              },
              {
                id: 'purpose-s1-b',
                text: '내가 이해한 내용을 먼저 적어 보고, 빠진 개념을 짚어 달라고 한다',
                isCorrect: true,
              },
            ],
          },
          {
            id: 'purpose-s2',
            phaseLabel: '02 · 활용 중 · 문제 해결',
            boardBadge: '힌트로 원리 이해',
            situationText:
              '어려운 서술형 문제를 10분째 고민하다 막혔어요. AI에게 어떻게 물을까요?',
            choices: [
              {
                id: 'purpose-s2-a',
                text: '내가 세운 첫 식을 보여 주고, 다음 단계로 넘어갈 힌트 하나만 묻는다',
                isCorrect: true,
              },
              {
                id: 'purpose-s2-b',
                text: '전체 풀이 과정을 단계별로 다 보여 달라고 한 뒤 노트에 옮겨 적는다',
                isCorrect: false,
                wrongFeedback:
                  '풀이 전체를 먼저 보고 옮겨 적으면 끝낸 것 같지만, 스스로 막힌 지점을 뚫는 힘이 자라지 않아요.',
              },
            ],
          },
          {
            id: 'purpose-s3',
            phaseLabel: '03 · 수업 중 · 태도 점검',
            boardBadge: '수업 목표에 집중',
            situationText:
              '모둠 탐구 활동 중인데, 디벗 속 AI 앱에 재미있는 기능들이 자꾸 눈에 띄어요.',
            choices: [
              {
                id: 'purpose-s3-a',
                text: '잠깐 기분 전환 삼아 수업 주제와 무관한 이미지나 농담을 생성해 본다',
                isCorrect: false,
                wrongFeedback:
                  '수업 목표에서 벗어나 흥미 위주로 시간을 쓰면 정작 우리 모둠 탐구에 집중할 시간을 잃게 돼요.',
              },
              {
                id: 'purpose-s3-b',
                text: '오늘 수업에 필요한 기능만 쓰고, 우리 모둠 주제를 검증할 자료를 찾는다',
                isCorrect: true,
              },
            ],
          },
          {
            id: 'purpose-s4',
            phaseLabel: '04 · 활용 후 · 스스로 성찰',
            boardBadge: '내 말로 설명 확인',
            situationText:
              'AI의 도움을 받아 발표 대본을 완성했어요. 제출하기 전에 무엇을 할까요?',
            choices: [
              {
                id: 'purpose-s4-a',
                text: '화면은 잠시 가리고, 핵심 내용을 내 말로 설명할 수 있는지 체크한다',
                isCorrect: true,
              },
              {
                id: 'purpose-s4-b',
                text: '맞춤법과 문단 길이만 빠르게 훑어본 뒤 마감 시간에 맞춰 바로 제출한다',
                isCorrect: false,
                wrongFeedback:
                  '겉모습만 다듬고 넘어가면 AI 활용이 내 학습 목표에 실제로 도움이 되었는지 점검할 기회를 놓쳐요.',
              },
            ],
          },
        ],
      },
      {
        id: 'purpose-pledges',
        type: 'pledges',
        stepTitle: '실천 약속 체크',
        guideText: '아래 약속 3가지를 모두 확인하고\n터치해 주세요.',
        items: [
          {
            id: 'purpose-p1',
            text: 'AI·에듀테크를 사용하는 이유가 학습 목표 달성에 연결되는지 확인하겠습니다.',
            sourceNote: '활용 전·54쪽',
          },
          {
            id: 'purpose-p2',
            text: '현재 활용 방식이 과제 완성만이 아니라 이해와 탐구 심화에 기여하는지 살피겠습니다.',
            sourceNote: '활용 중·54쪽',
          },
          {
            id: 'purpose-p3',
            text: 'AI·에듀테크 활용이 학습 목표 달성에 실제로 도움이 되었는지 스스로 성찰하겠습니다.',
            sourceNote: '활용 후·55쪽',
          },
        ],
      },
    ],
  },
  {
    id: 'inclusion',
    order: 3,
    code: 'VALUE 03',
    name: '포용성',
    subtitle: '모두를 존중하고 함께하는 배움',
    badgeName: '포용성 배지',
    badgeImageUrl: './assets/badges/badge_3_inclusion.png',
    accentColor: '#3B8A66',
    accentSoftBg: '#EAF6F0',
    accentBorder: '#B1DEC8',
    tapeVariant: 'mint',
    celebrationMessage: '다름을 존중하고 함께 성장하는\n포용성 배지를 얻었어요!',
    steps: [
      {
        id: 'inclusion-desc',
        type: 'description',
        stepTitle: '핵심 가치 설명',
        content: '특정 학생에게 치우치지 않고\n모두의 참여 기회를 보장합니다.',
      },
      {
        id: 'inclusion-pledges',
        type: 'pledges',
        stepTitle: '실천 약속 체크',
        guideText: '아래 약속 3가지를 모두 확인하고\n터치해 주세요.',
        items: [
          {
            id: 'inclusion-p1',
            text: '모둠 활동에서 역할을 나눌 때 특정 학생에게만 도구 사용이 집중되지 않도록 계획하겠습니다.',
            sourceNote: '활용 전·54쪽',
          },
          {
            id: 'inclusion-p2',
            text: '토의와 협업에서 반례·대안·한계 등 다른 관점을 포함하여 균형 있게 검토하겠습니다.',
            sourceNote: '활용 중·54쪽',
          },
          {
            id: 'inclusion-p3',
            text: 'AI·에듀테크로 생성한 결과물에 편견이나 차별적 표현, 관점이 없는지 점검하겠습니다.',
            sourceNote: '활용 후·55쪽',
          },
        ],
      },
    ],
  },
  {
    id: 'safety',
    order: 4,
    code: 'VALUE 04',
    name: '안전성',
    subtitle: '나와 공동체를 지키는 기준',
    badgeName: '안전성 배지',
    badgeImageUrl: './assets/badges/badge_4_safety.png',
    accentColor: '#CC5B45',
    accentSoftBg: '#FDEEEB',
    accentBorder: '#F2BEB4',
    tapeVariant: 'gold',
    celebrationMessage: '정보와 마음을 안전하게 지키는\n안전성 배지를 얻었어요!',
    steps: [
      {
        id: 'safety-desc',
        type: 'description',
        stepTitle: '핵심 가치 설명',
        content: '오류·개인정보 유출·과의존·유해물로부터\n안전을 지킵니다.',
      },
      {
        id: 'safety-pledges',
        type: 'pledges',
        stepTitle: '실천 약속 체크',
        guideText: '아래 약속 3가지를 모두 확인하고\n터치해 주세요.',
        items: [
          {
            id: 'safety-p1',
            text: '개인정보와 민감정보를 입력하지 않는 원칙을 먼저 확인하고 지키겠습니다.',
            sourceNote: '활용 전·54쪽',
          },
          {
            id: 'safety-p2',
            text: '특정 도구에 지나치게 의존하거나 과몰입하지 않도록 사용 시간을 조절하겠습니다.',
            sourceNote: '활용 중·54쪽',
          },
          {
            id: 'safety-p3',
            text: '개인 계정 정보를 안전하게 관리하고 사용 시간과 환경을 조절해 건강과 안전을 지키겠습니다.',
            sourceNote: '활용 후·55쪽',
          },
        ],
      },
    ],
  },
  {
    id: 'transparency',
    order: 5,
    code: 'VALUE 05',
    name: '투명성',
    subtitle: '정직한 출처와 책임 있는 기록',
    badgeName: '투명성 배지',
    badgeImageUrl: './assets/badges/badge_5_transparency.png',
    accentColor: '#364A8C',
    accentSoftBg: '#ECEFF8',
    accentBorder: '#B9C3E3',
    tapeVariant: 'blue',
    celebrationMessage: '정직하게 과정과 출처를 밝히는\n투명성 배지를 얻었어요!',
    steps: [
      {
        id: 'transparency-desc',
        type: 'description',
        stepTitle: '핵심 가치 설명',
        content: 'AI 활용 여부와 도출 과정을\n투명하게 밝혀 신뢰를 쌓습니다.',
      },
      {
        id: 'transparency-pledges',
        type: 'pledges',
        stepTitle: '실천 약속 체크',
        guideText: '아래 약속 3가지를 모두 확인하고\n터치해 주세요.',
        items: [
          {
            id: 'transparency-p1',
            text: '평가와 과제에서 AI·에듀테크 활용 안전수칙과 허용 범위, 표기 기준을 사전에 확인하겠습니다.',
            sourceNote: '활용 전·54쪽',
          },
          {
            id: 'transparency-p2',
            text: '사용 중인 자료의 출처와 참고 근거를 기록하며 검증 과정을 남기겠습니다.',
            sourceNote: '활용 중·54쪽',
          },
          {
            id: 'transparency-p3',
            text: 'AI·에듀테크의 도움을 받은 범위(아이디어, 개요, 문장, 코드, 검증 등)를 정직하게 표기하겠습니다.',
            sourceNote: '활용 후·55쪽',
          },
        ],
      },
    ],
  },
];

/** 특정 가치의 모든 약속 항목(pledges 타입 단계 내 items)을 순서대로 꺼내는 도우미 */
export function getValuePledgeItems(value: CoreValueConfig): PledgeItem[] {
  return value.steps.flatMap((step) => (step.type === 'pledges' ? step.items : []));
}

/** 오늘 날짜를 'YYYY년 MM월 DD일' 형식으로 반환 */
export function formatKoreanDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}년 ${month}월 ${day}일`;
}
