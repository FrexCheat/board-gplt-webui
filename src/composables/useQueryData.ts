import type { IContest, IRun, IStudent, ITeam } from "@/libs/types";
import { useQuery } from "@tanstack/vue-query";

export interface QueryData {
  contest: IContest;
  students: IStudent[];
  teams: ITeam[];
  runs: IRun[];
}

async function fetch_data(): Promise<QueryData> {
  const urls = [
    "/data/contest.json",
    "/data/students.json",
    "/data/teams.json",
    "/data/run.json",
  ];
  const res = await Promise.all(urls.map(url => fetch(url)));
  const failed = res.find(response => response.status < 200 || response.status >= 300);

  if (failed) {
    const { status, statusText } = failed;
    throw new Error(`fetch data failed. [status=${status}] [statusText=${statusText}]`);
  }

  const [contest, students, teams, runs] = await Promise.all(res.map(response => response.json())) as [
    IContest,
    IStudent[],
    ITeam[],
    IRun[],
  ];

  return {
    contest,
    students,
    teams,
    runs,
  };
}

export function useQueryData(queryOnce = false) {
  const retry = 3;
  let refetchInterval: number | false = window.QUERY_INTERVAL;

  if (queryOnce) {
    refetchInterval = false;
  }

  return useQuery({
    queryKey: ["boardData"],
    queryFn: () => fetch_data(),
    retry,
    refetchInterval,
  });
}
