// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = await getDb();
    await db.run(sql`SELECT 1`);
    return NextResponse.json({ ok: true, db: true, ts: Date.now() });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
