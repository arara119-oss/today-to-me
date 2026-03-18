export type TimeBlock = { id: string; start: string; end: string; label: string; color?: string };

export type Journal = {
  freeDiary?: string;
  didToday?: string;
  thoughtAbout?: string;
  concerns?: string;
  conclusion?: string;
  growth?: string;
};

export type DiaryAnalysis = {
  statusSummary: string;
  emotions: string[];
  mainWorries: string;
  meaningfulPoint: string;
  conclusionOrOpen: string;
};

export type Closing = {
  oneSentence: string;
  editSuggestion: string;
  affirmation: string;
  praise: string;
  tomorrowPlan: string;
  encouragement: string; // kept for backward compat
};

export type DailyRecord = {
  date: string;
  memo: string;
  freeDiary: string;
  analysis: DiaryAnalysis | null;
  sticker: string | null;
  journal: Journal;
  timeBlocks: TimeBlock[];
  summaryGenerated: boolean;
  mood: string | null;
  closing: Closing;
};

export type RecurringSchedule = {
  id: string;
  label: string;
  daysOfWeek: number[];
  color: string;
};

export const getEmptyRecord = (date: string): DailyRecord => ({
  date,
  memo: "",
  freeDiary: "",
  analysis: null,
  sticker: null,
  timeBlocks: [],
  journal: { didToday: "", thoughtAbout: "", concerns: "", conclusion: "", growth: "" },
  summaryGenerated: false,
  mood: null,
  closing: { oneSentence: "", editSuggestion: "", affirmation: "", praise: "", tomorrowPlan: "", encouragement: "" },
});

const PREFIX = "dailyReflection_";
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ─── Sample seed data ──────────────────────────────────────────────────────────

const SAMPLE_DAYS: DailyRecord[] = [
  {
    date: "2026-03-03",
    memo: "보고서 마감일. 저녁에 독서 모임.",
    freeDiary: "보고서 마감 때문에 온종일 긴장 상태였다. 커피를 세 잔이나 마셨고 점심도 제대로 못 먹었다. 그래도 어떻게든 제출했다. 저녁 독서 모임은 나갈까 말까 고민하다가 억지로 나갔는데, 오히려 기분이 많이 풀렸다. 사람들과 이야기하다 보니 긴장이 스르르 녹는 느낌.",
    analysis: {
      statusSummary: "긴장 속에서도 끝까지 해낸 하루였습니다.",
      emotions: ["불안/걱정", "피로/지침"],
      mainWorries: "보고서 마감 때문에 온종일 긴장 상태였다.",
      meaningfulPoint: "저녁 독서 모임에서 사람들과 이야기하다 보니 긴장이 풀렸다.",
      conclusionOrOpen: "억지로 나간 게 오히려 좋은 선택이었다.",
    },
    sticker: "버팀",
    timeBlocks: [
      { id: "1", start: "09:00", end: "13:00", label: "보고서 작성", color: "" },
      { id: "2", start: "13:00", end: "14:00", label: "점심 (간단히)", color: "" },
      { id: "3", start: "14:00", end: "18:00", label: "수정 및 제출", color: "" },
      { id: "4", start: "19:00", end: "21:00", label: "독서 모임", color: "" },
    ],
    journal: {}, summaryGenerated: true, mood: null,
    closing: { oneSentence: "긴장했지만 끝까지 해낸 하루.", editSuggestion: "", affirmation: "나는 압박감 속에서도 해낼 수 있는 사람입니다.", praise: "마감을 지킨 것", tomorrowPlan: "내일은 여유롭게 시작하기", encouragement: "" },
  },
  {
    date: "2026-03-05",
    memo: "재택근무 날. 오후에 산책 예정.",
    freeDiary: "오늘은 재택이라 여유롭게 시작했다. 오전에 밀린 이메일을 처리하고, 오후에는 기획서 초안을 잡았다. 점심 후에 동네를 한 바퀴 산책했는데 날씨가 좋아서 기분이 많이 좋아졌다. 오랜만에 나다운 하루를 보낸 것 같다.",
    analysis: {
      statusSummary: "나다운 속도로 흘러간 편안한 하루였습니다.",
      emotions: ["기쁨/행복"],
      mainWorries: "특별한 고민 없이 평온하게 지냈습니다.",
      meaningfulPoint: "산책을 통해 기분을 환기시켰다.",
      conclusionOrOpen: "재택근무 날은 이렇게 활용하는 게 좋겠다.",
    },
    sticker: "여유",
    timeBlocks: [
      { id: "1", start: "09:00", end: "11:00", label: "이메일 처리", color: "" },
      { id: "2", start: "11:00", end: "12:30", label: "기획서 초안", color: "" },
      { id: "3", start: "13:30", end: "14:30", label: "산책", color: "" },
      { id: "4", start: "15:00", end: "18:00", label: "기획서 정리", color: "" },
      { id: "5", start: "20:00", end: "21:00", label: "독서", color: "" },
    ],
    journal: {}, summaryGenerated: true, mood: null,
    closing: { oneSentence: "나다운 하루를 보냈다.", editSuggestion: "", affirmation: "나는 내 리듬을 알고 있습니다.", praise: "산책으로 기분을 챙긴 것", tomorrowPlan: "오전 루틴 유지하기", encouragement: "" },
  },
  {
    date: "2026-03-07",
    memo: "주말. 친구 만남.",
    freeDiary: "오랜만에 친구를 만났다. 카페에서 두 시간 넘게 이야기했는데 시간이 어떻게 가는지 몰랐다. 서로 힘들었던 이야기, 좋았던 이야기를 나누다 보니 마음이 가벼워졌다. 이런 시간이 가끔 꼭 필요한 것 같다.",
    analysis: {
      statusSummary: "소중한 사람과 함께해 마음이 충전된 하루였습니다.",
      emotions: ["기쁨/행복"],
      mainWorries: "특별한 고민 없이 평온하게 지냈습니다.",
      meaningfulPoint: "서로의 이야기를 나누며 마음이 가벼워졌다.",
      conclusionOrOpen: "이런 시간이 가끔 꼭 필요하다.",
    },
    sticker: "감사",
    timeBlocks: [
      { id: "1", start: "11:00", end: "13:00", label: "친구 만남 (카페)", color: "" },
      { id: "2", start: "13:00", end: "14:00", label: "점심 식사", color: "" },
      { id: "3", start: "15:00", end: "17:00", label: "쇼핑 & 산책", color: "" },
      { id: "4", start: "20:00", end: "21:30", label: "독서", color: "" },
    ],
    journal: {}, summaryGenerated: true, mood: null,
    closing: { oneSentence: "마음이 충전된 하루.", editSuggestion: "", affirmation: "나는 좋은 사람들과 연결되어 있습니다.", praise: "소중한 관계를 챙긴 것", tomorrowPlan: "내일 아침 가볍게 시작하기", encouragement: "" },
  },
  {
    date: "2026-03-10",
    memo: "팀 킥오프 미팅. 새 프로젝트 시작.",
    freeDiary: "새 프로젝트 킥오프 미팅이 있었다. 처음에는 어떻게 될지 걱정이 많았는데 회의가 생각보다 잘 흘러갔다. 팀원들이 각자 아이디어를 내면서 점점 구체화되는 게 느껴졌다. 기획 작업이 시작되니 설레기도 하고 부담도 된다.",
    analysis: {
      statusSummary: "새로운 시작에 설렘과 긴장이 함께 한 하루였습니다.",
      emotions: ["몰입/집중", "불안/걱정"],
      mainWorries: "처음에는 어떻게 될지 걱정이 많았다.",
      meaningfulPoint: "팀원들이 아이디어를 내면서 점점 구체화되는 게 느껴졌다.",
      conclusionOrOpen: "기획 작업이 시작되니 설레기도 하고 부담도 된다.",
    },
    sticker: "몰입",
    timeBlocks: [
      { id: "1", start: "09:00", end: "11:00", label: "킥오프 미팅", color: "" },
      { id: "2", start: "11:00", end: "13:00", label: "기획 리서치", color: "" },
      { id: "3", start: "14:00", end: "17:00", label: "기획서 작성", color: "" },
      { id: "4", start: "17:00", end: "18:00", label: "팀 슬랙 정리", color: "" },
    ],
    journal: {}, summaryGenerated: true, mood: null,
    closing: { oneSentence: "새로운 시작, 기대와 설렘.", editSuggestion: "", affirmation: "나는 새로운 도전을 즐길 수 있습니다.", praise: "킥오프에서 적극적으로 참여한 것", tomorrowPlan: "기획서 1차 초안 완성하기", encouragement: "" },
  },
  {
    date: "2026-03-12",
    memo: "디자인 리뷰 준비. 저녁 운동.",
    freeDiary: "오늘 하루 내내 머릿속이 복잡했다. 프로젝트 방향이 생각대로 잘 안 잡혀서 답답했고, 디자인 리뷰 준비도 생각보다 시간이 많이 걸렸다. 저녁에 헬스장에 가서 한 시간 운동했더니 조금 나아졌다. 머리를 비울 수 있는 시간이 필요했던 것 같다.",
    analysis: {
      statusSummary: "복잡한 마음을 운동으로 다스린 하루였습니다.",
      emotions: ["혼란", "피로/지침"],
      mainWorries: "프로젝트 방향이 생각대로 잘 안 잡혀서 답답했다.",
      meaningfulPoint: "운동으로 머리를 비울 수 있었다.",
      conclusionOrOpen: "머리를 비울 수 있는 시간이 필요하다.",
    },
    sticker: "복잡",
    timeBlocks: [
      { id: "1", start: "09:00", end: "12:00", label: "기획 방향 정리", color: "" },
      { id: "2", start: "13:00", end: "17:00", label: "디자인 리뷰 준비", color: "" },
      { id: "3", start: "17:00", end: "18:00", label: "팀 피드백", color: "" },
      { id: "4", start: "19:00", end: "20:00", label: "운동 (헬스장)", color: "" },
    ],
    journal: {}, summaryGenerated: true, mood: null,
    closing: { oneSentence: "복잡했지만 운동으로 숨 쉴 틈을 찾았다.", editSuggestion: "", affirmation: "나는 어려운 상황에서도 나를 돌볼 줄 압니다.", praise: "운동을 빠뜨리지 않은 것", tomorrowPlan: "내일은 하나씩 천천히", encouragement: "" },
  },
  {
    date: "2026-03-14",
    memo: "주말 정리의 날.",
    freeDiary: "오늘은 밀린 집안일을 했다. 오전에 청소하고 빨래를 돌리면서 집이 깨끗해지는 걸 보니 기분이 좋았다. 오후에는 한 주를 돌아보며 내 상태를 점검했다. 요즘 조금 지친 것 같다는 걸 인정하고 나니 오히려 마음이 가벼워졌다.",
    analysis: {
      statusSummary: "자신의 상태를 솔직히 인정하며 정리한 하루였습니다.",
      emotions: ["성장/배움", "피로/지침"],
      mainWorries: "요즘 조금 지친 것 같다.",
      meaningfulPoint: "지친 상태를 인정하고 나니 오히려 마음이 가벼워졌다.",
      conclusionOrOpen: "솔직한 자기 인식이 회복의 시작이다.",
    },
    sticker: "정리됨",
    timeBlocks: [
      { id: "1", start: "10:00", end: "12:00", label: "청소 & 빨래", color: "" },
      { id: "2", start: "13:00", end: "14:00", label: "점심 & 휴식", color: "" },
      { id: "3", start: "15:00", end: "17:00", label: "한 주 돌아보기", color: "" },
      { id: "4", start: "20:00", end: "21:30", label: "독서 & 명상", color: "" },
    ],
    journal: {}, summaryGenerated: true, mood: null,
    closing: { oneSentence: "솔직하게 나를 돌아본 하루.", editSuggestion: "", affirmation: "나는 나의 상태를 알고 돌볼 수 있습니다.", praise: "지침을 솔직히 인정한 용기", tomorrowPlan: "월요일에 천천히 시작하기", encouragement: "" },
  },
  {
    date: "2026-03-16",
    memo: "월요일 준비. 일찍 자기.",
    freeDiary: "내일 중요한 발표가 있어서 오늘 오전부터 계속 자료를 다듬었다. 생각보다 수정할 부분이 많아서 저녁까지 작업했다. 머릿속이 온통 발표 생각으로 가득 차 있다. 잘 할 수 있을지 걱정도 되지만, 준비는 충분히 한 것 같다.",
    analysis: {
      statusSummary: "발표를 앞두고 긴장하며 최선을 다한 하루였습니다.",
      emotions: ["불안/걱정", "몰입/집중"],
      mainWorries: "내일 중요한 발표가 있어서 걱정이 된다.",
      meaningfulPoint: "준비는 충분히 한 것 같다.",
      conclusionOrOpen: "잘 할 수 있을지 걱정도 되지만 최선은 다했다.",
    },
    sticker: "생각많음",
    timeBlocks: [
      { id: "1", start: "09:00", end: "13:00", label: "발표 자료 수정", color: "" },
      { id: "2", start: "14:00", end: "18:00", label: "발표 리허설", color: "" },
      { id: "3", start: "18:00", end: "19:00", label: "산책 (환기)", color: "" },
      { id: "4", start: "20:00", end: "21:00", label: "자료 최종 점검", color: "" },
    ],
    journal: {}, summaryGenerated: true, mood: null,
    closing: { oneSentence: "준비는 충분히 했다. 내일을 믿자.", editSuggestion: "", affirmation: "나는 준비된 만큼 잘 해낼 수 있습니다.", praise: "끝까지 준비를 놓지 않은 것", tomorrowPlan: "발표 10분 전에 심호흡 세 번", encouragement: "" },
  },
  {
    date: "2026-03-17",
    memo: "오후 2시 디자인 팀 리뷰 회의 준비하기. 퇴근 후 세탁소 들르기.",
    freeDiary: "오늘은 정말 바쁘게 지나간 하루였다. 오전에 다음 분기 기획안의 뼈대를 잡느라 시간을 많이 썼는데, 생각보다 복잡해서 머리가 아팠다. 점심을 먹고 산책을 잠깐 하면서 기분 전환을 했고, 오후에는 디자인 팀과 리뷰 회의를 진행했다.\n\n디자인 피드백을 주고받는 과정에서 일정이 조금 촉박해서 퀄리티를 타협해야 할지도 모른다는 압박감이 들었다. 완벽함보다는 일단 완성해서 피드백을 빠르게 받는 것이 낫다는 결론을 내렸지만, 그래도 아쉬움이 남는 건 어쩔 수 없다. 팀원들의 피드백을 수용하는 과정에서 내 시야가 조금 더 넓어짐을 느꼈다. 지치기도 했지만 한편으로는 뿌듯한 하루였다.",
    analysis: {
      statusSummary: "흔들림 속에서도 버텨낸 하루였습니다.",
      emotions: ["불안/걱정", "피로/지침", "성장/배움"],
      mainWorries: "일정이 조금 촉박해서 퀄리티를 타협해야 할지도 모른다는 압박감이 들었다.",
      meaningfulPoint: "팀원들의 피드백을 수용하는 과정에서 내 시야가 조금 더 넓어짐을 느꼈다.",
      conclusionOrOpen: "완벽함보다는 일단 완성해서 피드백을 빠르게 받는 것이 낫다는 결론을 내렸다.",
    },
    sticker: "뿌듯",
    timeBlocks: [
      { id: "1", start: "09:00", end: "11:00", label: "기획안 작성", color: "" },
      { id: "2", start: "11:00", end: "12:00", label: "이메일 회신", color: "" },
      { id: "3", start: "13:00", end: "14:00", label: "산책 및 점심", color: "" },
      { id: "4", start: "14:00", end: "16:00", label: "팀 리뷰 회의", color: "" },
      { id: "5", start: "16:00", end: "18:00", label: "디자인 수정", color: "" },
    ],
    journal: {
      didToday: "오전에는 다음 분기 기획안의 뼈대를 잡고, 오후에는 디자인 팀과 리뷰 회의를 진행했다.",
      thoughtAbout: "사용자 경험을 어떻게 하면 더 따뜻하게 만들 수 있을까.",
      concerns: "일정이 조금 촉박해서 퀄리티를 타협해야 할지도 모른다는 압박감이 들었다.",
      conclusion: "완벽함보다는 일단 완성해서 피드백을 빠르게 받는 것이 낫다.",
      growth: "팀원들의 피드백을 수용하는 과정에서 내 시야가 조금 더 넓어짐을 느꼈다.",
    },
    summaryGenerated: true,
    mood: null,
    closing: {
      oneSentence: "바쁘게 흘러갔지만, 그 속에서 작은 의미들을 발견한 하루였다.",
      editSuggestion: "오전에는 기획안 작업으로 바쁘게 시작했고, 오후 팀 리뷰에서는 일정 압박을 느끼면서도 팀원들의 피드백을 통해 시야가 넓어졌습니다. 완벽함보다 속도를 택한 결정이 아쉽기도 하지만, 그것 자체가 성장의 한 부분이었습니다.",
      affirmation: "나는 매일 조금씩 더 나은 방향으로 나아가고 있다.",
      praise: "압박감 속에서도 평정심을 유지한 점",
      tomorrowPlan: "아침에 일어나서 10분간 명상하기",
      encouragement: "오늘도 최선을 다한 너를 칭찬해. 충분히 잘하고 있어.",
    },
  },
];

export const storage = {
  async getRecord(date: string): Promise<DailyRecord> {
    await delay(300);
    const data = localStorage.getItem(`${PREFIX}${date}`);
    if (!data) return getEmptyRecord(date);
    const parsed = JSON.parse(data);
    return { ...getEmptyRecord(date), ...parsed } as DailyRecord;
  },

  async saveRecord(record: DailyRecord): Promise<DailyRecord> {
    await delay(200);
    localStorage.setItem(`${PREFIX}${record.date}`, JSON.stringify(record));
    return record;
  },

  async getSchedules(): Promise<RecurringSchedule[]> {
    await delay(200);
    const data = localStorage.getItem("recurringSchedules");
    if (!data) return [];
    return JSON.parse(data) as RecurringSchedule[];
  },

  async saveSchedules(schedules: RecurringSchedule[]): Promise<RecurringSchedule[]> {
    await delay(200);
    localStorage.setItem("recurringSchedules", JSON.stringify(schedules));
    return schedules;
  },

  async getMonthRecords(yearMonth: string): Promise<Record<string, DailyRecord>> {
    await delay(300);
    const records: Record<string, DailyRecord> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(PREFIX) && key.includes(yearMonth)) {
        const date = key.replace(PREFIX, "");
        records[date] = { ...getEmptyRecord(date), ...JSON.parse(localStorage.getItem(key) || "{}") };
      }
    }
    return records;
  },

  async getAllRecords(): Promise<DailyRecord[]> {
    const records: DailyRecord[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(PREFIX)) {
        records.push({ ...getEmptyRecord(""), ...JSON.parse(localStorage.getItem(key) || "{}") });
      }
    }
    return records.sort((a, b) => b.date.localeCompare(a.date));
  },

  seedSampleData() {
    // Force re-seed if the main record has old sticker format or missing editSuggestion
    const existing = localStorage.getItem(`${PREFIX}2026-03-17`);
    if (existing) {
      try {
        const parsed = JSON.parse(existing);
        const hasNewFormat =
          parsed.freeDiary !== undefined &&
          parsed.closing?.editSuggestion !== undefined &&
          (parsed.sticker === "뿌듯" || parsed.sticker === null); // new sticker ID
        if (hasNewFormat) return;
      } catch {}
    }

    // Seed all sample days
    for (const record of SAMPLE_DAYS) {
      localStorage.setItem(`${PREFIX}${record.date}`, JSON.stringify(record));
    }
  },
};
