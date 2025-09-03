import { axiosCore } from "../utils/axios";

export interface AuthLoginData {
  username: string;
  password: string;
}

class AuthApiService {
  static login(data: AuthLoginData) {
    return axiosCore.post("/token", data);
  }
}
export default AuthApiService;
