# fapiao-dedup-audit-cli (票盾纯文本发票号查重预检开源 CLI · MIT)

> 零依赖、纯本地识别 20 位全电/数电发票号及传统增值税「代码+号码」重复提交的只读查重命令行工具。

## 快速用法

```bash
# 免安装直接通过 npx 从 GitHub 运行（零依赖 / 纯本地离线）：
npx -y github:xiaomo945/fapiao-dedup-audit-cli --input invoices.json --json
# 或本地源码运行：
node ./bin/fapiao-dedup-audit.mjs --input invoices.json --json
```

## 与完整商业版「票盾 InvoiceGuard Local」的边界

- 本开源仓库**仅包含只读号码指纹与文本去重预检规则**；
- 直接解析电子发票 `.pdf` / 多页合集、A4 二/四合一省纸虚线拼版 PDF、3-Sheet 报销台账 `.xlsx` 以及企业 5 机团队授权（含数电电子发票 `¥199/年`）：
  - 官网入口：<https://fapiao.useaitools.cn/>
  - 建行对公转账与开票采购：<https://useaitools.cn/#corporate-procurement>
  - 同系列开源生态：[标盾开源预检 CLI](https://github.com/xiaomo945/bid-clause-linter-cli) · [WordPress `/llms.txt` GEO 插件](https://github.com/xiaomo945/useaitools-llms-txt-geo) · [KDP Preflight MCP](https://github.com/xiaomo945/kdp-preflight-mcp) · [EU AI Act Article 50 图像溯源检测](https://useaiimage.com/article-50-ai-provenance/)
