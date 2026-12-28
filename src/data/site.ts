import raw from "./site-data.json";

export type LangStat = { name: string; pct: number; bytes: number; color: string };
export type DayCell = { d: string; c: number; l: number };
export type Week = DayCell[];

export type SiteData = {
  profile: {
    name: string;
    handle: string;
    role: string;
    github: string;
    linkedin: string;
    email: string;
    createdYear: number;
    publicRepos: number;
  };
  stats: {
    publicRepos: number;
    contributions: number;
    commits: number;
    pullRequests: number;
    issues: number;
    followers: number;
    years: number;
  };
  languages: LangStat[];
  contributions: { total: number; start: string; end: string; weeks: Week[] };
};

export const site = raw as SiteData;
