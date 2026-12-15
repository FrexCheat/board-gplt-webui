<script setup lang="ts">
import { ArrowUpRight, Mail } from "@lucide/vue";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { GITHUB_REPO } from "@/composables/constant";
import FooterLogo from "./icon/FooterLogo.vue";
import GitHubLogo from "./icon/GitHubLogo.vue";
</script>

<template>
  <footer class="footer_container">
    <div class="footer_main">
      <FooterLogo id="footer-logo" />
      <span>ZZULI GPLT Contest Board</span>
    </div>
    <div class="footer_info">
      <span>Online Board Service of GPLT</span>
    </div>
    <div class="footer_links">
      <a class="footer_link" href="/">
        Home
        <ArrowUpRight class="size-4" :stroke-width="2" />
      </a>
      <a class="footer_link" :href="GITHUB_REPO" target="_blank" rel="noopener noreferrer">
        Repo
        <GitHubLogo class="size-4" />
      </a>
      <Tooltip>
        <TooltipTrigger as-child>
          <a class="footer_link" href="mailto:frexdeveloper@gmail.com">
            Mail
            <Mail class="size-4" :stroke-width="2" />
          </a>
        </TooltipTrigger>
        <TooltipContent side="right">
          frexdeveloper@gmail.com
        </TooltipContent>
      </Tooltip>
    </div>
    <div class="footer_info">
      <span font-500>© 2023-2026 ZZULI GPLT Contest Board</span>
    </div>
  </footer>
</template>

<style scoped>
.footer_container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 5rem;
  margin-bottom: 3rem;
  align-items: center;
  justify-content: center;
}

.footer_main {
  display: flex;
  flex-direction: row;
  gap: 1rem;
  align-items: center;
  justify-content: center;
}

.footer_main #footer-logo {
  font-size: 1.5rem;
}

.footer_main span {
  font-size: 1.5rem;
  font-weight: 800;
}

.footer_info {
  display: flex;
  justify-content: center;
}

.footer_info span {
  font-weight: 500;
}

.footer_links {
  display: flex;
  gap: 2.5rem;
  justify-content: center;
}

.footer_link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  color: rgba(255, 255, 255, 0.9);
  font-size: 1rem;
  line-height: 1;
  text-decoration: none;
  transition: color 0.2s;
}

.footer_link:hover {
  text-decoration: underline;
}
</style>
