import React from "react";

const SocialButton = ({ label, icon, className }) => (
  <button className={`social-btn ${className}`} type="button">
    <span className="social-icon" aria-hidden="true">
      {icon}
    </span>
    <span>{label}</span>
  </button>
);

export default function App() {
  const API_BASE = import.meta.env.VITE_API_BASE || "";

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const account = form.get("account");
    const password = form.get("password");

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ account, password }),
      });

      if (!response.ok) {
        throw new Error("登录失败，请检查账号或密码");
      }

      alert("登录成功");
    } catch (error) {
      alert(error.message || "登录失败，请稍后再试");
    }
  };

  return (
    <div className="page">
      <div className="ambient" aria-hidden="true" />
      <main className="card" role="main">
        <header className="card-header">
          <p className="eyebrow">欢迎回来</p>
          <h1>登录你的账户</h1>
          <p className="subtext">使用密码登录，或选择第三方账号快速进入。</p>
        </header>

        <form className="form" autoComplete="on" onSubmit={handleSubmit}>
          <label className="field">
            <span className="label">邮箱或手机号</span>
            <input
              type="text"
              name="account"
              placeholder="name@example.com"
              autoComplete="username"
              required
            />
          </label>

          <label className="field">
            <span className="label">密码</span>
            <input
              type="password"
              name="password"
              placeholder="请输入密码"
              autoComplete="current-password"
              required
            />
          </label>

          <div className="row">
            <label className="checkbox">
              <input type="checkbox" name="remember" />
              <span>记住我</span>
            </label>
            <a className="link" href="#">忘记密码？</a>
          </div>

          <button className="primary" type="submit">登录</button>
        </form>

        <div className="divider">
          <span>或使用以下方式登录</span>
        </div>

        <div className="social-grid">
          <SocialButton
            className="google"
            label="Google"
            icon={
              <svg viewBox="0 0 48 48" width="20" height="20" fill="none">
                <path
                  d="M44.5 24.5c0-1.6-.1-2.8-.4-4.1H24v7.8h11.7c-.2 2-1.4 5-4.2 7.1l-.1.7 6.4 5c4-3.7 6.7-9.1 6.7-16.1Z"
                  fill="#4285F4"
                />
                <path
                  d="M24 45c5.8 0 10.6-1.9 14.1-5.2l-6.7-5.2c-1.8 1.2-4.2 2.1-7.4 2.1-5.7 0-10.5-3.7-12.2-8.9l-.7.1-6.6 5.1-.2.7C7.8 40.5 15.4 45 24 45Z"
                  fill="#34A853"
                />
                <path
                  d="M11.8 27.8c-.4-1.2-.6-2.4-.6-3.8s.2-2.6.5-3.8l-.1-.7-6.7-5.2-.4.2C3 18.1 2 21 2 24s1 5.9 2.7 8.5l7.1-4.7Z"
                  fill="#FBBC05"
                />
                <path
                  d="M24 11.1c3.2 0 5.4 1.4 6.7 2.6l4.9-4.8C33 6.5 28.2 4.5 24 4.5 15.4 4.5 7.8 9 4.7 15.5l7.1 4.7c1.7-5.2 6.5-9.1 12.2-9.1Z"
                  fill="#EA4335"
                />
              </svg>
            }
          />
          <SocialButton
            className="apple"
            label="Apple"
            icon={
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M16.6 13.4c0 2.7 2.4 3.6 2.4 3.6s-1.9 5.4-4.5 5.4c-1.2 0-1.7-.8-3-.8-1.3 0-1.9.8-3 .8-2.4 0-4.3-5.2-4.3-8 0-2.9 1.7-4.5 3.4-4.5 1.2 0 2.1.8 3 .8.9 0 2-.8 3.4-.8 1 0 2.7.1 3.9 2.1-3.4 1.9-2.3 5.4-2.3 5.4ZM14.4 3.2c-.6.7-1.6 1.3-2.5 1.2-.1-1 .3-2 .9-2.7.6-.7 1.7-1.3 2.6-1.3.1 1-.3 2-.9 2.8Z" />
              </svg>
            }
          />
          <SocialButton
            className="wechat"
            label="微信"
            icon={
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M9.1 4.3c-3.7 0-6.7 2.5-6.7 5.5 0 1.7.9 3.2 2.4 4.2l-.7 2.3 2.5-1.4c.8.2 1.6.4 2.5.4 3.7 0 6.7-2.5 6.7-5.5S12.8 4.3 9.1 4.3Zm-2.4 3.3c-.6 0-1.1-.5-1.1-1.1S6.1 5.4 6.7 5.4s1.1.5 1.1 1.1-.5 1.1-1.1 1.1Zm4.8 0c-.6 0-1.1-.5-1.1-1.1s.5-1.1 1.1-1.1 1.1.5 1.1 1.1-.5 1.1-1.1 1.1Z" />
                <path d="M19.6 10.2c-2.9 0-5.3 1.9-5.3 4.2s2.4 4.2 5.3 4.2c.6 0 1.2-.1 1.8-.3l1.9 1.1-.5-1.8c1-.7 1.6-1.7 1.6-2.9 0-2.3-2.4-4.2-5.3-4.2Zm-1.9 2.5c-.4 0-.8-.3-.8-.8s.3-.8.8-.8.8.3.8.8-.3.8-.8.8Zm3.7 0c-.4 0-.8-.3-.8-.8s.3-.8.8-.8.8.3.8.8-.3.8-.8.8Z" />
              </svg>
            }
          />
        </div>

        <footer className="card-footer">
          <span>还没有账户？</span>
          <a className="link" href="#">立即注册</a>
        </footer>
      </main>
    </div>
  );
}
