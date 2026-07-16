const fs = require('fs');
const path = require('path');

function styleText(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // Add modern gold gradient to Kiaan Technology headers and titles
  const gradientClasses = "bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-600 bg-clip-text text-transparent drop-shadow-sm";

  // Replace text color classes with gradient for Kiaan Technology
  content = content.replace(/className="([^"]*)text-\[#2a2a2a\]([^"]*)">Kiaan Technology</g, `className="$1 ${gradientClasses} $2">Kiaan Technology<`);
  content = content.replace(/className="([^"]*)text-slate-800([^"]*)">Kiaan Technology</g, `className="$1 ${gradientClasses} $2">Kiaan Technology<`);
  
  // For h1 tags that don't have explicit text color but contain Kiaan Technology
  content = content.replace(/<h1 className="([^"]*)">Kiaan Technology<\/h1>/g, function(match, p1) {
    if (p1.includes('bg-clip-text')) return match; // already applied
    return `<h1 className="${p1} ${gradientClasses}">Kiaan Technology</h1>`;
  });

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Styled: ${filePath}`);
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory() && file !== 'node_modules') {
      walkDir(fullPath);
    } else if (stat.isFile() && /\.(jsx?)$/.test(file)) {
      styleText(fullPath);
    }
  }
}

walkDir(path.join(__dirname, 'src'));
console.log('Styling complete.');
