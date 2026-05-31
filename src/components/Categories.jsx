import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Image as ImageIcon, Code, Clock, Megaphone, Terminal } from 'lucide-react';

const categories = [
  {
    id: 'copywriting',
    name: 'Copywriting',
    desc: 'Prompt untuk penulisan artikel, copywriting iklan, dan konten website',
    icon: <Layers size={24} color="#6366f1" />
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    desc: 'Koleksi prompt visual untuk generate gambar AI yang menakjubkan',
    icon: <ImageIcon size={24} color="#8b5cf6" />
  },
  {
    id: 'coding',
    name: 'Coding',
    desc: 'Bantuan programming, debug code, dan penjelasan algoritma',
    icon: <Code size={24} color="#10b981" />
  },
  {
    id: 'productivity',
    name: 'Productivity',
    desc: 'Prompt manajemen waktu, ringkasan rapat, dan perencanaan',
    icon: <Clock size={24} color="#f59e0b" />
  },
  {
    id: 'marketing',
    name: 'Marketing',
    desc: 'Strategi pemasaran, ide kampanye, dan analisis pasar',
    icon: <Megaphone size={24} color="#ef4444" />
  },
  {
    id: 'terminal',
    name: 'System & CLI',
    desc: 'Prompt untuk admin sistem, bash scripting, dan manajemen server',
    icon: <Terminal size={24} color="#64748b" />
  }
];

export default function Categories() {
  return (
    <div className="container">
      <div className="hero">
        <h1>AI Prompt Library</h1>
        <p>Koleksi prompt terbaik dan teruji untuk berbagai kebutuhan AI Anda. Tingkatkan produktivitas Anda dengan prompt yang tepat.</p>
      </div>

      <div className="grid">
        {categories.map((cat) => (
          <Link key={cat.id} to={`/${cat.id}`} className="card">
            <h3 className="card-title">
              {cat.icon}
              {cat.name}
            </h3>
            <p className="card-desc">{cat.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}