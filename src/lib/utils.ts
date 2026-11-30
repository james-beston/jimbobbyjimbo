import fs from 'fs';
import path from 'path';

export function getPostSlugs() {
  const dir = path.join(process.cwd(), 'src', 'markdown', 'articles');
  const files = fs.readdirSync(dir).filter((file) => path.extname(file) === '.mdx');
  const data = files.map((file) => {
    const slug = path.basename(file, path.extname(file));
    return slug;
  });
  console.log('File data: ', data);
  return data;
}
