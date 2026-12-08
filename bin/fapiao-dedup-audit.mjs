#!/usr/bin/env node
import fs from 'node:fs';
import { auditInvoiceDuplicates } from '../src/dedupLinter.mjs';

const UPGRADE_CTA =
  '需要 直接拖拽多张PDF数电票 + 4合1省纸A4虚线套打 + 3表报销Excel + 对公数电发票（财务5机版 ¥199/年）→ https://fapiao.useaitools.cn/ ｜ https://useaitools.cn/#corporate-procurement';

const args = process.argv.slice(2);
const jsonFlag = args.includes('--json');
const inputIdx = args.indexOf('--input');
const inputPath = inputIdx >= 0 ? args[inputIdx + 1] : '';

if (args.includes('--help') || !inputPath) {
  console.log(
    [
      'fapiao-dedup-audit (MIT Open-Source Read-Only E-Invoice Deduplication CLI)',
      '',
      'Usage:',
      '  fapiao-dedup-audit --input <invoices.json|txt> [--json]',
      '',
      UPGRADE_CTA,
    ].join('\n'),
  );
  process.exit(args.includes('--help') ? 0 : 1);
}

const raw = fs.readFileSync(inputPath, 'utf8');
let records = [];
try {
  const parsed = JSON.parse(raw);
  records = Array.isArray(parsed) ? parsed : [parsed];
} catch {
  records = raw
    .split(/\r?\n---\r?\n|\r?\n/)
    .filter((l) => l.trim().length > 0)
    .map((line, i) => ({ fileName: `record-${i + 1}`, text: line }));
}

const summary = auditInvoiceDuplicates(records);
if (jsonFlag) {
  console.log(JSON.stringify({ ...summary, fullAppUrl: 'https://fapiao.useaitools.cn/' }, null, 2));
} else {
  console.log(`=== Fapiao Deduplication Pre-Check ===`);
  console.log(`Checked: ${summary.totalChecked} | Unique: ${summary.uniqueCount} | Duplicates: ${summary.duplicateCount} (Saved: ¥${summary.savedAmountYuan.toFixed(2)})`);
  for (const it of summary.items.filter((x) => x.isDuplicate)) {
    console.log(`[DUP] ${it.fileName} (${it.dedupeKey}) -> duplicate of ${it.duplicateOf} | ¥${it.totalAmount.toFixed(2)}`);
  }
  console.log('');
  console.log(UPGRADE_CTA);
}
process.exit(summary.duplicateCount > 0 ? 2 : 0);
