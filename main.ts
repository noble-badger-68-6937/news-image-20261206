// news-image-20261206 — sums up Sunday 6 December 2026 world news in one image.
// The entry image (entry.png) is generated in this session and copied byte-for-byte
// to the output directory. No network access is used. Node 22, standard library only.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const SRC = new URL("./entry.png", import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const DEST = join(OUT_DIR, "entry.png");

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Read the source image and check its type from the header bytes.
const bytes = readFileSync(SRC);
const isPng = bytes.length >= 8 &&
  bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 &&
  bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a;
const isJpeg = bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
if (!isPng && !isJpeg) {
  fail("entry.png is neither PNG nor JPEG (header bytes do not match)");
}

// Read width/height from the image header.
let width = 0;
let height = 0;
if (isPng) {
  // PNG IHDR chunk: width and height are big-endian uint32 at offsets 16 and 20.
  width = bytes.readUInt32BE(16);
  height = bytes.readUInt32BE(20);
} else {
  // JPEG: walk segments to the first SOF marker (0xC0-0xCF except 0xC4, 0xC8, 0xCC).
  let offset = 2;
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) fail("malformed JPEG segment");
    const marker = bytes[offset + 1];
    const length = bytes.readUInt16BE(offset + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      height = bytes.readUInt16BE(offset + 5);
      width = bytes.readUInt16BE(offset + 7);
      break;
    }
    offset += 2 + length;
  }
}
if (width === 0 || height === 0) fail("could not read image dimensions from header");

if (bytes.length > 1048576) {
  console.error(`warning: entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}
if (width > 1024 || height > 1024) {
  console.error(`warning: entry.png is ${width}x${height}, over the 1024x1024 limit`);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, DEST);

// Verify the copy is byte-identical to the source image.
const sourceHash = createHash("sha256").update(bytes).digest("hex");
const copiedHash = createHash("sha256").update(readFileSync(DEST)).digest("hex");
if (sourceHash !== copiedHash) {
  fail(`output hash mismatch: source ${sourceHash} != copy ${copiedHash}`);
}

const copied = statSync(DEST);
console.log(`wrote ${DEST} (${copied.size} bytes, ${width}x${height}, sha256 ${copiedHash})`);
