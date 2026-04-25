import { useState } from 'react';
import { Editor, useReusableBlocks, htmlToMarkdown } from '@ap1/content-editor';
import '@ap1/content-editor/styles';
import './App.css';
import BasicDemo from './pages/BasicDemo';
import AdvancedDemo from './pages/AdvancedDemo';
import SplitViewDemo from './pages/SplitViewDemo';

type PageType = 'basic' | 'advanced' | 'split';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('basic');

  const renderPage = () => {
    switch (currentPage) {
      case 'basic':
        return <BasicDemo />;
      case 'advanced':
        return <AdvancedDemo />;
      case 'split':
        return <SplitViewDemo />;
      default:
        return <BasicDemo />;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 AP1 Content Editor - Demo App</h1>
        <p>Tiptap-based rich content editor with Gutenberg-like features</p>
      </header>

      <nav className="app-nav">
        <button
          className={`nav-btn ${currentPage === 'basic' ? 'active' : ''}`}
          onClick={() => setCurrentPage('basic')}
        >
          ✨ Basic Editor
        </button>
        <button
          className={`nav-btn ${currentPage === 'advanced' ? 'active' : ''}`}
          onClick={() => setCurrentPage('advanced')}
        >
          ⭐ Reusable Blocks
        </button>
        <button
          className={`nav-btn ${currentPage === 'split' ? 'active' : ''}`}
          onClick={() => setCurrentPage('split')}
        >
          📖 Split View
        </button>
      </nav>

      <main className="app-main">
        {renderPage()}
      </main>

      <footer className="app-footer">
        <p>
          🚀 Built with{' '}
          <a href="https://www.tiptap.dev/" target="_blank" rel="noopener noreferrer">
            Tiptap
          </a>{' '}
          | Demo for AP1 Content Editor Module
        </p>
      </footer>
    </div>
  );
}

export default App;
