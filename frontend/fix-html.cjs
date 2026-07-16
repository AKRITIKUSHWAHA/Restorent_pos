const fs = require('fs');
const path = require('path');

const modernText = '<span className="bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-600 bg-clip-text text-transparent drop-shadow-sm font-black tracking-tight">Kiaan Technology</span>';

function replaceGilaHTML(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  content = content.replace(/Gila\s*<span className="text-primary[^"]*">\s*House\s*<\/span>/gi, modernText);
  content = content.replace(/Gila\s*<span className="text-landing-primary[^"]*">\s*House\s*<\/span>/gi, modernText);
  
  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated HTML: ${filePath}`);
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory() && file !== 'node_modules' && file !== '.git') {
      walkDir(fullPath);
    } else if (stat.isFile() && /\.(jsx?)$/.test(file)) {
      replaceGilaHTML(fullPath);
    }
  }
}

walkDir(path.join(__dirname, 'src'));
console.log('Done fixing HTML tags.');
