# 🚀 Setup Instructions - Demo App

Quick setup guide to get the demo app running.

## Prerequisites

Ensure you have:
- **Node.js 16+** - [Download here](https://nodejs.org/)
- **npm** or **yarn** - Ships with Node.js
- **Git** (optional, for version control)

Check your versions:
```bash
node --version    # Should be v16 or higher
npm --version     # Should be v7 or higher
```

## 1️⃣ Install Dependencies

```bash
cd demo-content-editor-app
npm install
```

This installs:
- React & React DOM
- Vite (build tool)
- TypeScript
- @ap1/content-editor (from local path)
- All required Tiptap extensions

⏱️ **Time:** ~2-3 minutes (varies by connection)

## 2️⃣ Start Development Server

```bash
npm run dev
```

Expected output:
```
  VITE v5.0.0  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Press q to quit
```

✅ Browser should automatically open to `http://localhost:5173`

## 3️⃣ Explore the Demo

Navigate through three demo pages:

### **Basic Editor** ✨
- See the editor in action
- Try formatting text
- Save content
- View word/character count

### **Reusable Blocks** ⭐
- Create reusable content blocks
- Search and manage saved blocks
- See localStorage persistence

### **Split View** 📖
- Edit in multiple modes (Rich/Markdown/HTML)
- See live conversion between formats
- Preview rendered content

## 🛑 Stopping the Server

Press `q` in the terminal or `Ctrl+C`

## 🔧 Troubleshooting

### Issue: "Port 5173 already in use"
```bash
# Use a different port
npm run dev -- --port 5174
```

### Issue: "Cannot find module @ap1/content-editor"
```bash
# Rebuild the module
cd ../ap1-content-editor
npm run build
cd ../demo-content-editor-app
npm install
```

### Issue: Styles not loading
- Check browser console for errors
- Clear browser cache (Ctrl+Shift+Del)
- Hard refresh (Ctrl+Shift+R)

### Issue: Editor not responsive
- Check browser DevTools for console errors
- Verify JavaScript is enabled
- Try a different browser

## 📦 Building for Production

When you're ready to deploy:

```bash
npm run build
```

This creates a `dist/` folder with optimized files ready for deployment.

Test the production build:
```bash
npm run preview
```

## 📊 Project Structure

```
demo-content-editor-app/
├── src/
│   ├── App.tsx              ← Main component with navigation
│   ├── App.css              ← App styling
│   ├── index.css            ← Global styles
│   ├── main.tsx             ← React entry point
│   └── pages/               ← Three demo pages
│       ├── BasicDemo.tsx
│       ├── AdvancedDemo.tsx
│       └── SplitViewDemo.tsx
├── index.html               ← HTML template
├── package.json             ← Dependencies & scripts
├── tsconfig.json            ← TypeScript config
├── vite.config.ts           ← Vite config
└── README.md                ← Full documentation
```

## 📚 Working with the Code

### Adding a New Feature

1. Create new component in `src/pages/`
2. Import in `App.tsx`
3. Add navigation button
4. Start editing!

### Modifying Styles

Edit `src/App.css` to customize appearance:
```css
/* Change editor width */
.editor-wrapper {
  max-width: 1200px;
}

/* Custom button colors */
.btn-primary {
  background: #ff6b6b;
}
```

### Using Editor in Your Code

```tsx
import { Editor } from '@ap1/content-editor';
import '@ap1/content-editor/styles';

function MyEditor() {
  const [content, setContent] = useState('');
  
  return (
    <Editor 
      content={content}
      onChange={setContent}
      placeholder="Start typing..."
    />
  );
}
```

## 🔗 Useful Links

- [AP1 Content Editor Docs](../ap1-content-editor/README.md)
- [Integration Guide](../ap1-content-editor/INTEGRATION_GUIDE.md)
- [Tiptap Docs](https://www.tiptap.dev/)
- [Vite Docs](https://vitejs.dev/)
- [React Docs](https://react.dev/)

## 💡 Tips

1. **Hot Reload**: Changes to code are reflected instantly (except tsconfig changes)
2. **DevTools**: Press F12 to open browser DevTools for debugging
3. **Mobile Testing**: Open DevTools and click the mobile device icon to test responsive design
4. **React DevTools**: Install browser extension for React debugging

## ✅ Verification Checklist

- [ ] Node.js 16+ installed
- [ ] Ran `npm install` successfully
- [ ] `npm run dev` starts without errors
- [ ] Browser opens to localhost:5173
- [ ] Editor loads with default content
- [ ] Toolbar buttons are clickable
- [ ] Can type in the editor
- [ ] Can switch between demo pages
- [ ] Reusable blocks persist after refresh
- [ ] Source toggle switches modes

## 🎉 You're Ready!

Everything should be working now. Start exploring the editor and building something amazing! 🚀

Need help? Check the README.md or the main [AP1 Content Editor documentation](../ap1-content-editor/README.md).

---

**Happy coding!** ✨
