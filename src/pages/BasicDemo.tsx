import { useState } from 'react';
import { Editor, htmlToMarkdown } from '@ap1/content-editor';

export default function BasicDemo() {
  const [content, setContent] = useState(
    '<h1>Welcome to the Editor!</h1><p>Start typing to explore all the features. Try:</p><ul><li>Format text with <strong>bold</strong>, <em>italic</em>, and <u>underline</u></li><li>Create lists</li><li>Add quotes and code blocks</li><li>Insert images and tables</li></ul>'
  );
  const [savedContent, setSavedContent] = useState<string>('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSavedContent(content);
    setIsSaving(false);
    alert('✅ Content saved successfully!');
  };

  return (
    <div className="demo-container">
      <div className="demo-header">
        <h2>✨ Basic Editor Demo</h2>
        <p>
          This demo shows the core editor with full formatting capabilities and drag & drop block
          reordering.
        </p>
      </div>

      <div className="demo-content">
        <div className="editor-wrapper">
          <Editor 
            content={content} 
            onChange={setContent}
            placeholder="Start typing your content here..."
          />
        </div>

        <div className="demo-sidebar">
          <div className="demo-card">
            <h3>💾 Save Content</h3>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="btn btn-primary"
            >
              {isSaving ? '💾 Saving...' : '💾 Save to Database'}
            </button>
            {savedContent && (
              <div className="saved-info">
                <p className="success">✅ Last saved content stored</p>
              </div>
            )}
          </div>

          <div className="demo-card">
            <h3>📊 Document Stats</h3>
            <div className="stats">
              <div className="stat-item">
                <span className="stat-label">Words:</span>
                <span className="stat-value">
                  {countWords(content)}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Characters:</span>
                <span className="stat-value">
                  {countCharacters(content)}
                </span>
              </div>
            </div>
          </div>

          <div className="demo-card">
            <h3>🎯 Features</h3>
            <ul className="features-list">
              <li>✅ Rich text formatting</li>
              <li>✅ Drag & drop blocks</li>
              <li>✅ Floating block toolbar</li>
              <li>✅ Tables & images</li>
              <li>✅ Code blocks & quotes</li>
              <li>✅ Undo/Redo</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="demo-footer">
        <details>
          <summary>Show HTML Source</summary>
          <pre className="code-block">{content}</pre>
        </details>
      </div>
    </div>
  );
}

function countWords(html: string): number {
  const text = html.replace(/<[^>]*>/g, '');
  return text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0).length;
}

function countCharacters(html: string): number {
  const text = html.replace(/<[^>]*>/g, '');
  return text.length;
}
