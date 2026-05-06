import { COLORS } from "./src/app/constants/color.constants";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: COLORS,
    },
  },
};
