import express from "express";
import { resolve } from "node:path";
import app from "./app";

const port = Number(process.env.PORT ?? 3000);
const staticDirectory = resolve(process.cwd(), "public");

// Vercel serves files in public/ from its CDN. This middleware is for local Express runs.
app.use(express.static(staticDirectory, { index: false, fallthrough: true }));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) return next();
  res.sendFile(resolve(staticDirectory, "index.html"), (error) => {
    if (error) next(error);
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`[server] listening on 0.0.0.0:${port}`);
});
