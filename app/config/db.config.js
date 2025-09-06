module.exports = {
  HOST: "ep-rough-rain-ad43c2ha-pooler.c-2.us-east-1.aws.neon.tech",
  USER: "neondb_owner",
  PASSWORD: "npg_hmKlwnjPq8o0",
  DB: "neondb",
  dialect: "postgres",

  

  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};
