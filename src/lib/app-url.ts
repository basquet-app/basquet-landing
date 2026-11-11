import { APP_URL } from "@/constants/env";

export const appUrl = (path = "/") => `${APP_URL}${path}`;
