import { createHareUI } from "@hareui/vue";
import { createApp } from "vue";

import App from "./App.vue";

import "../styles/css/main.css";

createApp(App).use(createHareUI()).mount("#app");
