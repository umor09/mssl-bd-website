// Packs dist/ into a zip with its files at the top level, ready to extract in public_html.
// Usage: node scripts/zip.mjs <name>.zip
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { crc32, deflateRawSync } from 'node:zlib'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const target = join(root, process.argv[2])

const now = new Date()
const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)
const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()

const body = []
const index = []
let offset = 0
const found = await readdir(dist, { recursive: true, withFileTypes: true })
const files = found.filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name)).sort()
for (const file of files) {
  const data = await readFile(file)
  const packed = deflateRawSync(data, { level: 9 })
  const name = Buffer.from(relative(dist, file).split(sep).join('/'))
  // The fields shared by the entry itself and by the index at the end of the zip.
  const about = Buffer.alloc(26)
  about.writeUInt16LE(20, 0) // zip version needed
  about.writeUInt16LE(0x800, 2) // names are UTF-8
  about.writeUInt16LE(8, 4) // deflate
  about.writeUInt16LE(time, 6)
  about.writeUInt16LE(date, 8)
  about.writeUInt32LE(crc32(data), 10)
  about.writeUInt32LE(packed.length, 14)
  about.writeUInt32LE(data.length, 18)
  about.writeUInt16LE(name.length, 22)
  body.push(Buffer.from('PK\x03\x04', 'latin1'), about, name, packed)

  const rest = Buffer.alloc(14)
  rest.writeUInt32LE((0o100644 << 16) >>> 0, 6) // readable by the web server
  rest.writeUInt32LE(offset, 10)
  index.push(Buffer.from('PK\x01\x02\x14\x03', 'latin1'), about, rest, name)
  offset += 30 + name.length + packed.length
}
const list = Buffer.concat(index)
const end = Buffer.alloc(22)
end.write('PK\x05\x06', 0, 'latin1')
end.writeUInt16LE(files.length, 8)
end.writeUInt16LE(files.length, 10)
end.writeUInt32LE(list.length, 12)
end.writeUInt32LE(offset, 16)
const zip = Buffer.concat([...body, list, end])
await writeFile(target, zip)
console.log(`${target}: ${files.length} files, ${(zip.length / 1e6).toFixed(1)} MB`)
