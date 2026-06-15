import fs from 'fs/promises';
import { NextResponse } from 'next/server';
import path from 'path';

export async function GET() {
    const file = await fs.readFile(path.join(process.cwd(), 'public', 'Data', 'steps.json'), 'utf-8');
    return NextResponse.json(JSON.parse(file));
}


