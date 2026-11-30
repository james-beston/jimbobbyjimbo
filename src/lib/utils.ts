import fs from 'fs';
import path from 'path';

export function getPostSlugs() {
  const dir = path.join(process.cwd(), 'src', 'markdown', 'articles');
  const files = fs.readdirSync(dir);
  const data = files.map((file) => {
    const slug = path.basename(file);
    return slug;
  });
  return data;
}
