<script setup lang="ts">
import type { PioneerBadge, PioneerBadgeType } from "@/libs/types";
import badgeAdvancer from "@/assets/images/pioneer/badge-advancer.png";
import badgeAdvanceTeam from "@/assets/images/pioneer/badge-advanceTeam.png";
import badgeSummiter from "@/assets/images/pioneer/badge-summiter.png";
import badgeSummitTeam from "@/assets/images/pioneer/badge-summitTeam.png";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

defineProps<{
  badges: PioneerBadge[];
}>();

const badgeMeta: Record<PioneerBadgeType, { image: string; label: (rank: number) => string }> = {
  "team-advanced": {
    image: badgeAdvanceTeam,
    label: rank => `第 ${rank} 个进阶队伍`,
  },
  "team-summit": {
    image: badgeSummitTeam,
    label: rank => `第 ${rank} 个登顶队伍`,
  },
  "person-advanced": {
    image: badgeAdvancer,
    label: rank => `第 ${rank} 个进阶先锋`,
  },
  "person-summit": {
    image: badgeSummiter,
    label: rank => `第 ${rank} 个登顶先锋`,
  },
};
</script>

<template>
  <div
    v-if="badges.length > 0"
    class="progress-badges"
  >
    <Tooltip
      v-for="badge in badges"
      :key="`${badge.type}-${badge.rank}`"
    >
      <TooltipTrigger as-child>
        <img
          class="progress-badge"
          :src="badgeMeta[badge.type].image"
          :alt="badgeMeta[badge.type].label(badge.rank)"
        >
      </TooltipTrigger>
      <TooltipContent side="bottom">
        {{ badgeMeta[badge.type].label(badge.rank) }}
      </TooltipContent>
    </Tooltip>
  </div>
</template>

<style scoped>
.progress-badges {
  position: absolute;
  top: calc(100% + 5px);
  left: 0;
  z-index: 11;
  display: flex;
  gap: 4px;
  justify-content: center;
  width: 240px;
  pointer-events: none;
}

.progress-badge {
  display: block;
  flex: none;
  width: 30px;
  height: 30px;
  max-width: none;
  pointer-events: auto;
}
</style>
