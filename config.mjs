import dotenv from "dotenv";

// dotenv 안에 있는 내용을 가져올수 있음
dotenv.config();

// key값에 JWT_SECRET 이걸 넣어서 defaultValue 값이 있는지 없는지 확인함
function required(key, defaultValue = undefined) {
  const value = process.env[key] || defaultValue;
  if (value == null) {
    throw new Error(`키 ${key}는 undefined!!`);
  }

  return value;
}

export const config = {
  jwt: {
    secretKey: required("JWT_SECRET"),
    expiresInSec: parseInt(required("JWT_EXPIRES_SEC")),
  },
  bcrypt: {
    saltRounds: parseInt(required("BCRYPT_SALT_ROUNDS", 12)), // 값이 있으면 그값을 넣고 값이 없으면 12를 넣어줌
  },
  host: {
    port: parseInt(required("HOST_PORT", 9090)), // 값이 있으면 그값을 넣고 값이 없으면 9090을 넣어줌
  },
  db: {
    host: required("DB_HOST"),
    user: required("DB_USER"),
    password: required("DB_PASSWORD"),
    database: required("DB_DATABASE"),
    port: required("DB_PORT"),
  },
};
