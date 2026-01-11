import { api } from "./service/api";

export const login = async (userid: string, password: string) => {
  const response = await api.post("/login.php", {
    userid,
    password,
  });

  return response.data;
};
export const otpVerify = async (userid: any, otp: any) => {
  console.log(otp, userid, "otpotpotp");

  const response = await api.post("/verify_otp.php", {
    userid,
    otp,
  });

  return response.data;
};
