<script setup lang="ts">
import type {
  IContest,
  IRanking,
  IStudent,
  ITeam,
  StudentStanding,
  TeamStanding,
} from "@/libs/types";
import type { RankView } from "@/types";
import { Check, ChevronDown, CloudDownload, X } from "@lucide/vue";
import Loading from "@/components/Loading.vue";
import RankHeader from "@/components/RankHeader.vue";
import StudentItem from "@/components/StudentItem.vue";
import TeamItem from "@/components/TeamItem.vue";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxAnchor,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxTrigger,
  ComboboxViewport,
} from "@/components/ui/combobox";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useQueryData } from "@/composables/useQueryData";
import { buildStudentBoard, buildTeamBoard } from "@/libs/core/board";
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

const contestData = ref({} as IContest);
const studentsData = ref<IStudent[]>([]);
const teamsData = ref<ITeam[]>([]);
const rankingData = ref<IRanking[]>([]);

const studentsStandings = ref<StudentStanding[]>([]);
const teamsStandings = ref<TeamStanding[]>([]);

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

const optionalSchools = ref<{ label: string; value: string }[]>([]);
const selectedSchools = ref<string[]>([]);
const selectedStudentsStandings = ref<StudentStanding[]>([]);
const selectedTeamsStandings = ref<TeamStanding[]>([]);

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

function onSelectedSchoolsChange() {
  selectedStudentsStandings.value = studentsStandings.value.filter(student => selectedSchools.value.length === 0 || selectedSchools.value.includes(student.school));
  selectedTeamsStandings.value = teamsStandings.value.filter(team => selectedSchools.value.length === 0 || selectedSchools.value.includes(team.school));
}

function clearSelectedSchools() {
  selectedSchools.value = [];
}

watch(selectedSchools, onSelectedSchoolsChange, { deep: true });

watch(data, async () => {
  if (data.value === null || data.value === undefined) {
    return;
  }

  contestData.value = data.value.contest;
  studentsData.value = data.value.students;
  teamsData.value = data.value.teams;
  rankingData.value = data.value.ranking;

  studentsStandings.value = buildStudentBoard(contestData.value, studentsData.value, rankingData.value);
  teamsStandings.value = buildTeamBoard(contestData.value, studentsData.value, teamsData.value, rankingData.value);

  title.value = `${contestData.value.title} | ZZULI GPLT Board`;

  if (!firstLoaded.value) {
    const _schools = teamsData.value.map(team => team.school);
    optionalSchools.value = Array.from(new Set(_schools)).map(school => ({
      label: school,
      value: school,
    }));
  }

  selectedStudentsStandings.value = studentsStandings.value.filter(student => selectedSchools.value.length === 0 || selectedSchools.value.includes(student.school));
  selectedTeamsStandings.value = teamsStandings.value.filter(team => selectedSchools.value.length === 0 || selectedSchools.value.includes(team.school));

  firstLoaded.value = true;
}, { immediate: true });
</script>

<template>
  <main class="rank_page">
    <RankHeader
      :title="headerTitle"
      :active-view="activeView"
      @select="activeView = $event"
    />
    <div class="body_wrapper">
      <div class="body_pad">
        <div v-if="activeView !== 'pioneer'" class="inner">
          <template v-if="!firstLoaded">
            <Loading v-if="!isError" />
            <div v-else class="error_message">
              {{ error }}
            </div>
          </template>
          <template v-else>
            <div class="toolbar">
              <div class="school_select">
                <Combobox v-model="selectedSchools" multiple>
                  <ComboboxAnchor class="relative w-full">
                    <ComboboxTrigger as-child>
                      <Button variant="outline" class="school-select-trigger">
                        <span
                          class="truncate"
                          :class="{ 'school-select-value--with-clear': selectedSchools.length > 0 }"
                        >
                          {{ selectedSchools.length > 0 ? selectedSchools.join("、") : "筛选学校" }}
                        </span>
                        <ChevronDown class="size-4 shrink-0 opacity-60" />
                      </Button>
                    </ComboboxTrigger>
                    <Button
                      v-if="selectedSchools.length > 0"
                      variant="ghost"
                      size="icon-xs"
                      class="school-select-clear"
                      aria-label="清空学校筛选"
                      @click.stop="clearSelectedSchools"
                    >
                      <X class="size-3.5" />
                    </Button>
                  </ComboboxAnchor>
                  <ComboboxList align="start">
                    <ComboboxInput placeholder="搜索学校..." />
                    <ComboboxEmpty>未找到学校</ComboboxEmpty>
                    <ComboboxViewport>
                      <ComboboxGroup>
                        <ComboboxItem
                          v-for="school in optionalSchools"
                          :key="school.value"
                          :value="school.value"
                        >
                          <span class="truncate">{{ school.label }}</span>
                          <ComboboxItemIndicator>
                            <Check class="size-4" />
                          </ComboboxItemIndicator>
                        </ComboboxItem>
                      </ComboboxGroup>
                    </ComboboxViewport>
                  </ComboboxList>
                </Combobox>
              </div>
              <Button
                variant="ghost"
                class="board-button"
                @click="exportStandings(studentsStandings, teamsStandings, contestData.title)"
              >
                <CloudDownload class="size-4" :stroke-width="2" />
                导出榜单数据
              </Button>
            </div>

            <div class="standing_list">
              <div v-if="activeView === 'team'">
                <TeamItem
                  v-for="(team, idx) in selectedTeamsStandings"
                  :id="team.id"
                  :key="team.id"
                  :idx="idx"
                  :standing-data="team"
                  @click="onTeamItemClick(team)"
                />
              </div>
              <div v-else>
                <StudentItem
                  v-for="(student, idx) in selectedStudentsStandings"
                  :id="student.id"
                  :key="student.id"
                  :idx="idx"
                  :standing-data="student"
                  @click="onStudentItemClick(student)"
                />
              </div>
            </div>
          </template>
        </div>
        <div v-else class="inner" />
      </div>
    </div>
  </main>

  <Dialog v-model:open="isModalVisible">
    <DialogContent
      :show-close-button="false"
      class="answer-dialog"
    >
      <DialogTitle class="sr-only">
        学生答题情况
      </DialogTitle>
      <DialogDescription class="sr-only">
        {{ contestData.title }} 学生答题详情
      </DialogDescription>
      <div class="answer_dialog_body">
        <Table class="answer-table w-full min-w-[1345px] max-w-[1460px] table-fixed">
          <colgroup>
            <col v-for="col in tableColumns" :key="col.colKey" :style="{ width: `${col.width}px` }">
          </colgroup>
          <TableHeader class="[&_tr]:border-b-0">
            <TableRow v-if="dialogInfo" class="border-0 hover:bg-transparent">
              <TableHead
                :colspan="tableColumns.length"
                class="answer-info-cell"
              >
                <span class="answer-info-text">
                  {{ dialogInfo.name }} ——— {{ dialogInfo.school }}
                  {{ dialogInfo.college ? ` ——— ${dialogInfo.college}` : "" }}
                  {{ dialogInfo.class ? ` ——— ${dialogInfo.class}` : "" }}
                </span>
              </TableHead>
            </TableRow>
            <TableRow class="border-0 hover:bg-transparent">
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
              class="border-0 hover:bg-transparent"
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

.body_pad {
  position: relative;
  width: 100%;
  padding: 1px 8px;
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
  -webkit-backdrop-filter: blur(15px);
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.school_select {
  flex: 1;
  min-width: 0;
}

.toolbar .board-button {
  flex: none;
}

.standing_list {
  margin-top: 1rem;
}

.error_message {
  display: flex;
  justify-content: center;
  padding-top: 2.5rem;
  font-weight: 800;
  font-size: 1rem;
}

.board-button {
  height: 2rem;
  padding: 0 1rem;
  gap: 0.375rem;
  color: var(--primary);
  border: 1px solid color-mix(in srgb, var(--primary) 70%, transparent);
  border-radius: 0.375rem;
  background-color: transparent;
}

.board-button:hover {
  color: var(--primary);
  background-color: color-mix(in srgb, var(--primary) 10%, transparent);
}

.school-select-trigger {
  width: 100%;
  height: 2rem;
  justify-content: space-between;
  padding: 0 0.75rem;
  color: rgba(255, 255, 255, 0.9);
  border: 1px solid #4b4b4b;
  border-radius: 0.375rem;
  background-color: rgba(36, 36, 36, 0.8);
}

.school-select-value--with-clear {
  margin-right: 2.25rem;
}

.school-select-trigger:hover,
.school-select-trigger[aria-expanded="true"] {
  color: rgba(255, 255, 255, 0.9);
  border-color: var(--primary);
  background-color: rgba(36, 36, 36, 0.9);
}

.school-select-clear {
  position: absolute;
  top: 50%;
  right: 2.25rem;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.55);
}

.school-select-clear:hover {
  color: #ffffff;
  background-color: transparent;
}
</style>
