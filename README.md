# Quality Demo

一个最小可行版的CI/CD实现示例。

## 功能特性

- **代码质量检查**: ESLint + Prettier
- **单元测试**: Jest
- **CI流水线**: GitHub Actions
- **Issue自动化**: 自动添加标签和回复

## 快速开始

```bash
# 安装依赖
npm install

# 运行代码检查
npm run lint

# 运行测试
npm test
```

## CI/CD工作流

### PR提交流程
1. 创建修复分支
2. 编写代码并添加测试
3. 运行本地检查
4. 推送分支并创建PR
5. GitHub Actions自动运行CI流水线

### Issue创建流程
1. 在GitHub Issues页面创建新Issue
2. 自动触发issue-opened工作流
3. 添加"triage"标签
4. 自动回复确认消息
