<script setup lang="ts">
import type { PioneerBoardData, PioneerEntry } from "@/libs/types";
import { Md5 } from "ts-md5";
import badgeAdvancer from "@/assets/images/pioneer/badge-advancer.png";
import badgeAdvanceTeam from "@/assets/images/pioneer/badge-advanceTeam.png";
import badgeCoder from "@/assets/images/pioneer/badge-coder.png";
import badgeSummiter from "@/assets/images/pioneer/badge-summiter.png";
import badgeSummitTeam from "@/assets/images/pioneer/badge-summitTeam.png";

const props = defineProps<{
  data: PioneerBoardData;
}>();

interface PioneerSection {
  key: string;
  title: string;
  counter: string;
  badge: string;
  entries: PioneerEntry[];
}

const sections = computed<PioneerSection[]>(() => [
  {
    key: "top-coder",
    title: "人形推题机",
    counter: "TOP Coder",
    badge: badgeCoder,
    entries: props.data.topCoder,
  },
  {
    key: "summit-person",
    title: "个人登顶先锋",
    counter: `共 ${props.data.summitPerson.length} 位选手`,
    badge: badgeSummiter,
    entries: props.data.summitPerson,
  },
  {
    key: "advanced-person",
    title: "个人进阶先锋",
    counter: `共 ${props.data.advancedPerson.length} 位选手`,
    badge: badgeAdvancer,
    entries: props.data.advancedPerson,
  },
  {
    key: "summit-team",
    title: "团队登顶先锋",
    counter: `共 ${props.data.summitTeam.length} 支队伍`,
    badge: badgeSummitTeam,
    entries: props.data.summitTeam,
  },
  {
    key: "advanced-team",
    title: "团队进阶先锋",
    counter: `共 ${props.data.advancedTeam.length} 支队伍`,
    badge: badgeAdvanceTeam,
    entries: props.data.advancedTeam,
  },
]);
</script>

<template>
  <div class="pioneer-board">
    <section
      v-for="section in sections"
      :key="section.key"
      class="pioneer-section"
    >
      <div class="section-header">
        <img
          alt=""
          aria-hidden="true"
          :src="section.badge"
          class="section-badge"
        >
        <div class="section-heading">
          <h2 class="section-title">
            {{ section.title }}
          </h2>
          <p class="section-counter">
            {{ section.counter }}
          </p>
        </div>
      </div>
      <table class="pioneer-table">
        <thead>
          <tr>
            <th class="table-head col-rank">
              #
            </th>
            <th class="table-head col-name">
              姓名 / 队伍
            </th>
            <th class="table-head col-score">
              总分
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(entry, idx) in section.entries"
            :key="entry.id"
            class="pioneer-row"
          >
            <td class="cell-rank table-cell">
              {{ idx + 1 }}
            </td>
            <td class="cell-name table-cell">
              <div class="entry-main">
                <span class="entry-primary">
                  <img
                    alt=""
                    aria-hidden="true"
                    class="entry-logo"
                    :src="`/data/logos/${Md5.hashStr(entry.school).substring(0, 8)}.webp`"
                  >
                  <span class="entry-name">{{ entry.name }}</span>
                </span>
                <span
                  v-if="entry.team_name"
                  class="entry-team"
                >
                  <span class="entry-label">战队：</span>{{ entry.team_name }}
                </span>
              </div>
              <div class="entry-meta">
                {{ entry.school }}{{ entry.college ? ` ——— ${entry.college}` : "" }}{{ entry.class ? ` ——— ${entry.class}` : "" }}
              </div>
            </td>
            <td class="cell-score table-cell">
              {{ entry.score }}
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<style scoped>
.pioneer-board {
  color: var(--foreground);
}

.pioneer-section + .pioneer-section {
  margin-top: 4px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 25px 0 24px;
}

.section-badge {
  flex: none;
  width: auto;
  height: 45px;
  margin-top: 5px;
}

.section-heading {
  min-width: 0;
}

.section-title {
  margin: 0 0 5px;
  color: var(--foreground);
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
}

.section-counter {
  margin: 0;
  color: var(--muted-foreground);
  font-size: 18px;
}

.pioneer-table {
  width: 100%;
  margin-bottom: 20px;
  border-collapse: collapse;
  table-layout: fixed;
}

.table-head {
  padding: 8px 5px;
  color: var(--muted-foreground);
  font-size: 16px;
  font-weight: 500;
  text-align: left;
  border-bottom: 1px solid #3483d9;
}

.table-cell {
  padding: 12px 5px;
  font-size: 20px;
  line-height: 2;
  vertical-align: middle;
  border-bottom: 1px solid #3483d9;
}

.pioneer-row:hover {
  background-color: rgba(255, 255, 255, 0.06);
}

.col-rank {
  width: 5%;
}

.col-name {
  width: 85%;
}

.col-score {
  width: 10%;
  text-align: center;
}

.cell-rank {
  text-align: center;
}

.cell-score {
  color: gold;
  font-size: 30px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-align: center;
}

.entry-main {
  display: flex;
  flex-wrap: wrap;
  gap: 0 16px;
  align-items: center;
}

.entry-primary {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  min-width: 30%;
}

.entry-logo {
  flex: none;
  width: 30px;
  height: 30px;
  object-fit: cover;
  border-radius: 50%;
}

.entry-name {
  display: inline-block;
}

.entry-label {
  color: hsl(175, 100%, 62%);
}

.entry-meta {
  margin-top: 2px;
  color: var(--muted-foreground);
  font-size: 16px;
  line-height: 1.6;
}
</style>
