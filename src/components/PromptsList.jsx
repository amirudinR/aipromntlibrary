import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Copy, Check, Search, Filter } from 'lucide-react';
import { allPromptsData } from '../data/prompts';

function PromptCard({ item }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(item.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="prompt-card">
      <div className="prompt-header">
        <div className="prompt-title-group">
          {item.subcategory && (
            <span className="prompt-tag">{item.subcategory}</span>
          )}
          <h3 className="prompt-title">{item.title}</h3>
        </div>
        <button
          className={`copy-btn ${copied ? 'copied' : ''}`}
          onClick={handleCopy}
          title="Copy prompt"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="prompt-code">{item.prompt}</pre>
    </div>
  );
}

export default function PromptsList() {
  const { category } = useParams();
  const prompts = allPromptsData[category] || [];

  // Get unique subcategories
  const subcategories = useMemo(() => {
    const subs = new Set(prompts.map(p => p.subcategory).filter(Boolean));
    return Array.from(subs).sort();
  }, [prompts]);

  // State
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSubcategory, setActiveSubcategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const categoryName = category.charAt(0).toUpperCase() + category.slice(1);

  // Filter prompts
  const filteredPrompts = useMemo(() => {
    let result = prompts;

    // Filter by subcategory
    if (activeSubcategory !== 'All') {
      result = result.filter(p => p.subcategory === activeSubcategory);
    }

    // Filter by search term
    if (searchTerm.trim()) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(lowerSearch) ||
        p.prompt.toLowerCase().includes(lowerSearch)
      );
    }

    return result;
  }, [prompts, searchTerm, activeSubcategory]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredPrompts.length / itemsPerPage);

  // Get current items
  const currentPrompts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredPrompts.slice(start, start + itemsPerPage);
  }, [filteredPrompts, currentPage, itemsPerPage]);

  // Reset page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeSubcategory]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container">
      <div className="list-header">
        <Link to="/" className="back-btn">
          <ArrowLeft size={16} />
          Kembali ke Kategori
        </Link>
        <h1 className="category-title">
          Prompt {categoryName}
        </h1>
        <p className="category-meta">
          {prompts.length} prompt berkualitas tersedia untuk Anda
        </p>
      </div>

      <div className="search-wrapper">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          className="search-bar"
          placeholder="Cari prompt berdasarkan judul atau kata kunci..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {subcategories.length > 0 && (
        <div className="filter-scroll-wrapper">
          <div className="filter-container">
            <button
              className={`filter-pill ${activeSubcategory === 'All' ? 'active' : ''}`}
              onClick={() => setActiveSubcategory('All')}
            >
              Semua ({prompts.length})
            </button>
            {subcategories.map(sub => {
              const count = prompts.filter(p => p.subcategory === sub).length;
              return (
                <button
                  key={sub}
                  className={`filter-pill ${activeSubcategory === sub ? 'active' : ''}`}
                  onClick={() => setActiveSubcategory(sub)}
                >
                  {sub} ({count})
                </button>
              );
            })}
          </div>
        </div>
      )}

      {filteredPrompts.length > 0 ? (
        <>
          <div className="prompt-grid">
            {currentPrompts.map((item) => (
              <PromptCard key={item.id} item={item} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="page-btn"
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                Sebelumnya
              </button>

              <div style={{ display: 'flex', gap: '0.25rem' }}>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }

                  return (
                    <button
                      key={pageNum}
                      className={`page-btn ${currentPage === pageNum ? 'active' : ''}`}
                      onClick={() => handlePageChange(pageNum)}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                className="page-btn"
                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                Selanjutnya
              </button>
            </div>
          )}
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-color)' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', margin: 0 }}>
            {searchTerm
              ? `Tidak ditemukan prompt dengan kata kunci "${searchTerm}"`
              : `Belum ada prompt untuk subkategori "${activeSubcategory}".`}
          </p>
          {(searchTerm || activeSubcategory !== 'All') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setActiveSubcategory('All');
              }}
              className="copy-btn"
              style={{ margin: '1rem auto 0', justifyContent: 'center' }}
            >
              Reset Filter & Pencarian
            </button>
          )}
        </div>
      )}
    </div>
  );
}