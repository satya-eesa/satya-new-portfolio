export interface ProjectMetric {
  label: string;
  value: string;
  subtext: string;
  percentage: number;
  secondaryLabel?: string;
  secondaryPercentage?: number;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'VLSI / RTL' | 'Robotics & Control' | 'Deep Learning' | string;
  status: string;
  role?: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  images?: {
    src: string;
    caption: string;
  }[];
  specifications?: { label: string; value: string }[];
  metrics?: ProjectMetric[];
}

export interface AcademicProject {
  title: string;
  domain: string;
  status: string;
  mentor: string;
  institution: string;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  badge: string;
  color: string;
  description: string;
  skills: {
    name: string;
    level: string;
    iconName?: string;
  }[];
}

export interface LeadershipRole {
  role: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface LeadershipItem {
  organization: string;
  subtitle: string;
  period: string;
  location: string;
  category: string;
  roles: LeadershipRole[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score?: string;
  location: string;
  description: string;
  coursesOrHighlights: string[];
  color: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  category: 'VLSI & Silicon' | 'Programming' | 'IoT & Cloud' | 'Cybersecurity' | string;
}

export interface AchievementItem {
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  category: 'Academics' | 'Engineering' | 'Competitive' | 'Leadership' | 'Vision';
  icon: string;
  color: string;
}
