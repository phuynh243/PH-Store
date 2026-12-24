const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const root = path.resolve(__dirname, '..');
const dir = path.join(root, 'content/products');
const output = path.join(root, 'public/products.json');
function imageUrl(value) {
  if (!value || typeof value !== 'string') return '';
  if (/^https?:\/\//i.test(value)) return value;
  const clean = value.replace(/^\/+/, '');
  return './' + (clean.startsWith('public/') ? clean : 'public/' + clean);
}
try {
  const products = fs.readdirSync(dir).filter(f => f.endsWith('.md')).map(file => {
    const {data, content} = matter(fs.readFileSync(path.join(dir,file),'utf8'));
    if (data.brand !== 'Apple' || data.category !== 'iPhone cũ' || data.hidden === true) return null;
    const images = [data.image, ...(Array.isArray(data.images) ? data.images : []).map(x => typeof x === 'string' ? x : x?.image)].map(imageUrl).filter(Boolean);
    const price = Number(data.price);
    if (!Number.isFinite(price) || price < 0) throw new Error('Invalid price: ' + file);
    const date = fs.statSync(path.join(dir,file)).mtime.toISOString();
    return {id:path.basename(file,'.md'), name:data.title, name_lower:String(data.title).toLowerCase(), price, description:content.trim(), category:data.category, subcategory:data.subcategory, brand:data.brand, storage:String(data.storage || ''), color:String(data.color || ''), battery:data.battery ?? null, condition:String(data.condition || ''), in_stock:data.in_stock === true, imageUrls:[...new Set(images)], videoUrl:'', videoLink:'', createdAt:data.createdAt || date, updatedAt:data.updatedAt || date};
  }).filter(Boolean).sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));
  fs.mkdirSync(path.dirname(output),{recursive:true});
  fs.writeFileSync(output,JSON.stringify(products,null,2));
  console.log(`Built ${products.length} PH Store products: ${output}`);
} catch(error) { console.error(error); process.exitCode=1; }
