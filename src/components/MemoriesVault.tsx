import React, { useEffect, useState } from 'react';
import {
  Download,
  Edit3,
  Film,
  Heart,
  ImagePlus,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { MemoryMediaItem, PersonalNote } from '../types/saknil';
import {
  deleteCustomMediaItem,
  getInitialGallery,
  loadCustomMediaItems,
  saveCustomMediaItem,
} from '../utils/localVault';
import { audioEngine } from '../utils/audioEngine';

/* ============================================================================
   PHOTO & VIDEO MEMORY GALLERY (LOCAL DEVICE VAULT)
   ============================================================================ */
export function MemoryGallery() {
  const [items, setItems] = useState<MemoryMediaItem[]>(getInitialGallery);
  const [selectedItem, setSelectedItem] = useState<MemoryMediaItem | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCaption, setNewCaption] = useState('');
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'image' | 'video'>('all');

  useEffect(() => {
    let active = true;
    loadCustomMediaItems().then((custom) => {
      if (active && custom.length > 0) {
        setItems([...custom, ...getInitialGallery()]);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleAddMemory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingFile) return;
    setUploading(true);
    try {
      const saved = await saveCustomMediaItem(pendingFile, newTitle, newCaption);
      setItems((prev) => [saved, ...prev]);
      audioEngine.playSparkle();
      setPendingFile(null);
      setNewTitle('');
      setNewCaption('');
      setShowAddForm(false);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteCustomMediaItem(id);
    setItems((prev) => prev.filter((m) => m.id !== id));
    if (selectedItem?.id === id) setSelectedItem(null);
  };

  const visibleItems = items.filter((item) =>
    filterType === 'all' ? true : item.type === filterType
  );

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-pink-300">
            Memory Gallery · Saved Locally on This Device
          </p>
          <h1 className="font-serif-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
            Photos &amp; Video Moments
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-purple-100/75">
            A quiet gallery for photographs and video clips. Additions you upload here are stored
            privately inside this browser on your device only (not synced online).
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((v) => !v)}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-pink-500/20 hover:brightness-110 sm:self-auto"
        >
          <ImagePlus className="h-4 w-4" />
          <span>{showAddForm ? 'Close Form' : 'Add Photo or Video'}</span>
        </button>
      </div>

      {/* Add Photo / Video Form */}
      {showAddForm && (
        <form onSubmit={handleAddMemory} className="saknil-glass mt-6 rounded-2xl p-6">
          <h2 className="font-serif-display text-2xl font-semibold text-white">
            Save a Local Memory
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="mem-file" className="block text-xs font-medium text-purple-200">
                Choose Photo or Video
              </label>
              <input
                id="mem-file"
                type="file"
                accept="image/*,video/*"
                required
                onChange={(e) => setPendingFile(e.target.files?.[0] || null)}
                className="mt-1.5 block w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-xs text-purple-100 file:mr-3 file:rounded-lg file:border-0 file:bg-pink-500/25 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-pink-100"
              />
            </div>
            <div>
              <label htmlFor="mem-title" className="block text-xs font-medium text-purple-200">
                Title
              </label>
              <input
                id="mem-title"
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Evening Walk"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-purple-300/40 focus:border-pink-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="mem-caption" className="block text-xs font-medium text-purple-200">
              Caption
            </label>
            <textarea
              id="mem-caption"
              rows={2}
              value={newCaption}
              onChange={(e) => setNewCaption(e.target.value)}
              placeholder="Write a short memory or feeling behind this moment..."
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-purple-300/40 focus:border-pink-400 focus:outline-none"
            />
          </div>

          <div className="mt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-purple-200 hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!pendingFile || uploading}
              className="rounded-xl bg-pink-500 px-5 py-2 text-xs font-medium text-white hover:bg-pink-400 disabled:opacity-50"
            >
              {uploading ? 'Saving...' : 'Save to Device Gallery'}
            </button>
          </div>
        </form>
      )}

      {/* Filter tabs */}
      <div className="mt-6 inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#120e1f] p-1">
        {[
          { id: 'all', label: 'All Moments' },
          { id: 'image', label: 'Photos' },
          { id: 'video', label: 'Videos' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterType(tab.id as typeof filterType)}
            className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              filterType === tab.id
                ? 'bg-pink-500/25 text-white'
                : 'text-purple-200/75 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      {visibleItems.length === 0 ? (
        <div className="saknil-glass-soft mt-6 rounded-2xl p-10 text-center">
          <Film className="mx-auto h-8 w-8 text-purple-300/60" />
          <p className="mt-3 text-sm text-purple-100/80">
            No videos saved locally yet. Click “Add Photo or Video” above to add one on this
            device.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="saknil-glass-soft group overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-purple-950/80 to-rose-950/60 text-left"
              >
                {item.type === 'video' ? (
                  <video
                    src={item.src}
                    muted
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              </button>

              <div className="p-5">
                <div className="flex items-center justify-between text-xs text-purple-200/70">
                  <span>{item.dateLabel}</span>
                  {!item.isBuiltIn && (
                    <button
                      type="button"
                      onClick={() => void handleDelete(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="inline-flex items-center gap-1 text-rose-300/80 hover:text-rose-200"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
                <h3 className="font-serif-display mt-1.5 text-2xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-purple-100/80">{item.caption}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <div className="saknil-glass relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-5 sm:p-8">
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close media viewer"
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mt-4 overflow-hidden rounded-2xl bg-black">
              {selectedItem.type === 'video' ? (
                <video src={selectedItem.src} controls autoPlay className="max-h-[60vh] w-full" />
              ) : (
                <img
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] w-full object-contain"
                />
              )}
            </div>

            <div className="mt-5">
              <p className="text-xs text-pink-300">{selectedItem.dateLabel}</p>
              <h3 className="font-serif-display mt-1 text-2xl font-semibold text-white sm:text-3xl">
                {selectedItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-purple-100/85">
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ============================================================================
   PERSONAL NOTES VAULT (LOCAL DEVICE VERSION WITH JSON BACKUP)
   ============================================================================ */
interface NotesVaultProps {
  notes: PersonalNote[];
  onSaveNotes: (notes: PersonalNote[]) => void;
}

export function PersonalNotesVault({ notes, onSaveNotes }: NotesVaultProps) {
  const [author, setAuthor] = useState<'Punil' | 'Sakshi'>('Sakshi');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    if (editingId) {
      const updated = notes.map((n) =>
        n.id === editingId
          ? {
              ...n,
              author,
              title: title.trim(),
              body: body.trim(),
              updatedAt: new Date().toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
              }),
            }
          : n
      );
      onSaveNotes(updated);
      setEditingId(null);
      setStatusMsg('Note updated locally on this device.');
    } else {
      const newNote: PersonalNote = {
        id: `note-${Date.now()}`,
        author,
        title: title.trim(),
        body: body.trim(),
        createdAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      };
      onSaveNotes([newNote, ...notes]);
      setStatusMsg('Note saved locally on this device.');
    }

    audioEngine.playSparkle();
    setTitle('');
    setBody('');
  };

  const startEdit = (note: PersonalNote) => {
    setEditingId(note.id);
    setAuthor(note.author);
    setTitle(note.title);
    setBody(note.body);
    setStatusMsg('');
  };

  const removeNote = (id: string) => {
    onSaveNotes(notes.filter((n) => n.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setTitle('');
      setBody('');
    }
  };

  const exportNotesJson = () => {
    const blob = new Blob([JSON.stringify({ notes, exportedAt: new Date().toISOString() }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'saknil-notes-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importNotesJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed?.notes)) {
          onSaveNotes(parsed.notes);
          setStatusMsg('Backup notes imported onto this device.');
        }
      } catch {
        setStatusMsg('Could not read that backup file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-pink-300">
            Personal Notes · Local Device Only (Offline Mode)
          </p>
          <h1 className="font-serif-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
            Little Notes Between Punil &amp; Sakshi
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-purple-100/75">
            Write, edit, or keep personal notes on this device. Because cloud sync is disabled,
            notes are saved privately in your browser only—you can export a backup file anytime to
            share.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportNotesJson}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-purple-100 hover:bg-white/10"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Notes</span>
          </button>
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-purple-100 hover:bg-white/10">
            <Upload className="h-3.5 w-3.5" />
            <span>Import Backup</span>
            <input type="file" accept="application/json" onChange={importNotesJson} className="sr-only" />
          </label>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Compose / Edit Note */}
        <form onSubmit={handleSubmit} className="saknil-glass rounded-2xl p-6 lg:col-span-5">
          <h2 className="font-serif-display text-2xl font-semibold text-white">
            {editingId ? 'Edit Note' : 'Write a New Note'}
          </h2>

          <div className="mt-4">
            <span className="block text-xs font-medium text-purple-200">Written By</span>
            <div className="mt-1.5 inline-flex rounded-xl border border-white/10 bg-black/40 p-1">
              {(['Sakshi', 'Punil'] as const).map((person) => (
                <button
                  key={person}
                  type="button"
                  onClick={() => setAuthor(person)}
                  className={`rounded-lg px-4 py-1.5 text-xs font-medium transition-colors ${
                    author === person
                      ? 'bg-pink-500/25 text-white'
                      : 'text-purple-200/70 hover:text-white'
                  }`}
                >
                  {person}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="note-title" className="block text-xs font-medium text-purple-200">
              Note Title
            </label>
            <input
              id="note-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="A quiet thought or birthday reply..."
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-purple-300/40 focus:border-pink-400 focus:outline-none"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="note-body" className="block text-xs font-medium text-purple-200">
              Message
            </label>
            <textarea
              id="note-body"
              required
              rows={5}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write whatever feels honest and warm..."
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm leading-relaxed text-white placeholder-purple-300/40 focus:border-pink-400 focus:outline-none"
            />
          </div>

          {statusMsg && <p className="mt-3 text-xs text-pink-200">{statusMsg}</p>}

          <div className="mt-5 flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-pink-500/20 hover:brightness-110"
            >
              <Plus className="h-4 w-4" />
              <span>{editingId ? 'Save Changes' : 'Save Note Locally'}</span>
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setTitle('');
                  setBody('');
                }}
                className="text-xs text-purple-200 hover:text-white"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Notes List */}
        <div className="space-y-4 lg:col-span-7">
          {notes.map((note) => (
            <article key={note.id} className="saknil-glass-soft rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-purple-200/75">
                <div className="flex items-center gap-2">
                  <Heart className="h-3.5 w-3.5 text-pink-400" />
                  <span className="font-medium text-pink-200">From {note.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>{note.createdAt}</span>
                  {note.updatedAt && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Edited {note.updatedAt}</span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => startEdit(note)}
                    className="inline-flex items-center gap-1 text-purple-200/80 hover:text-white"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeNote(note.id)}
                    className="inline-flex items-center gap-1 text-rose-300/80 hover:text-rose-200"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>

              <h3 className="font-serif-display mt-2 text-2xl font-semibold text-white">
                {note.title}
              </h3>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-purple-50/90">
                {note.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
