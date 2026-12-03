// One entry per app. `en` / `th` hold the text for each language.
export const apps = [
  {
    id: 'tern', name: 'Tern', stack: 'Swift · WebKit', tag: 'browser',
    en: { kind: 'Web browser', like: 'Edge, lighter', tagline: 'A light native browser with vertical tabs, recording, passwords + 2FA, and Claude built in.',
      points: ['Edge-style vertical tabs and favorites', 'Screenshots and screen recording built in', 'Password vault with authenticator codes', 'Claude agent + MCP server to drive the browser'] },
    th: { kind: 'เบราว์เซอร์', like: 'แบบ Edge แต่เบากว่า', tagline: 'เบราว์เซอร์ Mac ที่ใช้ WebKit มีแท็บแนวตั้ง อัดหน้าจอได้ เก็บรหัสผ่านและรหัส 2FA และมี Claude ในตัว',
      points: ['แท็บแนวตั้งและ favorites แบบ Edge', 'จับภาพและอัดวิดีโอหน้าจอในตัว', 'ตู้เก็บรหัสผ่านพร้อมรหัส 2FA', 'ให้ Claude ใช้เบราว์เซอร์แทนได้ผ่าน agent และ MCP'] },
  },
  {
    id: 'kestrel', name: 'Kestrel', stack: 'Electron · Monaco', tag: 'code',
    en: { kind: 'Code editor', like: 'Cursor / VS Code', tagline: 'A fast AI code editor. Bring your own keys for any model, with Claude Code built in.',
      points: ['Chat with Apply-to-diff, and ⌘K inline edits', 'Claude Code panel and terminal, same as the VS Code extension', 'API keys for 10 providers, kept in the Keychain', 'Works with a Claude Pro/Max login, no API key needed'] },
    th: { kind: 'โปรแกรมเขียนโค้ด', like: 'แบบ Cursor / VS Code', tagline: 'โปรแกรมเขียนโค้ดพร้อม AI ใช้ API key ของตัวเองได้ทุกค่าย และมี Claude Code ติดมาในตัว',
      points: ['แชตกับ AI แล้วกด Apply ดู diff ก่อนรับ และแก้ตรงจุดด้วย ⌘K', 'แผง Claude Code และ terminal แบบเดียวกับ extension ของ VS Code', 'ใส่ API key ได้ 10 ค่าย เก็บใน Keychain', 'ไม่มี API key ก็ใช้ login Claude Pro/Max ได้'] },
  },
  {
    id: 'branchlight', name: 'Branchlight', stack: 'Electron · git', tag: 'git',
    en: { kind: 'Git client', like: 'Fork + GitKraken', tagline: 'As light as Fork, as pretty as GitKraken.',
      points: ['Colourful commit graph with branch and tag labels', 'Stage line by line, unified and split diffs', 'Conflict helper with Ours / Theirs', '⌘K to switch branch or run any command'] },
    th: { kind: 'โปรแกรม Git', like: 'เบาแบบ Fork สวยแบบ GitKraken', tagline: 'โปรแกรม Git แบบมีหน้าตาที่เบาและเร็วแบบ Fork แต่สวยแบบ GitKraken',
      points: ['กราฟ commit หลากสี มีป้าย branch และ tag', 'stage ได้ทีละบรรทัด ดู diff ได้ทั้งแบบรวมและแบบแยก', 'แก้ conflict ง่าย เลือก Ours / Theirs ได้', 'กด ⌘K สลับ branch หรือสั่งคำสั่งอะไรก็ได้'] },
  },
  {
    id: 'pelican', name: 'Pelican', stack: 'Electron', tag: 'database',
    en: { kind: 'Database client', like: 'DBeaver, lighter', tagline: 'A modern database client for PostgreSQL, MySQL, SQLite, MongoDB and Db2.',
      points: ['Edit rows in place, filter, and see query plans', 'Dump a whole database, a schema or single tables', 'Copy data between databases', 'MCP server for AI, with per-table permissions'] },
    th: { kind: 'โปรแกรมจัดการฐานข้อมูล', like: 'แบบ DBeaver แต่เบากว่า', tagline: 'จัดการฐานข้อมูล PostgreSQL, MySQL, SQLite, MongoDB และ Db2 หน้าตาทันสมัยและเร็วกว่า',
      points: ['แก้ข้อมูลในตารางได้เลย กรองได้ และดู query plan ได้', 'dump ทั้ง database, เฉพาะ schema หรือเฉพาะตาราง', 'ย้ายข้อมูลข้ามฐานข้อมูลได้', 'มี MCP ให้ AI ใช้ และกำหนดสิทธิ์รายตารางได้'] },
  },
  {
    id: 'mynah', name: 'Mynah', stack: 'Electron', tag: 'api',
    en: { kind: 'API client', like: 'Postman / Bruno', tagline: 'A local API client with an MCP server, so your AI can build collections, tests and environments.',
      points: ['26 MCP tools: AI builds, runs and fixes your collections', 'No-code asserts or Postman-style pm.test() scripts', 'Collection runner with chained variables', 'Import curl, Postman and OpenAPI'] },
    th: { kind: 'API client', like: 'แบบ Postman / Bruno', tagline: 'API client ในเครื่องที่มี MCP ในตัว ให้ AI สร้าง collection เขียนเทสต์ และจัดการ environment ให้ได้',
      points: ['MCP 26 tools ให้ AI สร้าง รัน และแก้ collection', 'เทสต์ได้ทั้งแบบไม่ต้องเขียนโค้ด และแบบ pm.test() ของ Postman', 'รันทั้ง collection และส่งค่าต่อระหว่าง request', 'import curl, Postman และ OpenAPI ได้'] },
  },
  {
    id: 'halcyon', name: 'Halcyon', stack: 'Electron · Azure CLI', tag: 'cloud',
    en: { kind: 'Azure explorer', like: 'Azure Portal, calmer', tagline: 'A calm, fast Azure explorer: Blob Storage, Key Vault, AI Foundry, PostgreSQL, Redis, KQL and costs.',
      points: ['Blob Storage that works like Finder', 'Key Vault secrets fetched only when you ask', 'Daily costs by service against your budget', '⌘K to jump to any resource, plus MCP for AI'] },
    th: { kind: 'โปรแกรมดู Azure', like: 'แทน Azure Portal', tagline: 'ใช้งาน Azure ได้เร็วกว่า Portal เห็นทุก resource ในที่เดียว ทั้ง Blob, Key Vault, AI Foundry, PostgreSQL, Redis, KQL และค่าใช้จ่าย',
      points: ['ใช้ Blob Storage ได้เหมือน Finder', 'ดึงค่า secret ใน Key Vault เฉพาะตอนกดดู', 'ดูค่าใช้จ่ายรายวันแยกตามบริการเทียบกับ budget', 'กด ⌘K ไปที่ resource ไหนก็ได้ และมี MCP ให้ AI'] },
  },
  {
    id: 'magpie', name: 'Magpie', stack: 'Electron · TipTap', tag: 'notes',
    en: { kind: 'Notes + vault', like: 'Apple Notes + 1Password', tagline: 'Rich notes and an encrypted password vault. Local-first and offline.',
      points: ['Rich text, tables, images and Markdown', 'Slash commands for quick blocks', 'Encrypted vault with your own item types', 'Password generator'] },
    th: { kind: 'โน้ต + ตู้เซฟรหัสผ่าน', like: 'แบบ Apple Notes', tagline: 'จดโน้ตแบบจัดรูปแบบได้ พร้อมตู้เซฟรหัสผ่านที่เข้ารหัส ทำงานในเครื่องโดยไม่ต้องต่อเน็ต',
      points: ['จัดรูปแบบข้อความ ใส่ตาราง รูป และ Markdown ได้', 'พิมพ์ / เพื่อแทรกบล็อกได้เร็ว', 'ตู้เซฟเข้ารหัส สร้างประเภทข้อมูลเองได้', 'มีตัวสุ่มรหัสผ่าน'] },
  },
  {
    id: 'lyrebird', name: 'Lyrebird', stack: 'Rust · Tauri', tag: 'android',
    en: { kind: 'Android emulator', like: 'Genymotion, lighter', tagline: 'A light Android emulator shaped like an iPhone 13 Pro, with an MCP server for AI.',
      points: ['12 MB app, about 120 MB of RAM', '60+ fps screen, Quick Boot in about 15 s', 'Drop an .apk to install, type in Thai', 'MCP lets Claude tap, type and read the screen'] },
    th: { kind: 'Android emulator', like: 'แบบ Genymotion แต่เบากว่า', tagline: 'โปรแกรมจำลองมือถือ Android ขนาดจอเท่า iPhone 13 Pro เบา เร็ว และมี MCP ให้ AI ใช้',
      points: ['ตัวแอพ 12 MB ใช้ RAM ประมาณ 120 MB', 'ภาพลื่น 60+ fps เปิดครั้งต่อไปใช้ประมาณ 15 วินาที', 'ลากไฟล์ .apk มาวางเพื่อติดตั้ง พิมพ์ไทยได้', 'Claude แตะ พิมพ์ และอ่านหน้าจอได้ผ่าน MCP'] },
  },
];
