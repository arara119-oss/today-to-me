import { type DiaryAnalysis, type Closing } from "./storage";

export function analyzeDiary(text: string): DiaryAnalysis {
  const words = text.split(/\s+/);
  
  const keywords = {
    joy: ["좋았", "기뻤", "즐거웠", "행복", "설레", "만족", "뿌듯", "감사", "기분 좋"],
    tired: ["힘들었", "피곤", "지쳤", "버거웠", "무거웠", "지쳐", "힘에 부쳐"],
    worry: ["걱정", "불안", "염려", "두렵", "긴장", "압박"],
    sad: ["슬펐", "우울", "외로웠", "허전", "아쉬웠", "서운"],
    focus: ["몰입", "집중", "빠져들", "흥미", "매력적"],
    confuse: ["혼란", "헷갈", "모르겠", "막막", "복잡"],
    growth: ["배웠", "성장", "깨달", "알게 됐", "이해했", "발견"]
  };

  const counts: Record<string, number> = {
    joy: 0, tired: 0, worry: 0, sad: 0, focus: 0, confuse: 0, growth: 0
  };

  for (const [category, wordsList] of Object.entries(keywords)) {
    for (const kw of wordsList) {
      if (text.includes(kw)) counts[category]++;
    }
  }

  // top 2-3 emotions
  const labels: Record<string, string> = {
    joy: "기쁨/행복", tired: "피로/지침", worry: "불안/걱정", 
    sad: "슬픔", focus: "몰입/집중", confuse: "혼란", growth: "성장/배움"
  };

  const sortedEmotions = Object.entries(counts)
    .filter(([_, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([cat]) => labels[cat]);

  if (sortedEmotions.length === 0) sortedEmotions.push("차분함");

  // statusSummary
  let statusSummary = "오늘도 하루를 성실히 마무리한 당신을 응원합니다.";
  const maxCategory = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
  
  if (counts.focus > 0 && counts.focus >= Math.max(counts.tired, counts.worry)) {
    statusSummary = "목표를 향해 꾸준히 나아간 하루였습니다.";
  } else if (counts.worry > 0 && counts.tired > 0) {
    statusSummary = "흔들림 속에서도 버텨낸 하루였습니다.";
  } else if (counts.growth > 0) {
    statusSummary = "스스로를 돌아보며 한 걸음 더 성장한 하루였습니다.";
  } else if (counts.tired > 0 && (counts.growth > 0 || counts.joy > 0)) {
    statusSummary = "지쳤지만 그 속에서 의미를 찾아낸 하루였습니다.";
  } else if (counts.joy === 0 && counts.tired === 0 && counts.worry === 0) {
    statusSummary = "잔잔하고 차분하게 흘러간 하루였습니다.";
  }

  const sentences = text.split(/[.!?\n]+/).map(s => s.trim()).filter(Boolean);

  let mainWorries = "특별한 고민 없이 평온하게 지냈습니다.";
  for (const s of sentences) {
    if (keywords.worry.some(kw => s.includes(kw)) || keywords.confuse.some(kw => s.includes(kw))) {
      mainWorries = s.length > 50 ? s.slice(0, 50) + "..." : s;
      break;
    }
  }

  let meaningfulPoint = "오늘 하루를 성실히 살아낸 것 자체가 의미 있습니다.";
  for (const s of sentences) {
    if (keywords.growth.some(kw => s.includes(kw))) {
      meaningfulPoint = s.length > 60 ? s.slice(0, 60) + "..." : s;
      break;
    }
  }

  let conclusionOrOpen = "아직 정리 중인 부분이 남아 있지만, 괜찮습니다.";
  for (const s of sentences) {
    if (["결론", "결국", "깨달", "정했", "하기로"].some(kw => s.includes(kw))) {
      conclusionOrOpen = s.length > 60 ? s.slice(0, 60) + "..." : s;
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

  if (!result.encouragement) {
    if (analysis.emotions.includes("피로/지침")) {
      result.encouragement = "오늘도 정말 수고했어요. 이 하루가 결코 가볍지 않았음을 알아요.";
    } else if (analysis.emotions.includes("기쁨/행복")) {
      result.encouragement = "기분 좋은 하루를 보낸 나를 칭찬해!";
    } else {
      result.encouragement = "오늘도 최선을 다한 너를 응원해. 충분히 잘하고 있어.";
    }
  }

  if (!result.affirmation) {
    result.affirmation = "나는 매일 배우고 성장하는 사람입니다.";
  }

  if (!result.praise) {
    if (analysis.emotions.includes("성장/배움")) {
      result.praise = "오늘 스스로를 돌아본 용기";
    } else if (analysis.emotions.includes("피로/지침")) {
      result.praise = "지치면서도 포기하지 않은 끈기";
    } else {
      result.praise = "오늘 하루를 충실히 살아낸 것";
    }
  }

  return result;
}