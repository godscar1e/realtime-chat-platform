import { SITE_NAME } from "./constants/seo.constants";

export const metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: "Chat App",
};
