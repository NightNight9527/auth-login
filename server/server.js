import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.post("/login", (req, res) => {
  const { account, password } = req.body || {};

  if (account === "admin" && password === "123456") {
    return res.json({
      success: true,
      token: "demo-token-123",
      user: { id: 1, name: "Admin" },
    });
  }

  return res.status(401).json({ success: false, message: "账号或密码错误" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Auth server running on port ${PORT}`);
});
