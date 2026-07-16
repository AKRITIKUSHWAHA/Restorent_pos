const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  content = content.replace(/\/1000464407-removebg-preview\.png/g, '/kiaan-logo.png');
  content = content.replace(/\/logo\.png/g, '/kiaan-logo.png');
  content = content.replace(/Gila House/g, 'Kiaan Technology');
  
  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated: ${filePath}`);
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      walkDir(fullPath);
    } else if (stat.isFile() && /\.(jsx?|html)$/.test(file)) {
      replaceInFile(fullPath);
    }
  }
}

replaceInFile(path.join(__dirname, 'index.html'));
walkDir(path.join(__dirname, 'src'));
console.log('Replacement complete.');
