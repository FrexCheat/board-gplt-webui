<script setup lang="ts">
import type { PioneerBadge, StudentStanding } from "@/libs/types";
import { Md5 } from "ts-md5";
import progressDark from "@/assets/images/progress/progress-dark.png";
import progressL1 from "@/assets/images/progress/progress-l1.png";
import progressL2 from "@/assets/images/progress/progress-l2.png";
import progressL3 from "@/assets/images/progress/progress-l3.png";
import progressPipe1 from "@/assets/images/progress/progress-pipe1.png";
import progressPipe2 from "@/assets/images/progress/progress-pipe2.png";
import progressPipe3 from "@/assets/images/progress/progress-pipe3.png";
import PioneerBadges from "@/components/PioneerBadges.vue";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  STU_PART1_MAX_SCORE,
  STU_PART2_MAX_SCORE,
  STU_PART3_MAX_SCORE,
} from "@/composables/constant";

const props = withDefaults(defineProps<{
  id: string;
  idx: number;
  standingData: StudentStanding;
  highlighted?: boolean;
}>(), {
  highlighted: false,
});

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

const pioneerBadges = computed(() => {
  const { advancedPerson, summitPerson } = props.standingData.pioneers;
  const part2: PioneerBadge[] = advancedPerson
    ? [
        { type: "person-advanced", rank: advancedPerson },
      ]
    : [];
  const part3: PioneerBadge[] = summitPerson
    ? [
        { type: "person-summit", rank: summitPerson },
      ]
    : [];
  return { part2, part3 };
});

function circleLeft(ratio: number, offset: number) {
  return `${Math.max(0, (Math.min(100, Math.max(0, ratio)) / 100) * 240 - offset)}px`;
}

function isRenderByVisible() {
  return isVisible.value || props.idx < 32;
}
</script>

<template>
  <div
    ref="el"
    class="standing-item"
    :class="{ 'standing-item--highlighted': props.highlighted }"
  >
    <div v-if="isRenderByVisible()">
      <div class="standing-item-title">
        <span>
          {{ props.standingData.name }} ——— {{ props.standingData.school }}
          {{ props.standingData.college ? ` ——— ${props.standingData.college}` : "" }}
          {{ props.standingData.class ? ` ——— ${props.standingData.class}` : "" }}
        </span>
      </div>
      <div class="flex w-full items-center">
        <div class="inline-flex w-[10%] flex-[0_0_10%] items-center justify-center">
          <span class="text-3xl font-extrabold text-yellow-400 italic">{{ props.standingData.rank }}</span>
        </div>
        <div class="standing-item-pipes">
          <div class="progress-head">
            <img
              :src="`/data/logos/${Md5.hashStr(props.standingData.school).substring(0, 8)}.webp`"
            >
          </div>
          <div class="progress-pipe-wrap">
            <Tooltip>
              <TooltipTrigger as-child>
                <div class="progress-pipe">
                  <img
                    class="progress-bar"
                    :src="progressPipe1"
                    :style="{ width: `${Math.min(100, props.standingData.part1.ratio)}%` }"
                  >
                  <img
                    v-if="level === 'BASIC'"
                    :src="progressL1"
                    class="progress-circle"
                    :style="{ left: circleLeft(props.standingData.part1.ratio, 24) }"
                  >
                </div>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                {{ props.standingData.part1.score }} / {{ STU_PART1_MAX_SCORE }}
              </TooltipContent>
            </Tooltip>
          </div>
          <div
            class="progress-node"
            :class="props.standingData.part1.score >= STU_PART1_MAX_SCORE ? 'progress-node--2' : 'progress-node--1'"
          />
          <div class="progress-pipe-wrap">
            <Tooltip>
              <TooltipTrigger as-child>
                <div class="progress-pipe">
                  <img
                    class="progress-bar"
                    :src="level === 'BASIC' ? progressDark : progressPipe2"
                    :style="{ width: `${Math.min(100, props.standingData.part2.ratio)}%` }"
                  >
                  <img
                    v-if="level === 'ADVANCED'"
                    :src="progressL2"
                    class="progress-circle"
                    :style="{ left: circleLeft(props.standingData.part2.ratio, 24) }"
                  >
                </div>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                {{ props.standingData.part2.score }} / {{ STU_PART2_MAX_SCORE }}
              </TooltipContent>
            </Tooltip>
            <PioneerBadges :badges="pioneerBadges.part2" />
          </div>
          <div
            class="progress-node"
            :class="props.standingData.part2.score >= STU_PART2_MAX_SCORE ? 'progress-node--3' : 'progress-node--1'"
          />
          <div class="progress-pipe-wrap">
            <Tooltip>
              <TooltipTrigger as-child>
                <div class="progress-pipe">
                  <img
                    class="progress-bar"
                    :src="level === 'SUMMIT' ? progressPipe3 : progressDark"
                    :style="{ width: `${Math.min(100, props.standingData.part3.ratio)}%` }"
                  >
                  <img
                    v-if="level === 'SUMMIT'"
                    :src="progressL3"
                    class="progress-circle"
                    :class="{ 'progress-circle--full': props.standingData.part3.score >= STU_PART3_MAX_SCORE }"
                    :style="{ left: circleLeft(props.standingData.part3.ratio, props.standingData.part3.score >= STU_PART3_MAX_SCORE ? 6 : 24) }"
                  >
                </div>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                {{ props.standingData.part3.score }} / {{ STU_PART3_MAX_SCORE }}
              </TooltipContent>
            </Tooltip>
            <PioneerBadges :badges="pioneerBadges.part3" />
          </div>
          <div class="progress-tail" />
        </div>
        <div class="inline-flex w-[10%] flex-[0_0_10%] items-center justify-center">
          <span class="text-3xl font-extrabold text-yellow-400 italic">{{ props.standingData.score }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.standing-item {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
  min-height: 120px;
  padding: 12px 5px;
  transition: background 0.3s;
}

.standing-item:nth-child(odd) {
  background-color: rgba(0, 0, 0, 0.2);
}

.standing-item:hover {
  cursor: pointer;
  background-color: rgba(0, 0, 0, 0.1);
}

.standing-item.standing-item--highlighted,
.standing-item.standing-item--highlighted:nth-child(odd) {
  background-color: color-mix(in srgb, var(--primary) 20%, transparent);
}

.standing-item.standing-item--highlighted:hover {
  background-color: color-mix(in srgb, var(--primary) 28%, transparent);
}

.standing-item-title {
  padding-left: calc(10% + 50px);
}

.standing-item-pipes {
  display: inline-block;
  flex: 0 0 80%;
  width: 80%;
  font-size: 0;
  white-space: nowrap;
}

.standing-item-pipes > div {
  position: relative;
  display: inline-block;
  vertical-align: middle;
}

.progress-head {
  width: 45px;
  height: 50px;
  background-image: url("../assets/images/progress/progress-head.png");
}

.progress-head img {
  display: inline-block;
  width: 40px;
  height: 40px;
  max-width: none;
  margin: 6px 5px;
  overflow: hidden;
  border-radius: 50%;
}

.progress-pipe {
  position: relative;
  width: 240px;
  height: 28px;
  background-image: url("../assets/images/progress/progress-pipe.png");
}

.progress-bar {
  position: relative;
  top: 4px;
  z-index: 1;
  display: inline;
  height: 20px;
  max-width: none;
  vertical-align: middle;
}

.progress-circle {
  position: absolute;
  z-index: 10;
  display: inline-block;
  max-width: none;
  margin: -13px 0 0;
  vertical-align: middle;
}

.progress-circle--full {
  margin-top: -12px;
}

.progress-node {
  z-index: 2;
  width: 25px;
  height: 40px;
}

.progress-node--1 {
  background-image: url("../assets/images/progress/progress-node1.png");
}

.progress-node--2 {
  background-image: url("../assets/images/progress/progress-node2.png");
}

.progress-node--3 {
  background-image: url("../assets/images/progress/progress-node3.png");
}

.progress-tail {
  width: 45px;
  height: 50px;
  background-image: url("../assets/images/progress/progress-tail.png");
}
</style>
