<script setup lang="ts">
import { CircleHelp, GitPullRequest } from "@lucide/vue";
import { GITHUB_ISSUES, GITHUB_PULLREQUESTS, GITHUB_REPO } from "@/composables/constant";
import GitHubLogo from "./icon/GitHubLogo.vue";
</script>

<template>
  <header class="navbar">
    <a
      class="navbar_link"
      :href="GITHUB_REPO"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub Repository"
    >
      <GitHubLogo class="size-[27px]" />
    </a>
    <a
      class="navbar_link"
      :href="GITHUB_ISSUES"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub Issues"
    >
      <CircleHelp class="size-[27px]" :stroke-width="2" />
    </a>
    <a
      class="navbar_link"
      :href="GITHUB_PULLREQUESTS"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub Pull Requests"
    >
      <GitPullRequest class="size-[27px]" :stroke-width="2" />
    </a>
  </header>
</template>

<style scoped>
.navbar {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  gap: 0.5rem;
  padding-top: 0.5rem;
  padding-bottom: 1.25rem;
  padding-right: 1rem;
  width: 100%;
}

.navbar_link {
  display: inline-flex;
  align-items: center;
  color: rgba(255, 255, 255, 0.9);
  transition: color 0.2s;
}

.navbar_link:hover {
  color: var(--primary);
}
</style>
