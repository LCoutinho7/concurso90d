export interface StatItem {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  sublabel?: string;
  iconName?: string;
}

export interface ContestTarget {
  id: string;
  name: string;
  organ: string;
  salary: string;
  subjects: string[];
  recommendedHoursPerDay: number;
}

export interface ModuleItem {
  id: number;
  title: string;
  duration: string;
  lessonsCount: number;
  description: string;
  highlights: string[];
  icon: string;
  color?: string;
}

export interface ComparisonRow {
  feature: string;
  traditional: string;
  traditionalBad: boolean;
  concurso90D: string;
  concurso90DGood: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  contest: string;
  placedRank: string;
  avatarUrl: string;
  quote: string;
  studyTimeMonths: number;
  verified: boolean;
}

export interface TimelinePhase {
  phaseNumber: number;
  title: string;
  daysRange: string;
  description: string;
  milestones: string[];
  activeMethod: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface PracticeQuestion {
  id: string;
  contest: string;
  subject: string;
  questionText: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}
