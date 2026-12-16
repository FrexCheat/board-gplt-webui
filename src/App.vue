<script setup lang="ts">
import { ArrowUpRight, CircleHelp, GitPullRequest } from "@lucide/vue";
import FooterLogo from "@/components/icon/FooterLogo.vue";
import GitHubLogo from "@/components/icon/GitHubLogo.vue";
import Standing from "@/components/Standing.vue";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GITHUB_ISSUES, GITHUB_PULLREQUESTS, GITHUB_REPO } from "@/composables/constant";
</script>

<template>
  <TooltipProvider
    :delay-duration="300"
    :skip-delay-duration="0"
  >
    <div class="relative min-w-300">
      <nav
        aria-label="项目链接"
        class="absolute top-0 right-0 z-30 flex flex-row gap-5 pt-2 pr-4"
      >
        <a
          target="_blank"
          class="nav-link"
          :href="GITHUB_REPO"
          rel="noopener noreferrer"
          aria-label="GitHub Repository"
        >
          <GitHubLogo class="size-[27px]" />
        </a>
        <a
          target="_blank"
          class="nav-link"
          :href="GITHUB_ISSUES"
          rel="noopener noreferrer"
          aria-label="GitHub Issues"
        >
          <CircleHelp
            :stroke-width="2"
            class="size-[27px]"
          />
        </a>
        <a
          target="_blank"
          class="nav-link"
          rel="noopener noreferrer"
          :href="GITHUB_PULLREQUESTS"
          aria-label="GitHub Pull Requests"
        >
          <GitPullRequest
            :stroke-width="2"
            class="size-[27px]"
          />
        </a>
      </nav>

      <Standing />

      <footer class="mt-14 mb-20 flex flex-col items-center justify-center gap-6">
        <div class="flex flex-row items-center justify-center gap-4">
          <FooterLogo
            id="footer-logo"
            class="text-2xl"
          />
          <span class="text-2xl font-extrabold">ZZULI GPLT Contest Board</span>
        </div>
        <div class="flex justify-center">
          <span class="font-medium">Online Board Service of GPLT</span>
        </div>
        <div class="flex justify-center gap-10">
          <a
            href="/"
            class="footer-link"
          >
            Home
            <ArrowUpRight
              class="size-4"
              :stroke-width="2"
            />
          </a>
          <a
            target="_blank"
            class="footer-link"
            :href="GITHUB_REPO"
            rel="noopener noreferrer"
          >
            Repo
            <GitHubLogo class="size-4" />
          </a>
        </div>
        <div class="flex justify-center">
          <span class="font-medium">© 2023-2026 ZZULI GPLT Contest Board</span>
        </div>
      </footer>
    </div>
  </TooltipProvider>
</template>

<style scoped>
.nav-link {
  display: inline-flex;
  align-items: center;
  color: var(--foreground);
  transition: color 0.2s;
}

.nav-link:hover {
  color: var(--primary);
}

.footer-link {
  display: inline-flex;
  gap: 0.25rem;
  align-items: center;
  color: var(--foreground);
  font-size: 1rem;
  line-height: 1;
  text-decoration: none;
  transition: color 0.2s;
}

.footer-link:hover {
  text-decoration: underline;
}
</style>
