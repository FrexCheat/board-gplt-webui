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
  <div class="header_wrapper">
    <div class="short_body">
      <img class="rocket" src="../assets/images/gplt/common-rocket.png" alt="" aria-hidden="true">
      <img class="top" src="../assets/images/gplt/team-top.png" alt="" aria-hidden="true">
      <img class="ladder" src="../assets/images/gplt/rank-ladder.png" alt="">
      <div class="switch_row">
        <div class="switcher">
          <h1 class="current">
            {{ title }}
            <span v-if="title" class="cast" aria-hidden="true">{{ title }}</span>
          </h1>
        </div>
      </div>
      <div class="links" role="group" aria-label="榜单切换">
        <button
          v-for="link in links"
          :key="link.view"
          type="button"
          :class="{ active: activeView === link.view }"
          :aria-pressed="activeView === link.view"
          @click="$emit('select', link.view)"
        >
          {{ link.label }}
          <span class="cast" aria-hidden="true">{{ link.label }}</span>
        </button>
      </div>
      <div class="logo">
        <div class="logo_inner">
          <img src="../assets/images/gplt/logo.png" alt="GPLT">
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes breath {
  0% {
    filter: drop-shadow(0 0 1px hsl(213, 80%, 50%));
  }

  100% {
    filter: drop-shadow(0 0 20px hsl(213, 80%, 50%));
  }
}

.header_wrapper {
  overflow: hidden;
}

.short_body {
  position: relative;
  height: 531px;
  background: url("../assets/images/gplt/common-background.jpg") no-repeat;
  background-size: 100% 531px;
}

.short_body .rocket {
  position: absolute;
  top: auto;
  right: 26%;
  bottom: 0;
}

.top {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  max-height: 500px;
}

.ladder {
  position: absolute;
  bottom: 0;
  left: 50%;
  margin-left: -500px;
}

.switch_row {
  position: absolute;
  bottom: 105px;
  left: 50%;
  width: 800px;
  margin-left: -400px;
}

.switcher {
  position: relative;
  display: flex;
  align-items: center;
  width: 720px;
  height: 26px;
  margin: 0 auto;
}

.current {
  position: absolute;
  top: 50%;
  left: 50%;
  margin: 0;
  color: white;
  font-size: 22px;
  font-weight: 600;
  line-height: 26px;
  text-align: center;
  text-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
  white-space: nowrap;
  transform: translate(-50%, -50%);
}

.current .cast,
.links button .cast {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  margin-top: 5px;
  color: #000;
  opacity: 0.35;
  text-shadow: none;
  pointer-events: none;
  user-select: none;
  transform: scaleY(-0.3);
  filter: blur(5px);
}

.links {
  position: absolute;
  bottom: 30px;
  left: 50%;
  display: flex;
  width: 800px;
  margin-left: -400px;
}

.links button {
  position: relative;
  flex: 1;
  padding: 0;
  color: white;
  font-family: inherit;
  font-size: 25px;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  background: transparent;
  border: 0;
  appearance: none;
}

.links button.active {
  color: hsl(175, 100%, 62%);
  text-shadow: 0 0 10px hsl(175, 100%, 62%);
}

.links button:focus-visible {
  border-radius: 2px;
  outline: 2px solid hsl(175, 100%, 62%);
  outline-offset: 4px;
}

.logo_inner {
  padding-top: 90px;
  text-align: center;
}

.logo img {
  width: 400px;
  margin: 0 auto;
  animation: breath ease-in-out 2s infinite alternate;
}
</style>
