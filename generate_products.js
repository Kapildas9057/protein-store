const fs = require('fs');
const path = require('path');

const shopDir = path.join(__dirname, 'public', 'assets', 'shop');
let products = [];
let idCounter = 1;

function getPriceForCategory(category) {
  const cat = category.toLowerCase();
  if (cat.includes('whey') || cat.includes('isolate')) return 2499;
  if (cat.includes('mass gainer')) return 3500;
  if (cat.includes('pre workout')) return 1299;
  if (cat.includes('fat burner') || cat.includes('far buner')) return 1899;
  if (cat.includes('creatine') || cat.includes('glutamine')) return 899;
  if (cat.includes('shakar') || cat.includes('shaker')) return 399;
  if (cat.includes('alpino')) return 349;
  if (cat.includes('fish oil') || cat.includes('vitamin')) return 1199;
  
  if (cat.includes('glove')) return 1200;
  if (cat.includes('bag')) return 2500;
  if (cat.includes('belt')) return 999;
  if (cat.includes('dumbbell') || cat.includes('plate') || cat.includes('weight')) return 4500;
  if (cat.includes('mat')) return 899;
  if (cat.includes('pull up') || cat.includes('push up')) return 1499;
  if (cat.includes('roller')) return 650;
  if (cat.includes('rope')) return 1800;
  if (cat.includes('tube') || cat.includes('band')) return 450;
  if (cat.includes('t shirt') || cat.includes('pant') || cat.includes('inner') || cat.includes('trunk')) return 799;
  if (cat.includes('rod') || cat.includes('barbell')) return 3200;
  if (cat.includes('machine') || cat.includes('meachine')) return 15000;
  if (cat.includes('handle')) return 850;
  if (cat.includes('cycle')) return 550;
  if (cat.includes('oil') || cat.includes('spray')) return 300;
  if (cat.includes('menpstic') || cat.includes('stick')) return 400;
  if (cat.includes('ball')) return 950;
  
  return 999; // default fallback
}

function getCategoryDisplay(category) {
  const cat = category.toLowerCase();
  if (cat.includes('whey') || cat.includes('protein') || cat.includes('gainer')) return 'Protein & Gainers';
  if (cat.includes('pre workout') || cat.includes('creatine') || cat.includes('buner')) return 'Performance Supplements';
  if (cat.includes('vitamin') || cat.includes('fish oil') || cat.includes('alpino')) return 'Health & Nutrition';
  if (cat.includes('shakar') || cat.includes('shaker') || cat.includes('bag') || cat.includes('oil')) return 'Accessories';
  if (cat.includes('shirt') || cat.includes('pant') || cat.includes('inner') || cat.includes('trunk')) return 'Apparel';
  return 'Gym Equipment & Gear';
}

function processDirectory(dir, basePath = '') {
  const folderName = path.basename(dir);
  const lowerName = folderName.toLowerCase();
  
  // Skip non-product or bill/receipt folders
  if (
    lowerName.includes('resend') || 
    lowerName.includes('alpino') || 
    lowerName.includes('quick sale') ||
    lowerName.includes('bill')
  ) {
    return;
  }

  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      processDirectory(fullPath, path.join(basePath, file));
    } else {
      if (['.jpg', '.jpeg', '.png', '.webp', '.mp4'].includes(path.extname(file).toLowerCase())) {
        const productName = folderName.charAt(0).toUpperCase() + folderName.slice(1);
        const price = getPriceForCategory(folderName);
        const category = getCategoryDisplay(folderName);
        
        let imagePath = fullPath.substring(fullPath.indexOf('public') + 6);
        imagePath = imagePath.replace(/\\/g, '/'); 
        
        products.push({
          id: `p${idCounter++}`,
          name: productName,
          price: price,
          image: imagePath,
          category: category,
          description: "High-quality " + productName + " designed for your fitness journey. Grab yours today.",
        });
      }
    }
  }
}

const shop1 = path.join(shopDir, '1');
const shop2 = path.join(shopDir, '2');

if (fs.existsSync(shop1)) processDirectory(shop1);
if (fs.existsSync(shop2)) processDirectory(shop2);

const outputContent = "export interface Product {\n" +
  "  id: string;\n" +
  "  name: string;\n" +
  "  price: number;\n" +
  "  image: string;\n" +
  "  category: string;\n" +
  "  description: string;\n" +
  "}\n\n" +
  "export const products: Product[] = " + JSON.stringify(products, null, 2) + ";\n";

fs.writeFileSync(path.join(__dirname, 'src', 'data', 'products.ts'), outputContent);
console.log("Successfully generated " + products.length + " products.");
