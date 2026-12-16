<script setup lang="ts">
import type { RankView } from "@/types";

defineProps<{
  title: string;
  activeView: RankView;
}>();

defineEmits<{
  select: [view: RankView];
}>();

const links: { view: RankView; label: string }[] = [
  { view: "team", label: "团队排名" },
  { view: "student", label: "个人排名" },
  { view: "pioneer", label: "先锋榜" },
];
</script>

<template>
  <div class="overflow-hidden">
    <div class="header-background relative h-[531px]">
      <img
        alt=""
        aria-hidden="true"
        class="absolute right-[26%] bottom-0"
        src="../assets/images/gplt/common-rocket.png"
      >
      <img
        alt=""
        aria-hidden="true"
        src="../assets/images/gplt/team-top.png"
        class="absolute top-0 left-0 max-h-125 w-full"
      >
      <img
        alt=""
        class="absolute bottom-0 left-1/2 -ml-125"
        src="../assets/images/gplt/rank-ladder.png"
      >
      <div class="absolute bottom-[105px] left-1/2 -ml-100 w-200">
        <div class="relative mx-auto flex h-[26px] w-180 items-center">
          <h1 class="header-title">
            {{ title }}
            <span
              v-if="title"
              class="cast"
              aria-hidden="true"
            >{{ title }}</span>
          </h1>
        </div>
      </div>
      <div
        role="group"
        aria-label="榜单切换"
        class="absolute bottom-[30px] left-1/2 -ml-100 flex w-200"
      >
        <button
          v-for="link in links"
          :key="link.view"
          type="button"
          class="view-link"
          :aria-pressed="activeView === link.view"
          @click="$emit('select', link.view)"
        >
          {{ link.label }}
          <span
            class="cast"
            aria-hidden="true"
          >{{ link.label }}</span>
        </button>
      </div>
      <div class="pt-[90px] text-center">
        <img
          alt="GPLT"
          class="mx-auto w-100 animate-breath"
          src="../assets/images/gplt/logo.png"
        >
      </div>
    </div>
  </div>
</template>

<style scoped>
.header-background {
  background-image: url("../assets/images/gplt/common-background.jpg");
  background-repeat: no-repeat;
  background-size: 100% 531px;
}

.header-title {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #ffffff;
  font-size: 22px;
  font-weight: 600;
  line-height: 26px;
  text-align: center;
  text-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
  white-space: nowrap;
}

.cast {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  margin-top: 5px;
  color: #000000;
  opacity: 0.35;
  filter: blur(5px);
  text-shadow: none;
  transform: scaleY(-0.3);
  user-select: none;
  pointer-events: none;
}

.view-link {
  position: relative;
  flex: 1;
  padding: 0;
  color: #ffffff;
  font-size: 25px;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  background: transparent;
  border: 0;
  appearance: none;
}

.view-link:focus-visible {
  border-radius: 2px;
  outline: 2px solid var(--primary);
  outline-offset: 4px;
}

.view-link[aria-pressed="true"] {
  color: var(--primary);
  text-shadow: 0 0 10px var(--primary);
}
</style>
