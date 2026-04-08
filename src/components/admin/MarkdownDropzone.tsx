'use client';

import { useState, useCallback, DragEvent } from 'react';
import matter from 'gray-matter';

interface Props {
  onPostCreated: () => void;
}

interface ParsedPost {
  title: string;
  slug: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
}

export default function MarkdownDropzone({ onPostCreated }: Props) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [parsed, setParsed] = useState<ParsedPost | null>(null);
  const [status, setStatus] = useState<'idle' | 'preview' | 'uploading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  function generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  const handleFile = useCallback((file: File) => {
    if (!file.name.endsWith('.md')) {
      setErrorMsg('Please upload a .md file.');
      setStatus('error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const { data, content: body } = matter(content);

        const parsedPost: ParsedPost = {
          title: data.title || file.name.replace('.md', ''),
          slug: data.slug || generateSlug(data.title || file.name.replace('.md', '')),
          date: data.date ? new Date(data.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
          category: data.category || 'note',
          excerpt: data.excerpt || body.slice(0, 160).trim() + '...',
          content: body,
        };

        setParsed(parsedPost);
        setStatus('preview');
        setErrorMsg('');
      } catch {
        setErrorMsg('Failed to parse markdown file.');
        setStatus('error');
      }
    };
    reader.readAsText(file);
  }, []);

  function handleDragOver(e: DragEvent) {
    e.preventDefault();
    setIsDragOver(true);
  }

  function handleDragLeave(e: DragEvent) {
    e.preventDefault();
    setIsDragOver(false);
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  async function handleConfirm() {
    if (!parsed) return;

    setStatus('uploading');
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed),
      });

      if (res.ok) {
        setStatus('success');
        setParsed(null);
        onPostCreated();
        setTimeout(() => setStatus('idle'), 2000);
      } else {
        setErrorMsg('Failed to create post.');
        setStatus('error');
      }
    } catch {
      setErrorMsg('Something went wrong.');
      setStatus('error');
    }
  }

  function handleCancel() {
    setParsed(null);
    setStatus('idle');
    setErrorMsg('');
  }

  if (status === 'preview' && parsed) {
    return (
      <div className="bg-surface-container-low p-6">
        <h3 className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-secondary mb-6">
          Preview
        </h3>
        <div className="space-y-4 mb-8">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-secondary">Title</span>
            <p className="font-serif text-lg text-on-background mt-1">{parsed.title}</p>
          </div>
          <div className="flex gap-8">
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-secondary">Date</span>
              <p className="font-serif text-base text-on-background mt-1">{parsed.date}</p>
            </div>
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-secondary">Category</span>
              <p className="font-serif text-base text-on-background mt-1">{parsed.category}</p>
            </div>
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-secondary">Slug</span>
              <p className="font-serif text-base text-on-background mt-1">{parsed.slug}</p>
            </div>
          </div>
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.05em] font-semibold text-secondary">Excerpt</span>
            <p className="font-serif text-base text-primary mt-1">{parsed.excerpt}</p>
          </div>
        </div>
        <div className="flex gap-4">
          <button
            onClick={handleConfirm}
            className="px-8 py-3 bg-primary text-on-primary font-sans text-xs uppercase tracking-[0.05em] font-semibold transition-opacity duration-300 hover:opacity-80"
          >
            Publish
          </button>
          <button
            onClick={handleCancel}
            className="px-8 py-3 bg-secondary-container text-on-background font-sans text-xs uppercase tracking-[0.05em] font-semibold transition-opacity duration-300 hover:opacity-80"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`py-16 px-8 text-center transition-colors duration-300 cursor-pointer ${
          isDragOver
            ? 'bg-surface-container-high'
            : 'bg-surface-container-low'
        }`}
        onClick={() => document.getElementById('md-file-input')?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            document.getElementById('md-file-input')?.click();
          }
        }}
        aria-label="Drop a markdown file here or click to browse"
      >
        <p className="font-serif text-base text-secondary mb-2">
          Drop a markdown file here
        </p>
        <p className="font-sans text-xs uppercase tracking-[0.05em] text-secondary/60">
          or click to browse
        </p>
        <input
          id="md-file-input"
          type="file"
          accept=".md"
          onChange={handleFileInput}
          className="hidden"
        />
      </div>

      {status === 'success' && (
        <p className="font-serif text-sm text-tertiary mt-4">Post created successfully.</p>
      )}
      {status === 'error' && (
        <p className="font-serif text-sm text-primary mt-4">{errorMsg}</p>
      )}
    </div>
  );
}
