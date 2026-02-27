import { NextResponse } from 'next/server';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { getPods } = require('../../../lib/pods');

export async function GET() {
  const pods = getPods();
  return NextResponse.json({ count: pods.length, pods });
}
