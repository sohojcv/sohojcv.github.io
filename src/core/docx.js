// Reads the text of a Word (.docx) file in the browser. A .docx is a ZIP of XML files.
const inflate = (bytes) => new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();

const plain = (xml) => xml
  .replace(/<\/w:p>/g, '\n')
  .replace(/<w:(tab|br)\b[^>]*\/>/g, ' ')
  .replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');

export async function docxText(file) {
  const buffer = await file.arrayBuffer();
  const view = new DataView(buffer);
  // The list of files is found from the record at the end of the ZIP.
  let end = buffer.byteLength - 22;
  while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end -= 1;
  if (end < 0) throw new Error('not a zip');
  let at = view.getUint32(end + 16, true);
  const parts = {};
  for (let i = view.getUint16(end + 10, true); i > 0; i -= 1) {
    const method = view.getUint16(at + 10, true);
    const size = view.getUint32(at + 20, true);
    const nameLength = view.getUint16(at + 28, true);
    const local = view.getUint32(at + 42, true);
    const name = new TextDecoder().decode(new Uint8Array(buffer, at + 46, nameLength));
    if (/^word\/(document|header\d*|footer\d*)\.xml$/.test(name)) {
      const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
      const bytes = new Uint8Array(buffer, start, size);
      parts[name] = method === 8 ? await inflate(bytes) : new TextDecoder().decode(bytes);
    }
    at += 46 + nameLength + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);
  }
  if (!parts['word/document.xml']) throw new Error('not a docx');
  return Object.values(parts).map(plain).join('\n').trim();
}
