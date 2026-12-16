import type {
  IContest,
  IRun,
  IStudent,
  ITeam,
  PioneerBoardData,
  PioneerEntry,
  StudentStanding,
  TeamStanding,
} from "@/libs/types";
import {
  PART1_END_INDEX,
  PART2_END_INDEX,
  STU_PART1_MAX_SCORE,
  STU_PART2_MAX_SCORE,
  STU_PART3_MAX_SCORE,
  TEAM_ADVANCED_THRESHOLD,
  TEAM_BASIC_THRESHOLD,
  TEAM_PART1_MAX_SCORE,
  TEAM_PART2_MAX_SCORE,
  TEAM_PART3_MAX_SCORE,
} from "@/composables/constant";

type StageIndex = 0 | 1 | 2;

interface ProblemMeta {
  index: number;
  stage: StageIndex;
  score: number;
}

interface EventStamp {
  timestamp: number;
  runId: string;
}

interface StudentProgress {
  maxScores: number[];
  partScores: [number, number, number];
  partFullCounts: [number, number, number];
  hasAdvancedFull: boolean;
  hasSummitFull: boolean;
  lastImprovement?: EventStamp;
  advancedPioneer?: EventStamp;
  summitPioneer?: EventStamp;
}

interface TeamProgress {
  partScores: [number, number, number];
  partFullCounts: [number, number, number];
  advancedPioneer?: EventStamp;
  summitPioneer?: EventStamp;
}

interface RankedStudent {
  standing: StudentStanding;
  progress: StudentProgress;
}

interface RankedTeam {
  standing: TeamStanding;
  highestLevel: StageIndex;
  highestLevelScore: number;
  highestLevelFullCount: number;
}

interface PioneerCandidate {
  event: EventStamp;
  entry: PioneerEntry;
}

export interface BoardData {
  students: StudentStanding[];
  teams: TeamStanding[];
  pioneer: PioneerBoardData;
}

function compareRunId(a: string, b: string): number {
  if (a.length !== b.length) {
    return a.length - b.length;
  }
  if (a === b) {
    return 0;
  }
  return a < b
    ? -1
    : 1;
}

function compareEvent(a: EventStamp, b: EventStamp): number {
  if (a.timestamp !== b.timestamp) {
    return a.timestamp - b.timestamp;
  }
  return compareRunId(a.runId, b.runId);
}

function getProblemStage(index: number): StageIndex {
  if (index <= PART1_END_INDEX) {
    return 0;
  }
  if (index <= PART2_END_INDEX) {
    return 1;
  }
  return 2;
}

function createStudentProgress(problemCount: number): StudentProgress {
  return {
    maxScores: Array.from<number>({ length: problemCount }).fill(0),
    partScores: [0, 0, 0],
    partFullCounts: [0, 0, 0],
    hasAdvancedFull: false,
    hasSummitFull: false,
  };
}

function createTeamProgress(): TeamProgress {
  return {
    partScores: [0, 0, 0],
    partFullCounts: [0, 0, 0],
  };
}

function pickPioneerEntries(candidates: PioneerCandidate[]): PioneerEntry[] {
  return [...candidates]
    .sort((a, b) => compareEvent(a.event, b.event))
    .slice(0, 5)
    .map(candidate => candidate.entry);
}

export function buildBoard(contest: IContest, students: IStudent[], teams: ITeam[], runs: IRun[]): BoardData {
  const problemMetaById = new Map<string, ProblemMeta>();
  contest.problems.forEach((problem, index) => {
    problemMetaById.set(problem.id, {
      index,
      stage: getProblemStage(index),
      score: problem.score,
    });
  });

  const studentById = new Map(students.map(student => [student.id, student]));
  const teamById = new Map(teams.map(team => [team.id, team]));
  const teamNameById = new Map(teams.map(team => [team.id, team.name]));
  const participantTeamId = new Map<string, string>();
  for (const student of students) {
    if (teamById.has(student.team_id)) {
      participantTeamId.set(student.id, student.team_id);
    }
  }

  const studentProgressById = new Map<string, StudentProgress>();
  for (const student of students) {
    studentProgressById.set(student.id, createStudentProgress(contest.problems.length));
  }

  const teamProgressById = new Map<string, TeamProgress>();
  for (const team of teams) {
    teamProgressById.set(team.id, createTeamProgress());
  }

  const sortedRuns = runs
    .filter((run) => {
      const teamId = participantTeamId.get(run.student_id);
      return teamId !== undefined && problemMetaById.has(run.problem_id);
    })
    .sort((a, b) => a.timestamp - b.timestamp || compareRunId(a.id, b.id));

  for (const run of sortedRuns) {
    const problemMeta = problemMetaById.get(run.problem_id);
    const student = studentProgressById.get(run.student_id);
    const teamId = participantTeamId.get(run.student_id);
    const team = teamId
      ? teamProgressById.get(teamId)
      : undefined;

    if (!problemMeta || !student || !team) {
      continue;
    }

    const previousScore = student.maxScores[problemMeta.index] ?? 0;
    if (run.score <= previousScore) {
      continue;
    }

    const delta = run.score - previousScore;
    const becameFull = run.score >= problemMeta.score && previousScore < problemMeta.score;

    student.maxScores[problemMeta.index] = run.score;
    student.partScores[problemMeta.stage] += delta;

    if (becameFull) {
      student.partFullCounts[problemMeta.stage] += 1;
      if (problemMeta.stage === 1) {
        student.hasAdvancedFull = true;
      } else if (problemMeta.stage === 2) {
        student.hasSummitFull = true;
      }
    }

    const event: EventStamp = {
      timestamp: run.timestamp,
      runId: run.id,
    };
    student.lastImprovement = event;

    if (!student.advancedPioneer && student.partScores[0] >= STU_PART1_MAX_SCORE && student.hasAdvancedFull) {
      student.advancedPioneer = event;
    }
    if (!student.summitPioneer && student.partScores[1] >= STU_PART2_MAX_SCORE && student.hasSummitFull) {
      student.summitPioneer = event;
    }

    team.partScores[problemMeta.stage] += delta;
    if (becameFull) {
      team.partFullCounts[problemMeta.stage] += 1;
    }

    if (!team.advancedPioneer && team.partScores[0] >= TEAM_BASIC_THRESHOLD) {
      team.advancedPioneer = event;
    }
    if (
      !team.summitPioneer
      && team.partScores[0] >= TEAM_BASIC_THRESHOLD
      && team.partScores[1] >= TEAM_ADVANCED_THRESHOLD
    ) {
      team.summitPioneer = event;
    }
  }

  const studentRankings: RankedStudent[] = students.map((student) => {
    const progress = studentProgressById.get(student.id)!;
    const part1Score = progress.partScores[0];
    const part2Score = progress.partScores[1];
    const part3Score = progress.partScores[2];

    const standing: StudentStanding = {
      ...student,
      rank: 0,
      score: part1Score + part2Score + part3Score,
      pioneers: {},
      problems_score: contest.problems.map((problem, index) => ({
        id: problem.id,
        label: problem.label,
        score: progress.maxScores[index] ?? 0,
      })),
      part1: { score: part1Score, ratio: (part1Score / STU_PART1_MAX_SCORE) * 100 },
      part2: { score: part2Score, ratio: (part2Score / STU_PART2_MAX_SCORE) * 100 },
      part3: { score: part3Score, ratio: (part3Score / STU_PART3_MAX_SCORE) * 100 },
    };

    return { standing, progress };
  });

  function getStudentOrderMetrics(entry: RankedStudent) {
    const level: StageIndex = entry.progress.partScores[2] > 0
      ? 2
      : entry.progress.partScores[1] > 0
        ? 1
        : 0;
    return {
      level,
      levelScore: entry.progress.partScores[level],
      levelFullCount: entry.progress.partFullCounts[level],
      reach: entry.progress.lastImprovement,
    };
  }

  function compareStudentOrder(a: RankedStudent, b: RankedStudent): number {
    if (b.standing.score !== a.standing.score) {
      return b.standing.score - a.standing.score;
    }

    const metricsA = getStudentOrderMetrics(a);
    const metricsB = getStudentOrderMetrics(b);
    if (metricsB.level !== metricsA.level) {
      return metricsB.level - metricsA.level;
    }
    if (metricsB.levelScore !== metricsA.levelScore) {
      return metricsB.levelScore - metricsA.levelScore;
    }
    if (metricsB.levelFullCount !== metricsA.levelFullCount) {
      return metricsB.levelFullCount - metricsA.levelFullCount;
    }
    if (metricsA.reach && metricsB.reach) {
      return compareEvent(metricsA.reach, metricsB.reach);
    }
    if (metricsA.reach) {
      return -1;
    }
    if (metricsB.reach) {
      return 1;
    }
    return 0;
  }

  studentRankings.sort(compareStudentOrder);

  let currentStudentRank = 0;
  let previousStudentScore: number | undefined;
  studentRankings.forEach(({ standing }, index) => {
    if (previousStudentScore === undefined || standing.score !== previousStudentScore) {
      currentStudentRank = index + 1;
      previousStudentScore = standing.score;
    }
    standing.rank = currentStudentRank;
  });

  const teamRankings: RankedTeam[] = teams.map((team) => {
    const progress = teamProgressById.get(team.id)!;
    const part1Score = progress.partScores[0];
    const part2Score = progress.partScores[1];
    const part3Score = progress.partScores[2];
    const advancedIncluded = part1Score >= TEAM_BASIC_THRESHOLD;
    const summitIncluded = advancedIncluded && part2Score >= TEAM_ADVANCED_THRESHOLD;
    const highestLevel: StageIndex = summitIncluded
      ? 2
      : advancedIncluded ? 1 : 0;
    const highestLevelScore = highestLevel === 2
      ? part3Score
      : highestLevel === 1
        ? part2Score
        : part1Score;
    const highestLevelFullCount = progress.partFullCounts[highestLevel];

    const standing: TeamStanding = {
      ...team,
      rank: 0,
      score: part1Score + (advancedIncluded ? part2Score : 0) + (summitIncluded ? part3Score : 0),
      pioneers: { advancedPerson: [], summitPerson: [] },
      part1: { score: part1Score, ratio: (part1Score / TEAM_PART1_MAX_SCORE) * 100, status: advancedIncluded },
      part2: { score: part2Score, ratio: (part2Score / TEAM_PART2_MAX_SCORE) * 100, status: summitIncluded },
      part3: { score: part3Score, ratio: (part3Score / TEAM_PART3_MAX_SCORE) * 100, status: false },
    };

    return {
      standing,
      highestLevel,
      highestLevelScore,
      highestLevelFullCount,
    };
  });

  teamRankings.sort((a, b) => {
    if (b.standing.score !== a.standing.score) {
      return b.standing.score - a.standing.score;
    }
    if (b.highestLevel !== a.highestLevel) {
      return b.highestLevel - a.highestLevel;
    }
    if (b.highestLevelScore !== a.highestLevelScore) {
      return b.highestLevelScore - a.highestLevelScore;
    }
    return b.highestLevelFullCount - a.highestLevelFullCount;
  });

  let currentTeamRank = 0;
  let previousTeamKey: string | undefined;
  teamRankings.forEach((entry, index) => {
    const key = `${entry.standing.score}|${entry.highestLevel}|${entry.highestLevelScore}|${entry.highestLevelFullCount}`;
    if (previousTeamKey === undefined || key !== previousTeamKey) {
      currentTeamRank = index + 1;
      previousTeamKey = key;
    }
    entry.standing.rank = currentTeamRank;
  });

  const studentStandingById = new Map(studentRankings.map(({ standing }) => [standing.id, standing]));
  const teamStandingById = new Map(teamRankings.map(({ standing }) => [standing.id, standing]));

  function makeStudentEntry(student: IStudent, score: number): PioneerEntry {
    return {
      id: student.id,
      name: student.name,
      team_name: teamNameById.get(student.team_id),
      school: student.school,
      college: student.college,
      class: student.class,
      score,
    };
  }

  function makeTeamEntry(team: ITeam, score: number): PioneerEntry {
    return {
      id: team.id,
      name: team.name,
      school: team.school,
      college: team.college,
      class: team.class,
      score,
    };
  }

  function pickTopCoder(): PioneerEntry[] {
    const topEntry = studentRankings[0];
    if (!topEntry || topEntry.standing.score <= 0) {
      return [];
    }

    return [
      makeStudentEntry(studentById.get(topEntry.standing.id)!, topEntry.standing.score),
    ];
  }

  const advancedPersonCandidates: PioneerCandidate[] = [];
  const summitPersonCandidates: PioneerCandidate[] = [];
  for (const student of students) {
    const progress = studentProgressById.get(student.id)!;
    const standing = studentStandingById.get(student.id)!;
    const entry = makeStudentEntry(student, standing.score);
    if (progress.advancedPioneer) {
      advancedPersonCandidates.push({ event: progress.advancedPioneer, entry });
    }
    if (progress.summitPioneer) {
      summitPersonCandidates.push({ event: progress.summitPioneer, entry });
    }
  }

  const advancedTeamCandidates: PioneerCandidate[] = [];
  const summitTeamCandidates: PioneerCandidate[] = [];
  for (const team of teams) {
    const progress = teamProgressById.get(team.id)!;
    const standing = teamStandingById.get(team.id)!;
    const entry = makeTeamEntry(team, standing.score);
    if (progress.advancedPioneer) {
      advancedTeamCandidates.push({ event: progress.advancedPioneer, entry });
    }
    if (progress.summitPioneer) {
      summitTeamCandidates.push({ event: progress.summitPioneer, entry });
    }
  }

  const pioneer: PioneerBoardData = {
    topCoder: pickTopCoder(),
    summitPerson: pickPioneerEntries(summitPersonCandidates),
    advancedPerson: pickPioneerEntries(advancedPersonCandidates),
    summitTeam: pickPioneerEntries(summitTeamCandidates),
    advancedTeam: pickPioneerEntries(advancedTeamCandidates),
  };

  function assignTeamPioneerRanks(entries: PioneerEntry[], key: "advancedTeam" | "summitTeam") {
    entries.forEach((entry, index) => {
      const standing = teamStandingById.get(entry.id);
      if (standing) {
        standing.pioneers[key] = index + 1;
      }
    });
  }

  function assignPersonPioneerRanks(entries: PioneerEntry[], key: "advancedPerson" | "summitPerson") {
    entries.forEach((entry, index) => {
      const rank = index + 1;
      const standing = studentStandingById.get(entry.id);
      if (standing) {
        standing.pioneers[key] = rank;
      }
      const teamId = participantTeamId.get(entry.id);
      const teamStanding = teamId
        ? teamStandingById.get(teamId)
        : undefined;
      if (teamStanding) {
        teamStanding.pioneers[key].push(rank);
      }
    });
  }

  assignTeamPioneerRanks(pioneer.advancedTeam, "advancedTeam");
  assignTeamPioneerRanks(pioneer.summitTeam, "summitTeam");
  assignPersonPioneerRanks(pioneer.advancedPerson, "advancedPerson");
  assignPersonPioneerRanks(pioneer.summitPerson, "summitPerson");

  return {
    students: studentRankings.map(({ standing }) => standing),
    teams: teamRankings.map(({ standing }) => standing),
    pioneer,
  };
}
