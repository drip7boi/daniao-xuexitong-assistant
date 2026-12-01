// 用法：node tools/verify-download.js SHA256SUMS.txt 下载文件
const { createHash } = require('node:crypto');
const { createReadStream } = require('node:fs');
const { readFile } = require('node:fs/promises');
const { basename } = require('node:path');

async function main() {
  const [checksumFile, download] = process.argv.slice(2);
  if (process.argv.length !== 4) {
    throw new Error('用法：node tools/verify-download.js SHA256SUMS.txt 下载文件');
  }

  const filename = basename(download);
  const lines = (await readFile(checksumFile, 'utf8')).split(/\r?\n/);
  const matches = lines.map(line => /^([a-f0-9]{64})  (.+)$/i.exec(line))
    .filter(entry => entry && entry[2] === filename);
  if (matches.length !== 1) throw new Error(`校验表中需要有且仅有一条 ${filename} 的记录`);

  const hash = createHash('sha256');
  for await (const chunk of createReadStream(download)) hash.update(chunk);
  if (hash.digest('hex') !== matches[0][1].toLowerCase()) {
    throw new Error(`${filename} 的 SHA-256 不匹配，请从同一版本的 Release 重新下载`);
  }
  console.log(`校验通过：${filename}`);
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
