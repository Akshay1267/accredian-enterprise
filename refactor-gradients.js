const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Fix Hero gradient
  content = content.replace(
    /background:\s*["']linear-gradient\(135deg, #F0F7FF 0%, #E8F0FE 30%, #FFFFFF 70%, #F0F4FF 100%\)["']/,
    'background: "linear-gradient(135deg, var(--bg-blue-subtle) 0%, var(--bg-light) 30%, var(--bg-white) 70%, var(--bg-blue-subtle) 100%)"'
  );

  // Fix AccredianEdge gradient
  content = content.replace(
    /background:\s*["']linear-gradient\(180deg, #F0F7FF 0%, #FFFFFF 100%\)["']/,
    'background: "linear-gradient(180deg, var(--bg-blue-subtle) 0%, var(--bg-light) 100%)"'
  );

  // Fix DeliveryProcess gradient
  content = content.replace(
    /background:\s*["']linear-gradient\(180deg, #F0F7FF 0%, #F8FAFC 100%\)["']/,
    'background: "linear-gradient(180deg, var(--bg-blue-subtle) 0%, var(--bg-light) 100%)"'
  );
  
  // Fix WhoShouldJoin and ProgramCategories small gradients
  content = content.replace(/#EBF5FF/ig, 'var(--bg-blue-card)');
  content = content.replace(/#DBEAFE/ig, 'var(--bg-blue-card)');
  content = content.replace(/#F0F7FF/ig, 'var(--bg-blue-subtle)');

  fs.writeFileSync(filePath, content, 'utf8');
});

console.log("Fixed gradient backgrounds.");
