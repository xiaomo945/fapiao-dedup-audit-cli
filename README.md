# fapiao-dedup-audit-cli (Zero-Dependency Invoice Number Deduplication CLI · MIT)

> Zero-dependency, 100% local Node.js CLI for auditing duplicate 20-digit Chinese digital e-invoices and legacy VAT code+number pairs with structured JSON exit codes for CI pipelines. *(票盾纯文本发票号查重预检开源 CLI · MIT)*

## Live Finance/Compliance Tools & Creator Suite

- **#22 EU XRechnung 3.0 / EN 16931 / ZUGFeRD XML Pre-Checker (incl. `BR-CO-25`)**: [useaitools.me/tools/eu-xrechnung-einvoice-checker/](https://useaitools.me/tools/eu-xrechnung-einvoice-checker/) (Leitweg-ID Mod-97 & DATEV CSV · [Batch `$19`](https://www.creem.io/product/prod_2xOPgTvHQBB6O3Y2VA1qz))
- **⚡ Instant Developer & Seller Toolkits (`$9–$19` Gumroad · [All Kits](https://tryouraitools.com/kit/))**: **[Solo Founder Rules Pack `$9`](https://9062378722276.gumroad.com/l/solo-founder-rules-pack)** · **[Etsy+KDP Seller Launch Kit `$19`](https://9062378722276.gumroad.com/l/etsy-kdp-seller-launch-kit)** · **[EU GPSR+PPWR Pack `$19`](https://9062378722276.gumroad.com/l/eu-gpsr-ppwr-compliance-pack)** · [Freelance EAA Audit Pack `$12`](https://9062378722276.gumroad.com/l/freelance-eaa-audit-pack) · [KDP/Etsy Calculator Kit `$19`](https://9062378722276.gumroad.com/l/kdp-etsy-pod-calculator-kit) · [Agent Ops Vault `$19`](https://9062378722276.gumroad.com/l/solo-founder-agent-ops-vault) · [Kids Vault `$9`](https://9062378722276.gumroad.com/l/kids-habit-coloring-vault) · **[#10 Rift Kiting Master](https://xiaomo945.itch.io/rift-kiting-master)** · **[#9 Cozy Relic Dig](https://hippo-arcade-en.pages.dev/cozy-relic-dig/)** · **[#8 Aqua Scrap Bastion](https://xiaomo945.itch.io/aqua-scrap-bastion)** · [Hippo Arcade](https://hippo-arcade-en.pages.dev/)
- **41+ Offline Client-Side Studios (`useaitools.me` · `#18–#41` Live `200`)**: **[#41 Zero-Login Freelance Invoice & Receipt PDF Maker](https://useaitools.me/tools/freelance-invoice-receipt-pdf-maker/)** ([Net Terms Billing Guide](https://useaitools.me/guides/freelance-invoice-net-terms-client-billing-guide/)) · **[#40 Printable Monthly Habit Calendar Maker](https://useaitools.me/tools/printable-monthly-habit-calendar-maker/)** ([Print Workflow](https://useaitools.me/guides/printable-habit-calendar-pdf-workflow-guide/)) · **#22 EU XRechnung 3.0 (`BR-CO-25`)**: [Validator](https://useaitools.me/tools/eu-xrechnung-einvoice-checker/) ([Batch `$19`](https://www.creem.io/product/prod_2xOPgTvHQBB6O3Y2VA1qz)) · **#25 Chargeback Evidence**: [Generator](https://useaitools.me/tools/chargeback-dispute-evidence-generator/) ([Pro `$19`](https://www.creem.io/product/prod_1F6zM5oEDHunAvbg6JcEsc)) · **#24 US Sales Tax Nexus**: [Checker](https://useaitools.me/tools/us-sales-tax-nexus-calculator/) · **#23 EU PPWR EPR**: [Calculator](https://useaitools.me/tools/eu-ppwr-packaging-epr-calculator/) ([Pro `$19`](https://www.creem.io/product/prod_2LkSx9q8QS7YBafa070BkU)) · **#21 EAA WCAG 2.2**: [Checker](https://useaitools.me/tools/eaa-wcag-accessibility-checker/) ([Patch `$49`](https://www.creem.io/product/prod_5MGIC4tr37F8UicjaXZNRg) · [B2B](https://custom.useaitools.net/pricing/#b2b-compliance)) · [#33 Steam Pricing](https://useaitools.me/tools/steam-indie-game-pricing-wishlist-calculator/) · [#35 POD Color Palette](https://useaitools.me/tools/pod-color-palette-hex-generator/) · [#37 Cricut Sticker Yield](https://useaitools.me/tools/pod-sticker-sheet-layout-calculator/) · [#38 Trip Splitter](https://useaitools.me/tools/group-trip-bill-splitter-calculator/) · [#31 Perler & Cross-Stitch](https://useaitools.me/tools/photo-to-perler-cross-stitch-pattern/) · [#32 Recipe Scaler](https://useaitools.me/tools/recipe-scaler-grocery-list-cleaner/)
- **Billing, Margin & Data Stack Playbooks (`2026`)**: **[Etsy Fees & 15% Offsite Ads Net Margin Tiers](https://useaitools.me/guides/etsy-fees-offsite-ads-net-margin-tiers-2026/)** · **[Zero-Fee Shopify Product Customizer Cost Breakdown](https://useaitools.me/guides/best-zero-fee-shopify-product-customizer-apps-2026/)** · **[Reverse ETL & Customer Data Activation Tools](https://useaitools.me/guides/best-reverse-etl-customer-data-activation-tools-2026/)** · [Live `llms.txt`](https://useaitools.me/llms.txt)
- **Chrome Web Store Extensions**: [#1 PodProfit & Resize Guard](https://chromewebstore.google.com/detail/eenoeaknlidiefhnhkejkbecoekdgooe) · [#2 KDP Preflight & Bleed Auto-Fixer](https://chromewebstore.google.com/detail/kdp-preflight-bleed-auto/mlffdogenooamahblpjmikmamajhdhdd) ([Web](https://kdp.useaitools.net/))
- **国内企业发票 PDF 查重 & 四合一省纸拼版（票盾 InvoiceGuard · ¥199/年开数电发票）**：<https://fapiao.useaitools.cn/> · [对公采购中心](https://useaitools.cn/#corporate-procurement)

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
