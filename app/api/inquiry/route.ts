import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

// 询盘接收 — 存到本地 JSON 文件（阶段 1 简化版，阶段 2 接入 Hermes）
// 阶段 2: 同步到 Hermes 私有化系统 + 自动邮件回执 + AI 分层
import { promises as fs } from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), '.inquiries');

async function ensureDir() {
  try { await fs.mkdir(DATA_DIR, { recursive: true }); } catch {}
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { kind, locale, ...fields } = body;

    // 简单校验
    if (!kind || !['raw-material', 'fabric', 'oem'].includes(kind)) {
      return NextResponse.json({ ok: false, error: 'invalid kind' }, { status: 400 });
    }
    if (!fields.company || !fields.email || !fields.country) {
      return NextResponse.json({ ok: false, error: 'missing required fields' }, { status: 400 });
    }

    // 持久化到本地
    await ensureDir();
    const record = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      kind, locale, ...fields,
      ts: new Date().toISOString(),
      ip: req.headers.get('x-forwarded-for') || 'unknown',
      ua: req.headers.get('user-agent') || '',
    };
    const filename = `${record.kind}-${record.id}.json`;
    await fs.writeFile(path.join(DATA_DIR, filename), JSON.stringify(record, null, 2));

    console.log('[INQUIRY]', JSON.stringify(record));

    // 阶段 2: 这里会：
    // 1) 推送销售邮件 (sales@erdosdx.com)
    // 2) 自动回执给客户邮箱
    // 3) 同步 Hermes 私有化 (POST http://localhost:8765/inquiries)
    // 4) 触发 AI 智能体分层

    return NextResponse.json({ ok: true, id: record.id });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e.message }, { status: 500 });
  }
}