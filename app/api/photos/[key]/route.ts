import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { dataDir } from '../../../storage';
export async function GET(_: Request, { params }: { params: Promise<{key: string}> }) {
  const { key } = await params;
  if (!/^[a-f0-9-]+\.(jpg|png|webp)$/.test(key)) return new Response(null, {status:404});
  try {
    const photo = await readFile(join(dataDir, 'photos', key));
    return new Response(new Uint8Array(photo), {headers:{
      'Content-Type': key.endsWith('.jpg') ? 'image/jpeg' : 'image/' + key.split('.')[1],
      'Cache-Control':'public, max-age=86400', 'X-Content-Type-Options':'nosniff'
    }});
  } catch { return new Response(null, {status:404}); }
}
