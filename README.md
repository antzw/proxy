# 智能代理自动配置 (PAC) 文件

一个功能强大的代理自动配置 (Proxy Auto-Config) 文件，专为学术研究、编程开发和AI服务访问而设计。

## ✨ 特性

- 🎓 **学术友好**: 支持主流学术数据库、期刊和预印本网站
- 👨‍💻 **开发者优化**: 涵盖编程学习、代码托管和技术文档网站
- 🤖 **AI服务支持**: 包含主流AI平台和工具
- 🌍 **全球覆盖**: 支持美国大学、社交媒体和新闻网站
- 🔧 **高可靠性**: 内置错误处理和IPv6支持
- 📱 **跨平台**: 兼容Windows、Android、macOS和iOS

## 🚀 快速开始

### 系统要求
- 支持PAC文件的操作系统或浏览器
- 代理服务器 (默认: `192.168.1.2:7897`)

### 配置方法

#### Windows
1. 下载 `proxy.pac` 文件到本地
2. 打开 设置 → 网络和Internet → 代理
3. 在"自动检测设置"下方，选择"使用设置脚本"
4. 输入PAC文件路径，如: `file://C:/path/to/proxy.pac`

#### macOS
1. 打开 系统偏好设置 → 网络 → 高级 → 代理
2. 勾选"自动代理配置"
3. 输入PAC文件URL: `file:///path/to/proxy.pac`

#### Android
1. 下载 `proxy.pac` 文件到手机存储
2. 在WiFi设置中找到代理设置
3. 选择"自动"配置
4. 输入PAC文件路径

#### iOS
1. 通过Safari下载 `proxy.pac` 文件
2. 在 设置 → 无线局域网 → 配置代理 中选择"自动"
3. 输入PAC文件URL

## 📁 文件结构

```
proxy/
├── proxy.pac          # 主PAC配置文件
├── README.md          # 项目文档
├── CLAUDE.md          # Claude Code 开发指南
└── .gitignore         # Git忽略文件
```

## 🔧 配置说明

### 代理服务器设置
默认代理服务器地址: `192.168.1.2:7897`

如需修改，编辑 `proxy.pac` 文件中的以下行：
```javascript
return "PROXY 192.168.1.2:7897; DIRECT";
```

### 工作原理
1. **本地网络**: 直接连接 (DIRECT)
2. **指定域名**: 通过代理服务器访问
3. **其他网站**: 直接连接 (DIRECT)
4. **代理失败**: 自动回退到直连

## 📋 支持的网站类别

### 🎓 学术研究 (35+ 网站)
- **学术搜索**: Google Scholar, Semantic Scholar, Connected Papers
- **预印本**: arXiv, bioRxiv, SSRN
- **期刊数据库**: Nature, Science, Cell, Springer, IEEE Xplore, ACM
- **文献管理**: Mendeley, ResearchGate, JSTOR
- **专业领域**: PubMed(医学), DBLP(计算机), RePEc(经济学)

### 👨‍💻 编程开发 (60+ 网站)
- **代码托管**: GitHub, GitLab, Bitbucket
- **技术社区**: Stack Overflow, DEV.to, Hacker Noon
- **学习平台**: Coursera, edX, Udacity, LeetCode, HackerRank
- **官方文档**: React, Vue, Angular, Docker, Kubernetes
- **技术栈**: TensorFlow, PyTorch, Redis, MongoDB

### 🤖 AI服务 (25+ 网站)
- **AI聊天**: Claude.ai, ChatGPT, Character.AI, Perplexity.AI
- **AI平台**: Hugging Face, Replicate, Runway ML, Stability AI
- **AI工具**: Midjourney, Jasper.ai, Copy.ai, Notion AI
- **开发资源**: Papers with Code, OpenAI API

### 🎓 教育机构 (150+ 大学)
覆盖美国主要大学和学术机构，包括：
- 常春藤盟校 (Harvard, Yale, Princeton, Columbia)
- 科技强校 (MIT, Stanford, Berkeley, CMU)
- 公立名校 (UCLA, UC Berkeley, University of Michigan)

### 📱 社交媒体 (40+ 网站)
- **社交平台**: Twitter/X, Facebook, Instagram, LinkedIn
- **聊天应用**: Telegram, Discord, WhatsApp, Signal
- **视频平台**: YouTube, Twitch, Vimeo, TikTok
- **协作工具**: Slack, Microsoft Teams, Zoom

## 🛠️ 自定义配置

### 添加新域名
在 `isInAbroad` 函数中添加新的域名规则：

```javascript
shExpMatch(host, "*.example.com") ||  // 新网站
```

### 修改代理模式
- **黑名单模式** (当前): 仅指定网站走代理
- **白名单模式**: 仅本地网络直连，其他全部走代理

### 调试模式
在浏览器开发者工具中查看网络请求，确认PAC规则是否生效。

## 🔒 安全说明

- ✅ 仅路由指定域名，保护隐私
- ✅ 代理失败时自动回退直连
- ✅ 本地网络始终直连
- ✅ 包含错误处理，避免网络中断

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

1. Fork 本项目
2. 创建功能分支: `git checkout -b feature/new-feature`
3. 提交更改: `git commit -am 'Add new feature'`
4. 推送分支: `git push origin feature/new-feature`
5. 提交Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

感谢所有为学术自由和网络开放性做出贡献的开发者和研究者。

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 [Issue](../../issues)
- 发送邮件

---

⭐ 如果这个项目对您有帮助，请给它一个星标！