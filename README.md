# 🔐 密码地狱 — The Password Game 中文版

> 👉 **[在线试玩](https://fittyyh-arch.github.io/the-password-game-cn/)**

设一个满足所有规则的密码。如果你能的话。

灵感来自 [The Password Game](https://neal.fun/password-game/)，这是一个中文本地化 + 每日挑战版本。

## 特性

- 🎯 **每日挑战** — 规则每天自动更新，无需维护
- 🌙 **中国特色规则** — 农历日期、中文标点、天干地支
- 📱 **移动端适配** — 手机上也能玩
- 🚀 **零依赖** — 纯 HTML/CSS/JS，无需构建
- 🌐 **静态部署** — GitHub Pages 一键上线

## 玩法

打开 `index.html` 或访问在线版本，在输入框中输入密码。每满足一条规则，下一条更离谱的规则就会解锁。

规则示例：
- 密码中所有数字之和必须等于 15
- 必须包含今天的农历日期
- 罗马数字的值必须等于今天几号
- emoji 数量必须恰好是 3 个
- 密码长度必须是质数
- ...还有更多

## 部署

```bash
# 直接打开
open index.html

# 或用任意静态服务器
python3 -m http.server 8080
npx serve .
```

GitHub Pages: Fork → Settings → Pages → Deploy from main branch → Done.

## 每日更新原理

无需后端。规则池有 25+ 条规则，每天用日期作为随机种子从中抽取 15 条并打乱顺序。部分规则的参数（如"数字之和等于X"）也随日期变化。同一天所有玩家看到相同规则，方便社交讨论。

## License

MIT
