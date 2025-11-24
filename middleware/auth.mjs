import jwt from "jsonwebtoken";
import * as authRepository from "../data/auth.mjs";
const AUTH_ERROR = { message: "인증 에러" };
export const isAuth = async (req, res, next) => {
  const authHeader = req.get("Authorization");
  console.log(authHeader);
  if (!(authHeader && authHeader.startsWith("Bearer "))) {
    console.log("헤더 에러");
    return res.status(401).json(AUTH_ERROR);
  }
  // Authorization:Bearer QEWRASDFDSAFSADFASDFD==
  const token = authHeader.split(" ")[1];
  // console.log("토큰 분리 성공", token);

  jwt.verify(
    token,
    "abcdefghijklmnopqrstuvwxyz1234567890!@#$%^&*()",
    async (error, decoded) => {
      if (error) {
        console.log("토큰 에러!");
        return res.status(401).json(AUTH_ERROR);
      }
      console.log(decoded, "아이디: ", decoded.id);
      const user = await authRepository.findById(decoded.id);
      if (!user) {
        console.log("아이디가 존재 하지 않습니다!!!!");
        return res.status(401).json(AUTH_ERROR);
      }
      console.log("user.id : ", user.id);
      console.log("user.userid: ", user.userid);
      req.userid = user.userid;
      next();
    }
  );
};
