# 📝 Demo App - Quick Start Guide

## 🎯 What Is This?

A complete, ready-to-run React demo application that shows how to integrate the [AP1 Content Editor](../ap1-content-editor) module.

## ⚡ Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd demo-content-editor-app
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Browser opens automatically to `http://localhost:5173` 🎉

**That's it!** You're now seeing the module in action.

## 📖 What You'll See

### Page 1: Basic Editor ✨
- Full-featured rich text editor
- All formatting options (bold, italic, lists, tables, etc.)
- Floating block toolbar with drag handles
- Save functionality
- Word/character counting

### Page 2: Reusable Blocks ⭐
- Save content snippets as reusable blocks
- Search and manage blocks
- Demonstrates reusable blocks feature
- Shows localStorage persistence

### Page 3: Split View 📖
- Rich editor mode
- Markdown source editor
- HTML source editor
- Live preview
- Mode switching with format conversion

## 🛠️ Project Structure

```
demo-content-editor-app/
├── src/
│   ├── App.tsx              ← Main navigation & pages
│   ├── App.css              ← All styling (1000+ lines)
│   ├── pages/               ← Three demo pages
│   │   ├── BasicDemo.tsx     ← Editor showcase
│   │   ├── AdvancedDemo.tsx  ← Reusable blocks
│   │   └── SplitViewDemo.tsx ← Source toggle
│   ├── main.tsx             ← React entry
│   └── index.css            ← Global reset
├── index.html               ← HTML template
├── package.json             ← Dependencies & scripts
├── vite.config.ts           ← Build config
└── README.md                ← Full docs
```

## 💻 How It Uses the Module

### 1. Import Editor
```tsx
import { Editor } from '@ap1/content-editor';
import '@ap1/content-editor/styles';
```

### 2. Use Component
```tsx
<Editor 
  content={html}
  onChange={(newHtml) => setHtml(newHtml)}
  placeholder="Start typing..."
/>
```

### 3. Access Advanced Features
```tsx
import { useReusableBlocks, htmlToMarkdown } from '@ap1/content-editor';

// Use reusable blocks
const { blocks, addBlock } = useReusableBlocks();

// Convert formats
const markdown = htmlToMarkdown(html);
```

## 📚 Documentation Files

- **README.md** - Full documentation with examples
- **SETUP_INSTRUCTIONS.md** - Detailed setup troubleshooting
- **This file** - Quick start guide

## 🎨 Customization

### Change Colors
Edit `src/App.css`:
```css
.app-header {
  background: linear-gradient(135deg, #YOUR_COLOR 0%, #YOUR_COLOR2 100%);
}
```

### Add New Demo
1. Create file in `src/pages/MyDemo.tsx`
2. Add to navigation in `App.tsx`
3. Add button and route

### Modify Editor
Edit `src/pages/BasicDemo.tsx` (or any page component) to customize the editor.

## 🚀 Build for Production

```bash
npm run build          # Create optimized dist/ folder
npm run preview        # Test production build locally
```

## ⚠️ Common Issues

| Issue | Solution |
|-------|----------|
| Port in use | `npm run dev -- --port 5174` |
| Module not found | Rebuild: `cd ../ap1-content-editor && npm run build` |
| Styles missing | Clear browser cache (Ctrl+Shift+Del) |
| No reusable blocks saving | Check localStorage in DevTools |

See **SETUP_INSTRUCTIONS.md** for more troubleshooting.

## 📂 Using Local Module

The demo is configured to use the local module from `../ap1-content-editor/`:

```json
"dependencies": {
  "@ap1/content-editor": "file:../ap1-content-editor"
}
```

Changes to the module are reflected immediately in the demo (after rebuild).

## 🔗 Key Integration Examples

### Basic Usage
```tsx
function Editor() {
  const [content, setContent] = useState('');
  
  return (
    <Editor 
      onChange={setContent}
      placeholder="Start typing..."
    />
  );
}
```

### With Database
```tsx
const handleSave = async () => {
  await fetch('/api/content', {
    method: 'POST',
    body: JSON.stringify({ html: content }),
  });
};
```

### With Reusable Blocks
```tsx
const { blocks, addBlock } = useReusableBlocks();

const saveBlock = () => {
  addBlock('My Block', nodeData);
};
```

### Format Conversion
```tsx
import { htmlToMarkdown, markdownToHtml } from '@ap1/content-editor';

const md = htmlToMarkdown(html);
const html2 = markdownToHtml(md);
```

## 📊 Performance

- **Bundle size**: ~200KB (with all Tiptap extensions)
- **Load time**: <1 second (dev server)
- **Editor response**: Near-instant (optimized ProseMirror)
- **Mobile**: Fully responsive

## 🧪 Testing Tips

1. **Try drag & drop**: Click the ⋮⋮ dot and drag blocks
2. **Click toolbar icons**: See what each button does
3. **Save blocks**: Click ⭐ to save reusable blocks
4. **Switch modes**: Toggle between Rich/Markdown/HTML
5. **Refresh page**: Observe blocks persist from localStorage

## 🎓 Learning Resources

- [Full README](README.md) - Complete documentation
- [Setup Guide](SETUP_INSTRUCTIONS.md) - Troubleshooting
- [Module Docs](../ap1-content-editor/README.md) - Module features
- [Integration Guide](../ap1-content-editor/INTEGRATION_GUIDE.md) - Integration patterns
- [Tiptap Docs](https://www.tiptap.dev/) - Editor framework

## ✨ Next Steps

1. ✅ Run the demo
2. ✅ Explore all three pages
3. ✅ Test features (drag, save, mode toggle)
4. ✅ Read the module documentation
5. ✅ Adapt the module for your project
6. ✅ Deploy to production

## 🚀 Ready to Integrate?

Copy patterns from this demo to integrate the module into your backoffice app!

---

**Questions?** Check the full [README.md](README.md) or the [module documentation](../ap1-content-editor/README.md).

**Happy hacking!** 🎉
