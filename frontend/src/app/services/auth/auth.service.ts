import { axiosClassic } from "@/api/interceptors";
import { IAuthForm, IAuthResponse } from "@/app/types/auth.types";
import { removeFromStorage, saveTokenStorage } from "./auth-token.service";

export const authService = {
  async main(type: "login" | "register", data: IAuthForm) {
    const response = await axiosClassic.post<IAuthResponse>(
      `auth/${type}`,
      data,
    );

    // if (response.data.accessToken) saveTokenStorage(response.data.accessToken);
    return response.data;
  },

  async getNewTokens() {
    const response = await axiosClassic.post<IAuthResponse>(
      "auth/login/access-token",
    );

    if (response.data.accessToken) saveTokenStorage(response.data.accessToken);

    return response.data;
  },

  async logout() {
    const response = await axiosClassic.post<boolean>("auth/logout");
    if (response.data) removeFromStorage();
    return response;
  },
};
