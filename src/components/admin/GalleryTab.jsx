import React, { useRef, useState } from "react";
import { ImagePlus, Trash2, Eye, EyeOff, ArrowLeft, ArrowRight, Loader2, RotateCcw, DatabaseZap } from "lucide-react";
import { IS_SUPABASE } from "../../lib/supabase.js";
import { uploadProductImage } from "../../lib/images.js";
import { useGallery, saveGalleryItems, deleteGalleryItem, resetDemoGallery, loadStarterGallery } from "../../lib/store.js";

export default function GalleryTab({ notify }) {
  const { items, loading, error } = useGallery({ admin: true });
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);

  async function onFiles(e) {
    const files = [...e.target.files];
    e.target.value = "";
    if (!files.length) return;
    setBusy(true);
    try {
      const top = items.length ? Math.max(...items.map((g) => g.sort ?? 0)) : -1;
      const added = [];
      for (const [n, file] of files.entries()) {
        const src = await uploadProductImage(file);
        added.push({ id: `g-${Date.now()}-${n}`, src, caption: "", visible: true, sort: top + 1 + n });
      }
      const r = await saveGalleryItems(added);
      r.error ? notify(r.error, "error") : notify(`${added.length} photo${added.length > 1 ? "s" : ""} added.`);
    } catch (err) {
      notify(err.message || "Upload failed.", "error");
    }
    setBusy(false);
  }

  const patch = async (g, changes, msg) => {
    const r = await saveGalleryItems({ ...g, ...changes });
    r.error ? notify(r.error, "error") : msg && notify(msg);
  };

  async function move(i, d) {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const a = items[i];
    const b = items[j];
    const r = await saveGalleryItems([
      { ...a, sort: j },
      { ...b, sort: i },
    ]);
    if (r.error) notify(r.error, "error");
  }

  async function remove(g) {
    if (!window.confirm("Delete this photo from the gallery?")) return;
    const r = await deleteGalleryItem(g.id);
    r.error ? notify(r.error, "error") : notify("Photo deleted.");
  }

  if (loading) return <p className="mt-10 text-center text-sm text-bone/50">Loading…</p>;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-bone/60">
          {items.length} photos · {items.filter((g) => g.visible).length} showing on the Portfolio page
        </p>
        <div className="flex flex-wrap gap-2">
          {!IS_SUPABASE && (
            <button
              onClick={() => {
                if (window.confirm("Restore the starting gallery and discard demo edits?")) {
                  resetDemoGallery();
                  notify("Gallery reset.");
                }
              }}
              className="btn-ghost !px-4 !py-2 text-xs"
            >
              <RotateCcw size={14} /> Reset demo
            </button>
          )}
          <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={onFiles} />
          <button onClick={() => fileRef.current?.click()} disabled={busy} className="btn-sun !px-5 !py-2.5 text-xs disabled:opacity-60">
            {busy ? <Loader2 size={15} className="animate-spin" /> : <ImagePlus size={15} />} Upload recent work
          </button>
        </div>
      </div>
      <p className="mt-3 text-xs text-bone/45">
        Photos you upload here appear on the Portfolio page and the home page straight away. Add a short caption (client + what was
        done), reorder with the arrows, or hide a photo without deleting it.
      </p>

      {error && <p className="mt-4 rounded-xl bg-ruby/15 p-3 text-sm font-semibold text-ruby">Couldn’t load: {error}</p>}

      {!items.length ? (
        <div className="mt-8 rounded-2xl border border-dashed border-white/20 p-12 text-center">
          <p className="font-display text-xl font-bold">No photos yet.</p>
          {IS_SUPABASE && (
            <button
              onClick={async () => {
                const r = await loadStarterGallery();
                r.error ? notify(r.error, "error") : notify("Starter photos loaded.");
              }}
              className="btn-ghost mt-5 !px-4 !py-2 text-xs"
            >
              <DatabaseZap size={14} /> Load the starter photos
            </button>
          )}
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
          {items.map((g, i) => (
            <li key={g.id} className={`overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] ${g.visible ? "" : "opacity-50"}`}>
              <div className="relative aspect-square bg-black">
                <img src={g.src} alt={g.caption} className="h-full w-full object-cover" loading="lazy" />
                {!g.visible && (
                  <span className="absolute left-2 top-2 rounded bg-ink/80 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-widest text-bone">Hidden</span>
                )}
              </div>
              <div className="space-y-3 p-3">
                <input
                  defaultValue={g.caption}
                  key={g.id + g.caption}
                  onBlur={(e) => e.target.value !== g.caption && patch(g, { caption: e.target.value.trim() }, "Caption saved.")}
                  placeholder="Caption (client · what we did)"
                  className="field !py-2 text-xs"
                />
                <div className="flex items-center gap-1">
                  <button onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move earlier" className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/10 disabled:opacity-30">
                    <ArrowLeft size={16} />
                  </button>
                  <button onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move later" className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/10 disabled:opacity-30">
                    <ArrowRight size={16} />
                  </button>
                  <button
                    onClick={() => patch(g, { visible: !g.visible }, g.visible ? "Hidden from the site." : "Showing on the site.")}
                    aria-label={g.visible ? "Hide" : "Show"}
                    className="ml-auto grid h-9 w-9 place-items-center rounded-lg hover:bg-white/10"
                  >
                    {g.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                  <button onClick={() => remove(g)} aria-label="Delete photo" className="grid h-9 w-9 place-items-center rounded-lg text-ruby hover:bg-ruby/15">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
