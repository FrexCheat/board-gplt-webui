<script setup lang="ts">
import type { MultiSelectOption } from "@/components/common/MultiSelect.vue";
import type {
  IContest,
  IStudent,
  ITeam,
  PioneerBoardData,
  StudentStanding,
  TeamStanding,
} from "@/libs/types";
import type { RankView } from "@/types";
import { CloudDownload, LoaderCircle } from "@lucide/vue";
import MultiSelect from "@/components/common/MultiSelect.vue";
import PioneerBoard from "@/components/PioneerBoard.vue";
import RankHeader from "@/components/RankHeader.vue";
import StudentItem from "@/components/StudentItem.vue";
import TeamItem from "@/components/TeamItem.vue";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useQueryData } from "@/composables/useQueryData";
import { buildBoard } from "@/libs/core/board";
import { exportStandings } from "@/libs/core/export";

interface AnswerTableRow {
  id: string;
  rank: number;
  name: string;
  part1: number;
  part2: number;
  part3: number;
  score: number;
  [key: string]: string | number;
}

interface AnswerTableColumn {
  title: string;
  colKey: string;
  width?: number;
  className?: string;
}

interface AnswerDialogInfo {
  name: string;
  school: string;
  college?: string;
  class?: string;
}

type FilterKey = "name" | "school" | "college" | "class";

type FilterState = Record<FilterKey, string[]>;

interface FilterOptionSet {
  name: MultiSelectOption[];
  school: MultiSelectOption[];
  college: MultiSelectOption[];
  class: MultiSelectOption[];
}

interface FilterableStanding {
  id: string;
  name: string;
  school: string;
  college?: string;
  class?: string;
}

const filterCollator = new Intl.Collator("zh-CN", { numeric: true });

function toFilterOptions(values: Array<string | undefined>): MultiSelectOption[] {
  const unique = new Set<string>();
  for (const value of values) {
    if (value) {
      unique.add(value);
    }
  }
  return Array.from(unique)
    .sort((a, b) => filterCollator.compare(a, b))
    .map(value => ({ label: value, value }));
}

function createFilterOptions(rows: FilterableStanding[]): FilterOptionSet {
  return {
    name: toFilterOptions(rows.map(row => row.name)),
    school: toFilterOptions(rows.map(row => row.school)),
    college: toFilterOptions(rows.map(row => row.college)),
    class: toFilterOptions(rows.map(row => row.class)),
  };
}

function hasActiveFilter(filters: FilterState): boolean {
  return filters.name.length > 0
    || filters.school.length > 0
    || filters.college.length > 0
    || filters.class.length > 0;
}

function isFilterMatched(row: FilterableStanding, filters: FilterState): boolean {
  return (filters.name.length > 0 && filters.name.includes(row.name))
    || (filters.school.length > 0 && filters.school.includes(row.school))
    || (filters.college.length > 0 && row.college !== undefined && filters.college.includes(row.college))
    || (filters.class.length > 0 && row.class !== undefined && filters.class.includes(row.class));
}

function applyFilters<T extends FilterableStanding>(
  rows: T[],
  filters: FilterState,
): { rows: T[]; matchedIds: Set<string> } {
  if (!hasActiveFilter(filters)) {
    return {
      rows,
      matchedIds: new Set<string>(),
    };
  }

  const matched: T[] = [];
  const unmatched: T[] = [];
  const matchedIds = new Set<string>();
  for (const row of rows) {
    if (isFilterMatched(row, filters)) {
      matched.push(row);
      matchedIds.add(row.id);
    } else {
      unmatched.push(row);
    }
  }
  return {
    rows: [
      ...matched,
      ...unmatched,
    ],
    matchedIds,
  };
}

const contestData = ref({} as IContest);
const studentsData = ref<IStudent[]>([]);
const teamsData = ref<ITeam[]>([]);

const studentsStandings = ref<StudentStanding[]>([]);
const teamsStandings = ref<TeamStanding[]>([]);
const pioneerData = ref<PioneerBoardData>({
  topCoder: [],
  summitPerson: [],
  advancedPerson: [],
  summitTeam: [],
  advancedTeam: [],
});

const { data, isError, error } = useQueryData();

const title = useTitle("ZZULI GPLT Board");

const firstLoaded = ref(false);
const activeView = ref<RankView>("team");
const headerTitle = computed(() => contestData.value.title ?? "");

const isModalVisible = ref(false);
const tableData = ref<AnswerTableRow[]>([]);
const dialogInfo = ref<AnswerDialogInfo | null>(null);

const tableColumns = ref<AnswerTableColumn[]>([
  {
    title: "#",
    colKey: "rank",
    width: 60,
    className: "sticky left-0 z-20",
  },
  {
    title: "姓名",
    colKey: "name",
    width: 90,
    className: "sticky left-[60px] z-20",
  },
  {
    title: "1-1",
    colKey: "1-1",
    className: "table_lv1_col",
    width: 60,
  },
  {
    title: "1-2",
    colKey: "1-2",
    className: "table_lv1_col",
    width: 60,
  },
  {
    title: "1-3",
    colKey: "1-3",
    className: "table_lv1_col",
    width: 60,
  },
  {
    title: "1-4",
    colKey: "1-4",
    className: "table_lv1_col",
    width: 60,
  },
  {
    title: "1-5",
    colKey: "1-5",
    className: "table_lv1_col",
    width: 60,
  },
  {
    title: "1-6",
    colKey: "1-6",
    className: "table_lv1_col",
    width: 60,
  },
  {
    title: "1-7",
    colKey: "1-7",
    className: "table_lv1_col",
    width: 60,
  },
  {
    title: "1-8",
    colKey: "1-8",
    className: "table_lv1_col",
    width: 60,
  },
  {
    title: "2-1",
    colKey: "2-1",
    className: "table_lv2_col",
    width: 60,
  },
  {
    title: "2-2",
    colKey: "2-2",
    className: "table_lv2_col",
    width: 60,
  },
  {
    title: "2-3",
    colKey: "2-3",
    className: "table_lv2_col",
    width: 60,
  },
  {
    title: "2-4",
    colKey: "2-4",
    className: "table_lv2_col",
    width: 60,
  },
  {
    title: "3-1",
    colKey: "3-1",
    className: "table_lv3_col",
    width: 60,
  },
  {
    title: "3-2",
    colKey: "3-2",
    className: "table_lv3_col",
    width: 60,
  },
  {
    title: "3-3",
    colKey: "3-3",
    className: "table_lv3_col",
    width: 60,
  },
  {
    title: "基础分",
    colKey: "part1",
    width: 75,
  },
  {
    title: "进阶分",
    colKey: "part2",
    width: 75,
  },
  {
    title: "登顶分",
    colKey: "part3",
    width: 75,
  },
  {
    title: "总分",
    colKey: "score",
    width: 70,
    className: "sticky right-0 z-20",
  },
]);

const teamFilters = reactive<FilterState>({
  name: [],
  school: [],
  college: [],
  class: [],
});
const studentFilters = reactive<FilterState>({
  name: [],
  school: [],
  college: [],
  class: [],
});
const teamFilterOptions = computed(() => createFilterOptions(teamsStandings.value));
const studentFilterOptions = computed(() => createFilterOptions(studentsStandings.value));

const activeFilters = computed(() => activeView.value === "team"
  ? teamFilters
  : studentFilters);
const activeFilterOptions = computed(() => activeView.value === "team"
  ? teamFilterOptions.value
  : studentFilterOptions.value);

function createFilterModel(key: FilterKey) {
  return computed<string[]>({
    get: () => activeFilters.value[key],
    set: (value) => {
      activeFilters.value[key] = value;
    },
  });
}

const nameFilter = createFilterModel("name");
const schoolFilter = createFilterModel("school");
const collegeFilter = createFilterModel("college");
const classFilter = createFilterModel("class");

const nameFilterText = computed(() => activeView.value === "team"
  ? {
      placeholder: "筛选队伍",
      searchPlaceholder: "搜索队伍...",
      emptyText: "未找到队伍",
      clearLabel: "清空队伍筛选",
    }
  : {
      placeholder: "筛选姓名",
      searchPlaceholder: "搜索姓名...",
      emptyText: "未找到姓名",
      clearLabel: "清空姓名筛选",
    });

const displayedTeams = computed(() => applyFilters(teamsStandings.value, teamFilters));
const displayedStudents = computed(() => applyFilters(studentsStandings.value, studentFilters));

function buildStudentTableData(data: StudentStanding[]): AnswerTableRow[] {
  const res: AnswerTableRow[] = [];
  data.forEach((student) => {
    const _result: AnswerTableRow = {
      id: student.id,
      rank: student.rank,
      name: student.name,
      part1: student.part1.score,
      part2: student.part2.score,
      part3: student.part3.score,
      score: student.score,
    };
    student.problems_score.forEach((p) => {
      _result[`${p.label}`] = p.score;
    });
    res.push(_result);
  });
  return res;
}

function onTeamItemClick(team: TeamStanding) {
  const t_s_standings = studentsStandings.value.filter(
    stu => stu.team_id === team.id,
  );
  tableData.value = buildStudentTableData(t_s_standings);
  dialogInfo.value = team;
  isModalVisible.value = true;
}

function onStudentItemClick(standing: StudentStanding) {
  tableData.value = buildStudentTableData([standing]);
  dialogInfo.value = standing;
  isModalVisible.value = true;
}

watch(data, async () => {
  if (data.value === null || data.value === undefined) {
    return;
  }

  contestData.value = data.value.contest;
  studentsData.value = data.value.students;
  teamsData.value = data.value.teams;

  const board = buildBoard(contestData.value, studentsData.value, teamsData.value, data.value.runs);
  studentsStandings.value = board.students;
  teamsStandings.value = board.teams;
  pioneerData.value = board.pioneer;

  title.value = `${contestData.value.title} | ZZULI GPLT Board`;

  firstLoaded.value = true;
}, { immediate: true });
</script>

<template>
  <main>
    <RankHeader
      :title="headerTitle"
      :active-view="activeView"
      @select="activeView = $event"
    />
    <div class="body_wrapper">
      <div class="relative w-full px-2 py-px">
        <div class="inner">
          <template v-if="!firstLoaded">
            <div
              v-if="!isError"
              class="flex justify-center pt-10"
            >
              <div class="flex items-center gap-5">
                <LoaderCircle class="size-6 animate-spin" />
                <span class="text-2xl font-extrabold">Loading Standings ......</span>
              </div>
            </div>
            <div
              v-else
              class="flex justify-center pt-10 text-base font-extrabold"
            >
              {{ error }}
            </div>
          </template>
          <template v-else-if="activeView === 'pioneer'">
            <PioneerBoard :data="pioneerData" />
          </template>
          <template v-else>
            <div class="flex flex-wrap items-center gap-3">
              <div class="min-w-48 flex-1">
                <MultiSelect
                  v-model="nameFilter"
                  :options="activeFilterOptions.name"
                  :empty-text="nameFilterText.emptyText"
                  :clear-label="nameFilterText.clearLabel"
                  :placeholder="nameFilterText.placeholder"
                  :search-placeholder="nameFilterText.searchPlaceholder"
                />
              </div>
              <div class="min-w-48 flex-1">
                <MultiSelect
                  v-model="classFilter"
                  empty-text="未找到班级"
                  placeholder="筛选班级"
                  clear-label="清空班级筛选"
                  search-placeholder="搜索班级..."
                  :options="activeFilterOptions.class"
                />
              </div>
              <div class="min-w-48 flex-1">
                <MultiSelect
                  v-model="collegeFilter"
                  empty-text="未找到学院"
                  placeholder="筛选学院"
                  clear-label="清空学院筛选"
                  search-placeholder="搜索学院..."
                  :options="activeFilterOptions.college"
                />
              </div>
              <div class="min-w-48 flex-1">
                <MultiSelect
                  v-model="schoolFilter"
                  empty-text="未找到学校"
                  placeholder="筛选学校"
                  clear-label="清空学校筛选"
                  search-placeholder="搜索学校..."
                  :options="activeFilterOptions.school"
                />
              </div>
              <Button
                variant="ghost"
                class="board-button"
                @click="exportStandings(studentsStandings, teamsStandings, contestData.title)"
              >
                <CloudDownload
                  class="size-4"
                  :stroke-width="2"
                />
                导出榜单数据
              </Button>
            </div>

            <div class="mt-4">
              <div v-if="activeView === 'team'">
                <TeamItem
                  v-for="(team, idx) in displayedTeams.rows"
                  :id="team.id"
                  :key="team.id"
                  :idx="idx"
                  :standing-data="team"
                  :highlighted="displayedTeams.matchedIds.has(team.id)"
                  @click="onTeamItemClick(team)"
                />
              </div>
              <div v-else>
                <StudentItem
                  v-for="(student, idx) in displayedStudents.rows"
                  :id="student.id"
                  :key="student.id"
                  :idx="idx"
                  :standing-data="student"
                  :highlighted="displayedStudents.matchedIds.has(student.id)"
                  @click="onStudentItemClick(student)"
                />
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </main>

  <Dialog v-model:open="isModalVisible">
    <DialogContent
      class="answer-dialog"
      :show-close-button="false"
    >
      <DialogTitle class="sr-only">
        学生答题情况
      </DialogTitle>
      <DialogDescription class="sr-only">
        {{ contestData.title }} 学生答题详情
      </DialogDescription>
      <div class="answer_dialog_body">
        <Table class="answer-table">
          <colgroup>
            <col
              v-for="col in tableColumns"
              :key="col.colKey"
              :style="{ width: `${col.width}px` }"
            >
          </colgroup>
          <TableHeader>
            <TableRow v-if="dialogInfo">
              <TableHead
                class="answer-info-cell"
                :colspan="tableColumns.length"
              >
                <span class="answer-info-text">
                  {{ dialogInfo.name }} ——— {{ dialogInfo.school }}
                  {{ dialogInfo.college ? ` ——— ${dialogInfo.college}` : "" }}
                  {{ dialogInfo.class ? ` ——— ${dialogInfo.class}` : "" }}
                </span>
              </TableHead>
            </TableRow>
            <TableRow>
              <TableHead
                v-for="col in tableColumns"
                :key="col.colKey"
                :class="col.className"
              >
                {{ col.title }}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow
              v-for="row in tableData"
              :key="row.id"
            >
              <TableCell
                v-for="col in tableColumns"
                :key="col.colKey"
                :class="col.className"
              >
                {{ row[col.colKey] ?? "" }}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </DialogContent>
  </Dialog>
</template>

<style scoped>
.body_wrapper {
  position: relative;
  min-height: calc(100vh - 531px);
  background-image:
    url("../assets/images/gplt/body-ball1.png"), url("../assets/images/gplt/body-ball2.png"),
    url("../assets/images/gplt/body-ball3.png"), url("../assets/images/gplt/body-stardust.png"),
    url("../assets/images/gplt/body-background.jpg");
  background-position:
    -256px 600px,
    right 0 top 800px,
    right 100px top 2200px,
    center 1500px,
    top center;
  background-repeat: no-repeat;
  background-size:
    auto,
    auto,
    auto,
    1200px auto,
    100% auto;
}

.inner {
  position: relative;
  z-index: 10;
  box-sizing: border-box;
  width: 100%;
  max-width: 1200px;
  min-height: 300px;
  margin: 0 auto;
  padding: 20px 40px;
  outline: 1px solid hsla(175, 100%, 62%, 0.6);
  border-radius: 5px;
  background-color: hsla(213, 11%, 20%, 0.1);
  box-shadow: 0 0 5px hsla(175, 100%, 62%, 0.6);
  backdrop-filter: blur(15px);
}

/* Lightning CSS keeps only the last of duplicate vendor aliases, so split the Safari fallback. */
@supports not (backdrop-filter: blur(15px)) {
  .inner {
    -webkit-backdrop-filter: blur(15px);
  }
}

.board-button {
  flex: none;
  height: 2rem;
  padding: 0 1rem;
  gap: 0.375rem;
  color: var(--primary);
  border: 1px solid color-mix(in srgb, var(--primary) 70%, transparent);
  border-radius: var(--radius);
  background-color: transparent;
}

.board-button:hover {
  color: var(--primary);
  background-color: color-mix(in srgb, var(--primary) 10%, transparent);
}
</style>
