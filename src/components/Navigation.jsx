import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Github } from 'lucide-react';

export default function Navigation() {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="nav-brand">
          <Sparkles color="#6366f1" size={24} />
          AI Prompt Library
        </Link>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}
          onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-main)'}
          onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
        >
          <Github size={24} />
        </a>
      </div>
    </nav>
  );
}