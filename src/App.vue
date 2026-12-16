<script setup lang="ts">
import Footer from "@/components/Footer.vue";
import NavBar from "@/components/NavBar.vue";
import Standing from "@/components/Standing.vue";
import { TooltipProvider } from "@/components/ui/tooltip";
</script>

<template>
  <TooltipProvider>
    <div class="main_container">
      <NavBar />
      <Standing />
      <Footer />
    </div>
  </TooltipProvider>
</template>

<style scoped>
.main_container {
  position: relative;
  min-width: 1200px;
}
</style>
