import "./assets/main.css";

import { createApp } from "vue";
import App from "./App.vue";

// Import Shoelace styles
import "rakesh-wc-design-system/dist/themes/light.css";
// Optional: dark theme
// import '@shoelace-style/shoelace/dist/themes/dark.css';

// Import Shoelace components
import "rakesh-wc-design-system/dist/shoelace.js";

// Import Redrob components
import "rakesh-ds-common/components";
// Set the base path for Shoelace assets (icons, etc.)
import { setBasePath } from "rakesh-wc-design-system/dist/utilities/base-path";
setBasePath("node_modules/rakesh-wc-design-system/dist");
setBasePath("node_modules/rakesh-ds-common/dist");

createApp(App).mount("#app");
