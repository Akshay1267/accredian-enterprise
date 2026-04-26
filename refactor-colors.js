const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

const colorMap = {
  // text darks
  '#0F172A': 'var(--text-dark)',
  '#1E293B': 'var(--text-dark)', // sometimes used as bg, but mostly text if hardcoded
  '#334155': 'var(--text-body)',
  '#475569': 'var(--text-muted)',
  '#64748B': 'var(--text-muted)',
  // backgrounds
  '#F8FAFC': 'var(--bg-light)',
  '#F1F5F9': 'var(--border-light)',
  '#E2E8F0': 'var(--border-light)',
  'white': 'var(--bg-white)',
  '#ffffff': 'var(--bg-white)',
  '#FFFFFF': 'var(--bg-white)',
  '#F0F7FF': 'var(--bg-blue-subtle)',
  '#EBF5FF': 'var(--bg-blue-card)',
};

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // We only want to replace them if they are inside style strings or objects.
  // A simple global replace is usually fine for these specific hexes since they only represent colors.
  
  // Custom manual overrides for background colors vs text colors:
  // "white" is tricky because it might be a text color on a dark section (like Testimonials hero).
  // In `Testimonials.jsx`, there's a dark background already `linear-gradient(135deg, #0F172A...`
  // We shouldn't blindly replace "white" to "var(--bg-white)" everywhere, especially if color: "white" is used in dark sections.
  
  // Safe replacements using Regex:
  content = content.replace(/color:\s*["']#(0F172A|1E293B|334155|475569|64748B)["']/gi, (match, hex) => {
    hex = '#' + hex.toUpperCase();
    if (hex === '#0F172A' || hex === '#1E293B') return 'color: "var(--text-dark)"';
    if (hex === '#334155') return 'color: "var(--text-body)"';
    return 'color: "var(--text-muted)"';
  });

  content = content.replace(/background:\s*["']#(F8FAFC|ffffff|FFFFFF|F0F7FF|EBF5FF)["']/g, (match, hex) => {
    hex = '#' + hex.toUpperCase();
    if (hex === '#F8FAFC') return 'background: "var(--bg-light)"';
    if (hex === '#FFFFFF') return 'background: "var(--bg-white)"';
    if (hex === '#F0F7FF') return 'background: "var(--bg-blue-subtle)"';
    return 'background: "var(--bg-blue-card)"';
  });

  content = content.replace(/background:\s*["']white["']/g, 'background: "var(--bg-white)"');
  content = content.replace(/backgroundColor:\s*["']white["']/g, 'backgroundColor: "var(--bg-white)"');
  
  content = content.replace(/border(Bottom|Top|Left|Right)?:\s*["']1px solid #(F1F5F9|E2E8F0)["']/g, (match, pos, hex) => {
    return 'border' + (pos || '') + ': "1px solid var(--border-light)"';
  });

  content = content.replace(/color:\s*["']#475569["']/g, 'color: "var(--text-muted)"');
  content = content.replace(/color:\s*["']#64748B["']/g, 'color: "var(--text-muted)"');

  // Some components might have `color: "#0F172A"`
  content = content.replace(/color:\s*["']#0F172A["']/gi, 'color: "var(--text-dark)"');
  content = content.replace(/color:\s*["']#334155["']/gi, 'color: "var(--text-body)"');
  
  // Hero section background
  content = content.replace(/background: "linear-gradient\(180deg, #F8FAFC 0%, #F0F7FF 100%\)"/g, 'background: "linear-gradient(180deg, var(--bg-light) 0%, var(--bg-blue-subtle) 100%)"');
  
  // Update Tailwind classes like bg-white or text-slate-xxx
  content = content.replace(/className=(["'].*?)bg-white(.*?["'])/g, 'className=$1bg-[var(--bg-white)]$2');
  content = content.replace(/className=(["'].*?)bg-slate-50(.*?["'])/g, 'className=$1bg-[var(--bg-light)]$2');

  fs.writeFileSync(filePath, content, 'utf8');
});

console.log("Colors successfully mapped to CSS variables.");
