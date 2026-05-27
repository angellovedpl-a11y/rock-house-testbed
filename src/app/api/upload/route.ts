import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get('file') as File;
  const url = formData.get('url') as string;

  if (url) {
    const response = await fetch(url);
    const data = await response.text();
    return NextResponse.json({ data });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadPath = path.join(process.cwd(), 'public/uploads', file.name);
  await writeFile(uploadPath, buffer);

  return NextResponse.json({ path: `/uploads/${file.name}` });
}
