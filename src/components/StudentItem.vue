<script setup lang="ts">
import type { StudentStanding } from "@/libs/types";
import { Md5 } from "ts-md5";
import progressDark from "@/assets/images/progress/progress-dark.png";
import progressL1 from "@/assets/images/progress/progress-l1.png";
import progressL2 from "@/assets/images/progress/progress-l2.png";
import progressL3 from "@/assets/images/progress/progress-l3.png";
import progressPipe1 from "@/assets/images/progress/progress-pipe1.png";
import progressPipe2 from "@/assets/images/progress/progress-pipe2.png";
import progressPipe3 from "@/assets/images/progress/progress-pipe3.png";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  STU_PART1_MAX_SCORE,
  STU_PART2_MAX_SCORE,
  STU_PART3_MAX_SCORE,
} from "@/composables/constant";

const props = defineProps<{
  id: string;
  idx: number;
  standingData: StudentStanding;
}>();

const el = ref(null);
const isVisible = useElementVisibility(el);

const level = computed(() => {
  if (props.standingData.part3.score > 0) {
    return "SUMMIT";
  }
  if (props.standingData.part2.score > 0) {
    return "ADVANCED";
  }
  return "BASIC";
});

function circleLeft(ratio: number, offset: number) {
  return `${Math.max(0, (Math.min(100, Math.max(0, ratio)) / 100) * 240 - offset)}px`;
}

function isRenderByVisible() {
  return isVisible.value || props.idx < 32;
}
</script>

<template>
  <div ref="el" class="standing_item_container">
    <div v-if="isRenderByVisible()">
      <div class="standing_item_title">
        <span>
          {{ props.standingData.name }} ——— {{ props.standingData.school }}
          {{ props.standingData.college ? ` ——— ${props.standingData.college}` : "" }}
          {{ props.standingData.class ? ` ——— ${props.standingData.class}` : "" }}
        </span>
      </div>
      <div class="standing_item_row_container">
        <div class="standing_item_row_rank">
          <span>{{ props.standingData.rank }}</span>
        </div>
        <div class="pipes">
          <div class="head">
            <img :src="`/data/logos/${Md5.hashStr(props.standingData.school).substring(0, 8)}.webp`" alt="logo">
          </div>
          <Tooltip>
            <TooltipTrigger as-child>
              <div class="pipe">
                <img
                  :src="progressPipe1"
                  class="progress"
                  :style="{ width: `${Math.min(100, props.standingData.part1.ratio)}%` }"
                  alt="progress"
                >
                <img
                  v-if="level === 'BASIC'"
                  :src="progressL1"
                  class="circle"
                  :style="{ left: circleLeft(props.standingData.part1.ratio, 24) }"
                  alt="node"
                >
              </div>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              {{ props.standingData.part1.score }} / {{ STU_PART1_MAX_SCORE }}
            </TooltipContent>
          </Tooltip>
          <div :class="props.standingData.part1.score >= STU_PART1_MAX_SCORE ? 'node1' : 'node'" />
          <Tooltip>
            <TooltipTrigger as-child>
              <div class="pipe">
                <img
                  :src="level === 'BASIC' ? progressDark : progressPipe2"
                  class="progress"
                  :style="{ width: `${Math.min(100, props.standingData.part2.ratio)}%` }"
                  alt="progress"
                >
                <img
                  v-if="level === 'ADVANCED'"
                  :src="progressL2"
                  class="circle"
                  :style="{ left: circleLeft(props.standingData.part2.ratio, 24) }"
                  alt="node"
                >
              </div>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              {{ props.standingData.part2.score }} / {{ STU_PART2_MAX_SCORE }}
            </TooltipContent>
          </Tooltip>
          <div :class="props.standingData.part2.score >= STU_PART2_MAX_SCORE ? 'node2' : 'node'" />
          <Tooltip>
            <TooltipTrigger as-child>
              <div class="pipe">
                <img
                  :src="level === 'SUMMIT' ? progressPipe3 : progressDark"
                  class="progress"
                  :style="{ width: `${Math.min(100, props.standingData.part3.ratio)}%` }"
                  alt="progress"
                >
                <img
                  v-if="level === 'SUMMIT'"
                  :src="progressL3"
                  :class="props.standingData.part3.score >= STU_PART3_MAX_SCORE ? 'circleFull' : 'circle'"
                  :style="{ left: circleLeft(props.standingData.part3.ratio, props.standingData.part3.score >= STU_PART3_MAX_SCORE ? 6 : 24) }"
                  alt="node"
                >
              </div>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              {{ props.standingData.part3.score }} / {{ STU_PART3_MAX_SCORE }}
            </TooltipContent>
          </Tooltip>
          <div class="tail" />
        </div>
        <div class="standing_item_row_rank">
          <span>{{ props.standingData.score }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.standing_item_container {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  padding: 12px 5px;
  transition: background 0.3s;
}

.standing_item_container:nth-child(odd) {
  background-color: hsla(0, 0%, 0%, 0.2);
}

.standing_item_container:hover {
  background-color: rgba(0, 0, 0, 0.1);
  cursor: pointer;
}

.standing_item_title {
  padding-left: calc(10% + 50px);
}

.standing_item_row_container {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  width: 100%;
}

.standing_item_row_rank {
  display: inline-flex;
  flex: 0 0 10%;
  justify-content: center;
  align-items: center;
  width: 10%;
}

.standing_item_row_rank span {
  color: #facc15;
  /* yellow-400 */
  font-weight: 800;
  font-style: italic;
  font-size: 1.875rem;
  /* 30px */
}

.pipes {
  display: inline-block;
  flex: 0 0 80%;
  width: 80%;
  font-size: 0;
  white-space: nowrap;
}

.pipes > div {
  position: relative;
  display: inline-block;
  vertical-align: middle;
}

.head {
  width: 45px;
  height: 50px;
  background-image: url("../assets/images/progress/progress-head.png");
}

.head img {
  display: inline-block;
  width: 40px;
  height: 40px;
  max-width: none;
  margin: 6px 5px;
  overflow: hidden;
  border-radius: 50%;
}

.pipe {
  width: 240px;
  height: 28px;
  background-image: url("../assets/images/progress/progress-pipe.png");
}

.pipe img {
  display: inline;
}

.progress {
  position: relative;
  z-index: 1;
  top: 4px;
  display: inline-block;
  height: 20px;
  max-width: none;
  vertical-align: middle;
}

.circle {
  position: absolute;
  z-index: 10;
  display: inline-block;
  max-width: none;
  margin: -13px 0 0;
  vertical-align: middle;
}

.circleFull {
  position: absolute;
  z-index: 10;
  display: inline-block;
  max-width: none;
  margin: -12px 0 0;
  vertical-align: middle;
}

.node {
  position: relative;
  z-index: 2;
  width: 25px;
  height: 40px;
  background-image: url("../assets/images/progress/progress-node1.png");
}

.node1 {
  position: relative;
  z-index: 2;
  width: 25px;
  height: 40px;
  background-image: url("../assets/images/progress/progress-node2.png");
}

.node2 {
  position: relative;
  z-index: 2;
  width: 25px;
  height: 40px;
  background-image: url("../assets/images/progress/progress-node3.png");
}

.tail {
  width: 45px;
  height: 50px;
  background-image: url("../assets/images/progress/progress-tail.png");
}
</style>
