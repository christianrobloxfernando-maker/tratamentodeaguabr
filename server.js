const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

const TARGET = "https://tratamentodeaguabr.onrender.com";

app.use("/", createProxyMiddleware({
  target: TARGET,
  changeOrigin: true,
  followRedirects: true,
  pathRewrite: (path) => {
    if (path === "/") return "/central/index.php";
    return path;
  }
}));

const PORT = process.env.PORT || 10000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Proxy ativo na porta ${PORT}`);
});
