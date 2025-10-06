import app from "./infrastructure/web/server";

const PORT = process.env.PORT ?? 4000;
app.listen(PORT, () => {
  console.log(`🚀 Notes API running: http://localhost:${PORT}`);
});