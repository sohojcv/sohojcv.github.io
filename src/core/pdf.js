// Reads the text of a PDF in the browser. The reader is large, so it is downloaded
// only when a PDF is chosen. The "legacy" build also runs on older phones.
export async function pdfText(file) {
  const [pdfjs, { default: workerUrl }] = await Promise.all([
    import('pdfjs-dist/legacy/build/pdf.mjs'),
    import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'),
  ]);
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
  const task = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
  try {
    const doc = await task.promise;
    const pages = [];
    for (let n = 1; n <= Math.min(doc.numPages, 10); n += 1) {
      const content = await (await doc.getPage(n)).getTextContent();
      pages.push(content.items.map((item) => (item.str || '') + (item.hasEOL ? '\n' : '')).join(''));
    }
    return pages.join('\n').trim();
  } finally {
    await task.destroy();
  }
}
