export interface ResourceLink {
  title: string;
  author?: string;
  url: string;
  note?: string;
}

export interface AlternativePick {
  label: string; // e.g., "Faster path", "Project-first", "Formal verification"
  title: string;
  author?: string;
  url: string;
  why: string;
}

export interface Subject {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  isNewIn2027?: boolean;
  hoursMinViable: string;
  hoursFull: string;
  whyNow: string;
  primaryBook: ResourceLink;
  primaryCourse: ResourceLink;
  flagshipProject: ResourceLink;
  aiStudyRule: string;
  minViableCheckpoint: string;
  deepMasteryCheckpoint: string;
  alternatives: AlternativePick[];
  changelog2020to2027: string;
}

export interface ReportCitation {
  id: string;
  title: string;
  org: string;
  year: string;
  category: 'macro' | 'tech';
  url: string;
  keyFinding: string;
  implication: string;
}
