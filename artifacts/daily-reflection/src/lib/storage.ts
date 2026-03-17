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
  encouragement: string;
  tomorrowPlan: string;
  affirmation: string;
  praise: string;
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
  daysOfWeek: number[]; // 0 (Sun) to 6 (Sat)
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
  closing: { oneSentence: "", encouragement: "", tomorrowPlan: "", affirmation: "", praise: "" },
});

const PREFIX = "dailyReflection_";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const storage = {
  async getRecord(date: string): Promise<DailyRecord> {
    await delay(300);
    const data = localStorage.getItem(`${PREFIX}${date}`);
    if (!data) return getEmptyRecord(date);
    const parsed = JSON.parse(data);
    // Normalize: merge with empty record to ensure all fields exist (handles old data format)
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
        records[date] = JSON.parse(localStorage.getItem(key) || "");
      }
    }
    return records;
  },

  async getAllRecords(): Promise<DailyRecord[]> {
    const records: DailyRecord[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith(PREFIX)) {
        records.push(JSON.parse(localStorage.getItem(key) || "{}"));
      }
    }
    return records.sort((a, b) => b.date.localeCompare(a.date));
  },

  seedSampleData() {
    const existing = localStorage.getItem(`${PREFIX}2026-03-17`);
    // Re-seed if no data, or if old format (no freeDiary field)
    if (existing) {
      try {
        const parsed = JSON.parse(existing);
        if (parsed.freeDiary !== undefined) return; // already new format
      } catch {}
    }

    const sampleRecord: DailyRecord = {
      date: "2026-03-17",
      memo: "오후 2시 디자인 팀 리뷰 회의 준비하기. 퇴근 후 세탁소 들르기.",
      freeDiary: "오늘은 정말 바쁘게 지나간 하루였다. 오전에 다음 분기 기획안의 뼈대를 잡느라 시간을 많이 썼는데, 생각보다 복잡해서 머리가 아팠다. 점심을 먹고 산책을 잠깐 하면서 기분 전환을 했고, 오후에는 디자인 팀과 리뷰 회의를 진행했다. \n\n디자인 피드백을 주고받는 과정에서 일정이 조금 촉박해서 퀄리티를 타협해야 할지도 모른다는 압박감이 들었다. 완벽함보다는 일단 완성해서 피드백을 빠르게 받는 것이 낫다는 결론을 내렸지만, 그래도 아쉬움이 남는 건 어쩔 수 없다. 팀원들의 피드백을 수용하는 과정에서 내 시야가 조금 더 넓어짐을 느꼈다. 지치기도 했지만 한편으로는 뿌듯한 하루였다.",
      analysis: {
        statusSummary: "흔들림 속에서도 버텨낸 하루였습니다.",
        emotions: ["압박감", "아쉬움", "뿌듯함", "성장"],
        mainWorries: "일정이 조금 촉박해서 퀄리티를 타협해야 할지도 모른다는 압박감이 들었다.",
        meaningfulPoint: "팀원들의 피드백을 수용하는 과정에서 내 시야가 조금 더 넓어짐을 느꼈다.",
        conclusionOrOpen: "완벽함보다는 일단 완성해서 피드백을 빠르게 받는 것이 낫다는 결론을 내렸지만, 그래도 아쉬움이 남는 건 어쩔 수 없다."
      },
      sticker: "뿌듯함",
      timeBlocks: [
        { id: "1", start: "09:00", end: "11:00", label: "기획안 작성", color: "bg-blue-100/50 text-blue-800" },
        { id: "2", start: "11:00", end: "12:00", label: "이메일 회신", color: "bg-neutral-100/50 text-neutral-800" },
        { id: "3", start: "13:00", end: "14:00", label: "산책 및 점심", color: "bg-green-100/50 text-green-800" },
        { id: "4", start: "14:00", end: "16:00", label: "팀 리뷰 회의", color: "bg-purple-100/50 text-purple-800" },
        { id: "5", start: "16:00", end: "18:00", label: "디자인 수정", color: "bg-orange-100/50 text-orange-800" },
      ],
      journal: {
        didToday: "오전에는 다음 분기 기획안의 뼈대를 잡고, 오후에는 디자인 팀과 리뷰 회의를 진행했다.",
        thoughtAbout: "사용자 경험을 어떻게 하면 더 따뜻하게 만들 수 있을까에 대해 깊이 고민했다.",
        concerns: "일정이 조금 촉박해서 퀄리티를 타협해야 할지도 모른다는 압박감이 들었다.",
        conclusion: "완벽함보다는 일단 완성해서 피드백을 빠르게 받는 것이 낫다는 결론을 내렸다.",
        growth: "팀원들의 피드백을 수용하는 과정에서 내 시야가 조금 더 넓어짐을 느꼈다."
      },
      summaryGenerated: true,
      mood: null,
      closing: {
        oneSentence: "바쁘게 흘러갔지만, 그 속에서 작은 의미들을 발견한 하루였다.",
        encouragement: "오늘도 최선을 다한 너를 칭찬해. 충분히 잘하고 있어.",
        tomorrowPlan: "아침에 일어나서 10분간 명상하기",
        affirmation: "나는 매일 조금씩 더 나은 방향으로 나아가고 있다.",
        praise: "압박감 속에서도 평정심을 유지한 점"
      }
    };

    const sampleSchedules: RecurringSchedule[] = [
      { id: "s1", label: "주간 팀 미팅", daysOfWeek: [1], color: "bg-blue-200" }, // Monday
      { id: "s2", label: "운동 루틴", daysOfWeek: [2, 4, 6], color: "bg-green-200" }, // Tue, Thu, Sat
      { id: "s3", label: "독서 시간", daysOfWeek: [0, 1, 2, 3, 4, 5, 6], color: "bg-orange-200" }, // Everyday
    ];

    localStorage.setItem(`${PREFIX}2026-03-17`, JSON.stringify(sampleRecord));
    localStorage.setItem("recurringSchedules", JSON.stringify(sampleSchedules));
  }
};