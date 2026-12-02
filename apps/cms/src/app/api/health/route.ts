import { NextResponse } from 'next/server';

export function GET() {
  return NextResponse.json({
    ok: true,
    service: 'app-picks-cms',
    deployEnv: process.env.DEPLOY_ENV || 'sealos',
    timestamp: new Date().toISOString(),
  });
}
