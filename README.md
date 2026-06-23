# 飞飞的电子名片

这是周于飞（飞飞）的个人电子名片静态网站，可以直接发布到 GitHub Pages。

我的名字叫周于飞，我出生在 2017 年。妈妈说“凤凰于飞”，所以给我取名叫周于飞。我觉得这个名字又好听，又有意义，也很好记。

## 文件结构

```text
.
├── index.html
├── styles.css
├── script.js
├── assets/
│   ├── avatar-feifei.png
│   ├── photo-1.jpg
│   └── photo-2.jpg
├── .nojekyll
└── .gitignore
```

## 本地预览

直接用浏览器打开 `index.html` 即可预览。

也可以在当前目录启动一个静态服务器：

```bash
python -m http.server 8000
```

然后访问：

```text
http://localhost:8000
```

## 发布到 GitHub Pages

1. 在 GitHub 创建一个仓库，例如 `zhouyufei`。
2. 把本文件夹里的内容提交并推送到仓库。
3. 打开仓库的 `Settings`。
4. 进入 `Pages`。
5. 在 `Build and deployment` 中选择：
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
6. 保存后等待 GitHub Pages 构建完成。

如果仓库地址是 `https://github.com/hahagang/zhouyufei`，发布后的默认访问地址通常是：

```text
https://hahagang.github.io/zhouyufei/
```
