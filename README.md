# 快乐小学堂（kid-learn）

面向 6 岁幼升小儿童的互动学习网页，纯前端、零构建，可部署到 Cloudflare Workers。

## 功能模块

- 📝 汉字乐园：1025 个常用汉字，含拼音拼读分解（声母/韵母/声调）、笔顺动画、描红、组词，按分类懒加载
- 🔤 拼音王国：声母 23 个 + 韵母 24 个，发音示范 + 跟读
- 🔡 英语小屋：图文单词 + 发音 + 跟读
- ➕ 数学闯关：10 / 20 / 30 以内加减法，emoji 计数 + 点击/拖拽答题
- 🏅 游戏化激励：积分、勋章、撒花动画

## 本地预览

```bash
cd public && python -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 部署到 Cloudflare Workers

```bash
npm i -g wrangler
wrangler login
wrangler deploy
```

## 技术栈

原生 HTML / CSS / JS，零构建；发音用 Web Speech API，汉字笔顺用 hanzi-writer，无后端逻辑。
