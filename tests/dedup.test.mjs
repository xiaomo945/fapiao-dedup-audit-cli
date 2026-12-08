import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { auditInvoiceDuplicates } from '../src/dedupLinter.mjs';

test('auditInvoiceDuplicates intercepts duplicate 20-digit digital & legacy VAT numbers', () => {
  const res = auditInvoiceDuplicates([
    { fileName: 'didi-1.pdf', text: '发票号码：24112000000012345678 价税合计：¥98.50' },
    { fileName: 'didi-copy.pdf', text: '发票号码：24112000000012345678 价税合计：¥98.50' },
    { fileName: 'rail.pdf', invoiceCode: '011002300111', invoiceNumber: '87654321', totalAmount: 240.0 },
  ]);

  assert.equal(res.totalChecked, 3);
  assert.equal(res.uniqueCount, 2);
  assert.equal(res.duplicateCount, 1);
  assert.equal(res.savedAmountYuan, 98.5);
  assert.equal(res.items[1].isDuplicate, true);
  assert.equal(res.items[1].duplicateOf, 'didi-1.pdf');
});

test('CLI flags duplicate exit code and prints corporate upgrade URL', () => {
  const tmpDir = path.resolve('.test-tmp');
  fs.mkdirSync(tmpDir, { recursive: true });
  try {
    const inp = path.join(tmpDir, 'inv.json');
    fs.writeFileSync(
      inp,
      JSON.stringify([
        { fileName: 'a.pdf', invoiceNumber: '24112000000099990001', totalAmount: 120 },
        { fileName: 'b.pdf', invoiceNumber: '24112000000099990001', totalAmount: 120 },
      ]),
      'utf8',
    );
    let exitedCode = 0;
    let output = '';
    try {
      output = execFileSync(process.execPath, [path.resolve('bin/fapiao-dedup-audit.mjs'), '--input', inp], {
        encoding: 'utf8',
      });
    } catch (err) {
      exitedCode = err.status;
      output = String(err.stdout || '');
    }
    assert.equal(exitedCode, 2);
    assert.match(output, /\[DUP\] b\.pdf/);
    assert.match(output, /https:\/\/fapiao\.useaitools\.cn\//);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
