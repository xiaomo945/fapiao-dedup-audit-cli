/**
 * Read-only e-invoice number & composite VAT fingerprint deduplication linter.
 * Excludes PDF rendering, A4 imposition, Excel workbooks, and licensing logic.
 */
export function extractInvoiceKey(record) {
  const text = String(record?.text || '');
  const code =
    String(record?.invoiceCode || '').trim() ||
    (text.match(/(?:发票代码|Invoice\s*Code)\s*[:：]?\s*(\d{10,12})/i)?.[1] ?? '');

  let number =
    String(record?.invoiceNumber || '').trim() ||
    (text.match(/(?:发票号码|Invoice\s*No\.?)\s*[:：]?\s*(\d{8,20})/i)?.[1] ?? '');

  if (!number) {
    const twenty = text.match(/\b(\d{20})\b/);
    if (twenty) number = twenty[1];
  }

  let amount = Number(record?.totalAmount);
  if (!Number.isFinite(amount) || amount <= 0) {
    const m = text.match(/(?:价税合计|Total)\s*[:：]?\s*[¥￥]?\s*(\d+(?:\.\d{1,2})?)/i);
    amount = m ? Number(m[1]) : 0;
  }

  let dedupeKey = '';
  if (number.length >= 15) dedupeKey = `NO:${number}`;
  else if (code && number) dedupeKey = `VAT:${code}-${number}`;
  else if (number) dedupeKey = `NO:${number}`;
  else {
    const date = String(record?.issueDate || 'NODATE').trim();
    const seller = String(record?.sellerName || record?.fileName || 'UNKNOWN').slice(0, 14);
    dedupeKey = `FB:${date}|${amount.toFixed(2)}|${seller}`;
  }

  return {
    fileName: String(record?.fileName || 'unnamed'),
    invoiceCode: code,
    invoiceNumber: number,
    totalAmount: Math.round(amount * 100) / 100,
    dedupeKey,
  };
}

export function auditInvoiceDuplicates(records) {
  const seen = new Map();
  const items = [];
  let uniqueCount = 0;
  let duplicateCount = 0;
  let savedAmountYuan = 0;

  for (const raw of records) {
    const parsed = extractInvoiceKey(raw);
    const first = seen.get(parsed.dedupeKey);
    const isDuplicate = Boolean(first);
    items.push({
      ...parsed,
      isDuplicate,
      duplicateOf: first ? first.fileName : null,
    });
    if (isDuplicate) {
      duplicateCount++;
      savedAmountYuan = Math.round((savedAmountYuan + parsed.totalAmount) * 100) / 100;
    } else {
      seen.set(parsed.dedupeKey, parsed);
      uniqueCount++;
    }
  }

  return {
    totalChecked: items.length,
    uniqueCount,
    duplicateCount,
    savedAmountYuan,
    items,
  };
}
