import { useState, useEffect } from 'react';
import { Editor, useReusableBlocks, type ReusableBlockNode } from '@ap1/content-editor';

export default function AdvancedDemo() {
  const [content, setContent] = useState('<p>Try creating a reusable block! Select some content from the editor and click the star (⭐) in the floating toolbar.</p>');
  const { blocks, addBlock, deleteBlock, loadBlocks } = useReusableBlocks();
  const [blockName, setBlockName] = useState('');

  useEffect(() => {
    loadBlocks();
  }, [loadBlocks]);

  const handleAddBlock = async () => {
    const name = prompt('Enter a name for this reusable block:');
    if (!name) return;

    const blockData: ReusableBlockNode = {
      id: '',
      type: 'paragraph',
      content: [{ type: 'text', text: 'Example reusable block' }]
    };

    addBlock(name, blockData);
    setBlockName('');
  };

  const handleDeleteBlock = (id: string) => {
    if (confirm('Delete this block?')) {
      deleteBlock(id);
    }
  };

  return (
    <div className="demo-container">
      <div className="demo-header">
        <h2>⭐ Reusable Blocks Demo</h2>
        <p>
          Save frequently used content snippets as reusable blocks. Use the floating toolbar to
          save blocks, then insert them anywhere.
        </p>
      </div>

      <div className="demo-content">
        <div className="editor-wrapper">
          <Editor
            content={content}
            onChange={setContent}
            placeholder="Create reusable blocks here..."
          />
        </div>

        <div className="demo-sidebar">
          <div className="demo-card">
            <h3>📋 Reusable Blocks ({blocks.length})</h3>
            {blocks.length === 0 ? (
              <p className="empty-state">No blocks saved yet.</p>
            ) : (
              <div className="blocks-list">
                {blocks.map((block) => (
                  <div key={block.id} className="block-item">
                    <div className="block-info">
                      <div className="block-name">{block.name}</div>
                      <div className="block-type">{block.node.type}</div>
                      <div className="block-date">
                        {new Date(block.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteBlock(block.id)}
                      className="btn btn-small btn-danger"
                      title="Delete block"
                    >
                      🗑
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="demo-card">
            <h3>💡 How to Use</h3>
            <ol className="steps-list">
              <li>Select text or a block in the editor</li>
              <li>Click the ⭐ icon in the floating toolbar</li>
              <li>Enter a name for the block</li>
              <li>Block appears in the "Reusable Blocks" menu</li>
              <li>Insert anywhere with one click!</li>
            </ol>
          </div>

          <div className="demo-card">
            <h3>🎁 Example Templates</h3>
            <p>Try saving these as reusable blocks:</p>
            <ul className="template-list">
              <li>🔤 Email signature</li>
              <li>📄 Standard disclaimer</li>
              <li>💬 FAQ template</li>
              <li>📋 Copyright notice</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="demo-footer">
        <details>
          <summary>📊 Block Storage Info</summary>
          <div className="storage-info">
            <p>
              ℹ️ Blocks are stored in localStorage for this demo. In production, connect to your
              backend API using the storage functions.
            </p>
            <pre className="code-block">{JSON.stringify(blocks, null, 2)}</pre>
          </div>
        </details>
      </div>
    </div>
  );
}
