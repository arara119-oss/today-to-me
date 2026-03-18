import { type DiaryAnalysis, type Closing } from "./storage";

export function analyzeDiary(text: string): DiaryAnalysis {
  const keywords = {
    joy:     ["좋았", "기뻤", "즐거웠", "행복", "설레", "만족", "뿌듯", "감사", "기분 좋", "가벼"],
    tired:   ["힘들었", "피곤", "지쳤", "버거웠", "무거웠", "지쳐", "힘에 부쳐", "탈진"],
    worry:   ["걱정", "불안", "염려", "두렵", "긴장", "압박", "답답"],
    sad:     ["슬펐", "우울", "외로웠", "허전", "아쉬웠", "서운", "속상"],
    focus:   ["몰입", "집중", "빠져들", "흥미", "매력적", "깊이"],
    confuse: ["혼란", "헷갈", "모르겠", "막막", "복잡", "뒤섞"],
    growth:  ["배웠", "성장", "깨달", "알게 됐", "이해했", "발견", "깨달음"],
    social:  ["팀원", "친구", "가족", "대화", "함께", "만났", "나눴"],
  };

  const counts: Record<string, number> = Object.fromEntries(
    Object.keys(keywords).map(k => [k, 0])
  );

  for (const [cat, wordsList] of Object.entries(keywords)) {
    for (const kw of wordsList) {
      if (text.includes(kw)) counts[cat]++;
    }
  }

  // Map to display emotion labels
  const emotionLabels: Record<string, string> = {
    joy:     "기쁨/행복",
    tired:   "피로/지침",
    worry:   "불안/걱정",
    sad:     "슬픔",
    focus:   "몰입/집중",
    confuse: "혼란",
    growth:  "성장/배움",
    social:  "연결/따뜻함",
  };

  const sortedEmotions = Object.entries(counts)
    .filter(([, c]) => c > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([cat]) => emotionLabels[cat]);

  if (sortedEmotions.length === 0) sortedEmotions.push("차분함");

  // One-line summary
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  let statusSummary = "오늘도 하루를 성실히 마무리한 당신을 응원합니다.";

  if (counts.focus >= 2) {
    statusSummary = "목표를 향해 깊이 집중한 하루였습니다.";
  } else if (counts.worry > 0 && counts.tired > 0) {
    statusSummary = "흔들림 속에서도 끝까지 버텨낸 하루였습니다.";
  } else if (counts.growth >= 2) {
    statusSummary = "스스로를 돌아보며 한 걸음 성장한 하루였습니다.";
  } else if (counts.joy >= 2) {
    statusSummary = "따뜻하고 감사한 순간들이 가득한 하루였습니다.";
  } else if (counts.tired > 0 && counts.growth > 0) {
    statusSummary = "지쳤지만 그 속에서 의미를 찾아낸 하루였습니다.";
  } else if (counts.social > 0 && counts.joy > 0) {
    statusSummary = "소중한 사람들과 함께해 마음이 채워진 하루였습니다.";
  } else if (total === 0) {
    statusSummary = "잔잔하고 차분하게 흘러간 하루였습니다.";
  }

  const sentences = text.split(/[.!?\n]+/).map(s => s.trim()).filter(Boolean);

  const truncate = (s: string, n: number) => s.length > n ? s.slice(0, n) + "..." : s;

  // 주요 고민
  let mainWorries = "특별한 고민 없이 평온하게 지냈습니다.";
  for (const s of sentences) {
    const worryKws = [...keywords.worry, ...keywords.confuse, ...keywords.sad];
    if (worryKws.some(kw => s.includes(kw))) {
      mainWorries = truncate(s, 60);
      break;
    }
  }

  // 의미 있는 포인트
  let meaningfulPoint = "오늘 하루를 성실히 살아낸 것 자체가 의미 있습니다.";
  for (const s of sentences) {
    if ([...keywords.growth, ...keywords.joy].some(kw => s.includes(kw))) {
      meaningfulPoint = truncate(s, 70);
      break;
    }
  }

  // 결론 또는 아직 남은 질문
  let conclusionOrOpen = "아직 정리 중인 부분이 남아 있지만, 그것도 괜찮습니다.";
  for (const s of sentences) {
    if (["결론", "결국", "깨달", "정했", "하기로", "그래서", "앞으로"].some(kw => s.includes(kw))) {
      conclusionOrOpen = truncate(s, 70);
      break;
    }
  }

  return { statusSummary, emotions: sortedEmotions, mainWorries, meaningfulPoint, conclusionOrOpen };
}

export function suggestClosing(analysis: DiaryAnalysis, existingClosing: Closing): Closing {
  const result = { ...existingClosing };

  if (!result.oneSentence) {
    result.oneSentence = analysis.statusSummary;
  }

  if (!result.editSuggestion) {
    // Generate a polished version of the day's narrative
    const emotionStr = analysis.emotions.join(", ");
    if (analysis.emotions.includes("피로/지침") && analysis.emotions.includes("성장/배움")) {
      result.editSuggestion = `오늘은 지치기도 했지만, 그 안에서 ${analysis.meaningfulPoint} 쉽지 않은 하루였지만 한 걸음 나아갔습니다.`;
    } else if (analysis.emotions.includes("불안/걱정")) {
      result.editSuggestion = `걱정과 긴장 속에서도 하루를 버텨냈습니다. ${analysis.conclusionOrOpen}`;
    } else if (analysis.emotions.includes("기쁨/행복")) {
      result.editSuggestion = `오늘은 감사한 순간들이 많았습니다. ${analysis.meaningfulPoint}`;
    } else {
      result.editSuggestion = `${analysis.statusSummary} ${analysis.meaningfulPoint}`;
    }
  }

  if (!result.affirmation) {
    if (analysis.emotions.includes("성장/배움")) {
      result.affirmation = "나는 매일 배우고 성장하는 사람입니다.";
    } else if (analysis.emotions.includes("피로/지침")) {
      result.affirmation = "나는 지쳐도 나 자신을 돌볼 줄 아는 사람입니다.";
    } else if (analysis.emotions.includes("불안/걱정")) {
      result.affirmation = "나는 불안해도 앞으로 나아갈 수 있습니다.";
    } else {
      result.affirmation = "나는 오늘도 충분히 잘 살아가고 있습니다.";
    }
  }

  if (!result.praise) {
    if (analysis.emotions.includes("성장/배움")) {
      result.praise = "오늘 스스로를 돌아본 용기";
    } else if (analysis.emotions.includes("피로/지침")) {
      result.praise = "지치면서도 포기하지 않은 끈기";
    } else if (analysis.emotions.includes("기쁨/행복")) {
      result.praise = "감사한 순간을 알아챈 감수성";
    } else {
      result.praise = "오늘 하루를 충실히 살아낸 것";
    }
  }

  if (!result.tomorrowPlan) {
    result.tomorrowPlan = "내일 딱 한 가지, 작은 것부터 시작하기";
  }

  return result;
}
