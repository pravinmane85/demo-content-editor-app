# AP1 Content Editor - Demo App

A simple React demo application showcasing the [AP1 Content Editor](../ap1-content-editor) module integration.

## 🎯 Features Demonstrated

This demo app shows how to integrate and use the AP1 Content Editor module with three example pages:

### 1. **Basic Editor Demo** ✨
- Core editor with full formatting capabilities
- Word and character counting
- Save functionality
- Block drag & drop reordering
- Floating block toolbar

### 2. **Reusable Blocks Demo** ⭐
- Save content snippets as reusable blocks
- Search and filter blocks
- Delete and manage saved blocks
- localStorage persistence
- Ready for backend API integration

### 3. **Split View Demo** 📖
- Switch between Rich Editor, Markdown, and HTML views
- Live preview mode
- HTML ↔ Markdown conversion
- Source code editing
- Format preservation

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
cd demo-content-editor-app
npm install
```

### Development

```bash
npm run dev
```

This will open the app in your browser at `http://localhost:5173`

### Build

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
demo-content-editor-app/
├── src/
│   ├── main.tsx           # Entry point
│   ├── App.tsx            # Main app component
│   ├── App.css            # App styling
│   ├── index.css          # Global styles
│   └── pages/
│       ├── BasicDemo.tsx     # Basic editor example
│       ├── AdvancedDemo.tsx  # Reusable blocks example
│       └── SplitViewDemo.tsx # Source toggle example
├── index.html             # HTML template
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── vite.config.ts         # Vite configuration
└── .gitignore
```

## 📝 Using the Module

### Import the Editor

```tsx
import { Editor } from '@ap1/content-editor';
import '@ap1/content-editor/styles';

function MyEditor() {
  const [content, setContent] = useState('');
  
  return <Editor onChange={(html) => setContent(html)} />;
}
```

### Access Reusable Blocks

```tsx
import { useReusableBlocks } from '@ap1/content-editor';

function MyComponent() {
  const { blocks, addBlock, deleteBlock } = useReusableBlocks();
  
  // Use blocks...
}
```

### Convert Formats

```tsx
import { htmlToMarkdown, markdownToHtml } from '@ap1/content-editor';

const markdown = htmlToMarkdown(html);
const html = markdownToHtml(markdown);
```

## 🎨 Customization

### Styling

The demo uses the default styles from the AP1 Content Editor. To customize:

1. Override CSS classes in `src/App.css`
2. Import custom stylesheets
3. Modify Tiptap extensions in the Editor component

Example:

```css
/* Override editor container */
.editor-content {
  max-width: 900px;
  font-size: 16px;
}

/* Override toolbar */
.editor-toolbar {
  background: linear-gradient(to right, #f0f0f0, #fff);
}
```

### Adding Features

To add more demos or examples, create new files in `src/pages/`:

```tsx
// src/pages/MyDemo.tsx
export default function MyDemo() {
  return (
    <div className="demo-container">
      {/* Your demo content */}
    </div>
  );
}
```

Then import and add to the page switcher in `App.tsx`.

## 💾 Local Development

### Using Local Module

The demo is configured to use the local AP1 Content Editor module via `file:` protocol:

```json
"dependencies": {
  "@ap1/content-editor": "file:../ap1-content-editor"
}
```

This means changes to the module will be reflected immediately in the demo.

### Building the Module

Before testing in the demo:

```bash
cd ../ap1-content-editor
npm run build
```

## 🧪 Testing

### Manual Testing

1. **Basic Editor**
   - Type and format text
   - Use toolbar buttons
   - Try drag & drop blocks
   - Save content

2. **Reusable Blocks**
   - Select content and click the ⭐ icon
   - Name and save the block
   - View it in the Reusable Blocks list
   - Test localStorage persistence (refresh page)

3. **Split View**
   - Edit in each mode
   - Switch between modes
   - Verify content syncs
   - Check rendering in preview

## 📦 Building for Production

```bash
npm run build
# Output: dist/

npm run preview
# Test production build locally
```

## 🔗 Related Documentation

- [AP1 Content Editor README](../ap1-content-editor/README.md)
- [Integration Guide](../ap1-content-editor/INTEGRATION_GUIDE.md)
- [Quick Reference](../ap1-content-editor/QUICK_REFERENCE.md)
- [Tiptap Documentation](https://www.tiptap.dev/)

## 🆘 Troubleshooting

### Editor not loading?
- Ensure `@ap1/content-editor` is installed
- Check that styles are imported: `import '@ap1/content-editor/styles'`
- Verify module is built: `cd ../ap1-content-editor && npm run build`

### Module not updating?
- Delete `node_modules/@ap1/content-editor`
- Run `npm install`
- If using file: protocol, rebuild the module

### Styling issues?
- Clear browser cache
- Check CSS class names in browser DevTools
- Verify no conflicting CSS in global styles

### Reusable blocks not persisting?
- Check browser's localStorage (DevTools → Application)
- Verify `useReusableBlocks` hook is called
- Clear localStorage and try again

## 📝 Development Tips

- Use React DevTools Profiler to check render performance
- Test with different content types (long text, tables, images)
- Check browser console for any warnings
- Test on mobile devices for responsive behavior

## 📄 License

ISC

## 👤 Author

AP1 Development Team

---

**Happy exploring! 🚀**

For questions or issues, refer to the main AP1 Content Editor documentation.
