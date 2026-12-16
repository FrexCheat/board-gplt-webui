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
