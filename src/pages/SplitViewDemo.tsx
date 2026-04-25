import { useState } from 'react';
import { Editor, htmlToMarkdown, markdownToHtml } from '@ap1/content-editor';

export default function SplitViewDemo() {
  const [content, setContent] = useState(
    '<h2>Split View Demo</h2><p>Edit in the rich editor or switch to <strong>Markdown</strong> or <strong>HTML</strong> mode using the toggle buttons!</p><ul><li>Rich editor for visual editing</li><li>Markdown for lightweight syntax</li><li>HTML for advanced control</li></ul><p>All changes sync across modes.</p>'
  );
  const [viewMode, setViewMode] = useState<'editor' | 'markdown' | 'html' | 'preview'>('editor');
  const [markdownContent, setMarkdownContent] = useState(htmlToMarkdown(content));
  const [htmlContent, setHtmlContent] = useState(content);

  const handleMarkdownChange = (md: string) => {
    setMarkdownContent(md);
  };

  const handleHtmlChange = (html: string) => {
    setHtmlContent(html);
  };

  const handleApplyMarkdown = () => {
    const html = markdownToHtml(markdownContent);
    setContent(html);
    setHtmlContent(html);
    setViewMode('editor');
    alert('✅ Markdown applied to editor');
  };

  const handleApplyHtml = () => {
    setContent(htmlContent);
    setMarkdownContent(htmlToMarkdown(htmlContent));
    setViewMode('editor');
    alert('✅ HTML applied to editor');
  };

  const handleSwitchMode = (mode: typeof viewMode) => {
    if (mode === 'markdown') {
      setMarkdownContent(htmlToMarkdown(content));
    } else if (mode === 'html') {
      setHtmlContent(content);
    }
    setViewMode(mode);
  };

  return (
    <div className="demo-container">
      <div className="demo-header">
        <h2>📖 Split View & Source Toggle Demo</h2>
        <p>
          Switch between rich editor, Markdown, and HTML views. Changes in one mode update the
          others seamlessly.
        </p>
      </div>

      <div className="demo-content split-view">
        <div className="split-editor">
          <div className="editor-tabs">
            <button
              className={`tab ${viewMode === 'editor' ? 'active' : ''}`}
              onClick={() => handleSwitchMode('editor')}
            >
              Rich Editor
            </button>
            <button
              className={`tab ${viewMode === 'markdown' ? 'active' : ''}`}
              onClick={() => handleSwitchMode('markdown')}
            >
              Markdown
            </button>
            <button
              className={`tab ${viewMode === 'html' ? 'active' : ''}`}
              onClick={() => handleSwitchMode('html')}
            >
              HTML
            </button>
            <button
              className={`tab ${viewMode === 'preview' ? 'active' : ''}`}
              onClick={() => handleSwitchMode('preview')}
            >
              Preview
            </button>
          </div>

          <div className="editor-content">
            {viewMode === 'editor' && (
              <Editor content={content} onChange={setContent} />
            )}

            {viewMode === 'markdown' && (
              <div className="source-editor">
                <textarea
                  value={markdownContent}
                  onChange={(e) => handleMarkdownChange(e.target.value)}
                  placeholder="Edit Markdown here..."
                  className="source-textarea"
                />
                <button onClick={handleApplyMarkdown} className="btn btn-primary">
                  Apply Markdown
                </button>
              </div>
            )}

            {viewMode === 'html' && (
              <div className="source-editor">
                <textarea
                  value={htmlContent}
                  onChange={(e) => handleHtmlChange(e.target.value)}
                  placeholder="Edit HTML here..."
                  className="source-textarea"
                />
                <button onClick={handleApplyHtml} className="btn btn-primary">
                  Apply HTML
                </button>
              </div>
            )}

            {viewMode === 'preview' && (
              <div
                className="preview-content"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            )}
          </div>
        </div>

        <div className="demo-sidebar">
          <div className="demo-card">
            <h3>🔄 Conversion Features</h3>
            <ul className="features-list">
              <li>✅ HTML ↔ Markdown</li>
              <li>✅ Seamless mode switching</li>
              <li>✅ Real-time sync</li>
              <li>✅ Format preservation</li>
              <li>✅ Live preview</li>
            </ul>
          </div>

          <div className="demo-card">
            <h3>📝 Markdown Support</h3>
            <p>Supported markdown syntax:</p>
            <ul className="syntax-list">
              <li># Headings (H1-H6)</li>
              <li>**bold** & *italic*</li>
              <li>- Lists & 1. Ordered</li>
              <li>&gt; Blockquotes</li>
              <li>```Code blocks```</li>
              <li>[Links](url) & ![Images](url)</li>
            </ul>
          </div>

          <div className="demo-card">
            <h3>⚠️ Conversion Notes</h3>
            <ul className="notes-list">
              <li>Some formatting may simplify</li>
              <li>Custom HTML attributes may be lost</li>
              <li>Complex tables need manual adjustment</li>
              <li>Advanced blocks need special handling</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="demo-footer">
        <details>
          <summary>📊 View Raw Content</summary>
          <div className="content-view">
            <h4>Current HTML:</h4>
            <pre className="code-block">{content}</pre>
            <h4>Markdown Version:</h4>
            <pre className="code-block">{markdownContent}</pre>
          </div>
        </details>
      </div>
    </div>
  );
}
