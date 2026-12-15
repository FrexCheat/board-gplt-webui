<script setup lang="ts">
import Footer from "@/components/Footer.vue";
import NavBar from "@/components/NavBar.vue";
import Standing from "@/components/Standing.vue";
import { TooltipProvider } from "@/components/ui/tooltip";
</script>

<template>
  <TooltipProvider>
    <NavBar />
    <Standing />
    <Footer />
  </TooltipProvider>
</template>
