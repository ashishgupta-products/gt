import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session || (session.role !== 'CREATOR' && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized: Creator access required' }, { status: 401 });
    }

    const contentType = req.headers.get('content-type') || '';
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // 1. JSON payload with base64 data URL (e.g. from clipboard paste)
    if (contentType.includes('application/json')) {
      const { dataUrl, filename: userFilename } = await req.json();
      if (!dataUrl || typeof dataUrl !== 'string') {
        return NextResponse.json({ error: 'Missing dataUrl in request body' }, { status: 400 });
      }

      const match = dataUrl.match(/^data:image\/([a-zA-Z0-9\+\-\.]+);base64,(.+)$/);
      if (!match) {
        return NextResponse.json({ error: 'Invalid image dataUrl format' }, { status: 400 });
      }

      let ext = match[1].toLowerCase();
      if (ext === 'jpeg') ext = 'jpg';
      if (ext === 'svg+xml') ext = 'svg';

      const base64Data = match[2];
      const buffer = Buffer.from(base64Data, 'base64');
      const uniqueName = `img_${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${ext}`;
      const filePath = path.join(uploadsDir, uniqueName);

      fs.writeFileSync(filePath, buffer);

      return NextResponse.json({
        success: true,
        url: `/uploads/${uniqueName}`,
        filename: userFilename || uniqueName,
      });
    }

    // 2. Multipart form data (file picker)
    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      const file = formData.get('image') as File | null;

      if (!file) {
        return NextResponse.json({ error: 'No image file uploaded' }, { status: 400 });
      }

      const ext = path.extname(file.name) || '.png';
      const uniqueName = `img_${Date.now()}_${Math.random().toString(36).substring(2, 8)}${ext}`;
      const filePath = path.join(uploadsDir, uniqueName);

      const arrayBuffer = await file.arrayBuffer();
      fs.writeFileSync(filePath, Buffer.from(arrayBuffer));

      return NextResponse.json({
        success: true,
        url: `/uploads/${uniqueName}`,
        filename: file.name,
      });
    }

    return NextResponse.json({ error: 'Unsupported Content-Type' }, { status: 400 });
  } catch (error: unknown) {
    console.error('Image upload error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to save image' },
      { status: 500 }
    );
  }
}
