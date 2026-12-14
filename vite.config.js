
import { defineConfig } from "vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  copyFileSync,
  mkdirSync,
  existsSync
} from "node:fs";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        work: resolve(root, "work.html"),
        story: resolve(root, "my-story.html"),
        contact: resolve(root, "contact-me.html"),
        hire: resolve(root, "hire-me.html"),
      },
    },
  },
  plugins: [
    {
      name: "copy-resume-to-build",
      closeBundle() {
        const source = resolve(root, "assets/Md_Faijan_Ali_Resume.docx");
        const targetDir = resolve(root, "dist/assets");

        if (existsSync(source)) {
          mkdirSync(targetDir, { recursive: true });
          copyFileSync(
            source,
            resolve(targetDir, "Md_Faijan_Ali_Resume.docx")
          );
        }
      },
    },
  ],
});
