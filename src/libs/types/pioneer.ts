export interface PioneerEntry {
  id: string;
  name: string;
  team_name?: string;
  school: string;
  college?: string;
  class?: string;
  score: number;
}

export interface PioneerBoardData {
  topCoder: PioneerEntry[];
  summitPerson: PioneerEntry[];
  advancedPerson: PioneerEntry[];
  summitTeam: PioneerEntry[];
  advancedTeam: PioneerEntry[];
}

export type PioneerBadgeType
  = | "team-advanced"
    | "team-summit"
    | "person-advanced"
    | "person-summit";

export interface PioneerBadge {
  type: PioneerBadgeType;
  rank: number;
}

export interface StudentPioneerRanks {
  advancedPerson?: number;
  summitPerson?: number;
}

export interface TeamPioneerRanks {
  advancedTeam?: number;
  summitTeam?: number;
  advancedPerson: number[];
  summitPerson: number[];
}
