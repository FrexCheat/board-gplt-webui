import { VueQueryPlugin } from "@tanstack/vue-query";
import { createApp } from "vue";

import App from "./App.vue";
import "harmonyos-sans-sc-webfont-splitted";
import "./styles/base.css";
import "./styles/main.css";

const app = createApp(App);
app.use(VueQueryPlugin).mount("#app");
