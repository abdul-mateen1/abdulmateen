import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Award, Plus, Trash2, X, Upload } from "lucide-react";
import c1 from "../assets/c1.png";
import c2 from "../assets/c2.png";
import c3 from "../assets/c3.png";
import c4 from "../assets/c4.png";
import c5 from "../assets/c5.png";
import c6 from "../assets/c6.png";
import c7 from "../assets/c7.png";
import c8 from "../assets/c8.png";
import { BackgroundBeams } from "@/components/ui/background-beams";
import ColourfulText from "@/components/ui/colourful-text";
import  Carousel  from "@/components/ui/carousel";

export const Route = createFileRoute("/certificates")({
  head: () => ({
    meta: [
      { title: "Certificates — Abdul Mateen" },
      { name: "description", content: "Certifications, courses, and awards earned by Abdul Mateen." },
      { property: "og:title", content: "Certificates — Abdul Mateen" },
      { property: "og:description", content: "Certifications, courses, and awards earned by Abdul Mateen." },
    ],
  }),
  component: Certificates,
});

type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: "image";
  file: string; // imported asset path (defaults) or data URL (uploads)
};

// Defaults are always resolved fresh from the current build's imports.
// They must NEVER be written to localStorage, or they'll go stale the
// moment Vite re-hashes the asset filenames on a rebuild/restart.
const defaults: Certificate[] = [
  {
    id: "seed-1",
    title: "C# Programming Fundamentals and Development Environment",
    issuer: "Microsoft",
    date: "2026",
    type: "image",
    file: c8,
  },
  {
    id: "seed-2",
    title: "Programming For Everybody (Getting Started with Python)",
    issuer: "University of Michigan",
    date: "2023",
    type: "image",
    file: c1,
  },
  {
    id: "seed-3",
    title: "Python Data Structures",
    issuer: "University of Michigan",
    date: "2026",
    type: "image",
    file: c2,
  },
  {
    id: "seed-4",
    title: "Using Python to Access Web Data",
    issuer: "University of Michigan",
    date: "2026",
    type: "image",
    file: c3,
  },
  {
    id: "seed-5",
    title: "Using Databases with Python",
    issuer: "University of Michigan",
    date: "2026",
    type: "image",
    file: c4,
  },
  {
    id: "seed-6",
    title: "AI Fundamentals ",
    issuer: "Google",
    date: "2026",
    type: "image",
    file: c5,
  },
  {
    id: "seed-7",
    title: "AI for Brainstorming and Research",
    issuer: "Google",
    date: "2026",
    type: "image",
    file: c6,
  },
  {
    id: "seed-8",
    title: "AI for Research and Insights",
    issuer: "Google",
    date: "2026",
    type: "image",
    file: c7,
  },

];

const STORAGE_KEY = "portfolio.certificates.uploads.v1"; // only stores user uploads now

function Certificates() {
  const [uploaded, setUploaded] = useState<Certificate[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [preview, setPreview] = useState<Certificate | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Load only the uploaded certs from localStorage. Defaults are never
  // read from storage, so they always reflect the latest imports.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      setUploaded(raw ? (JSON.parse(raw) as Certificate[]) : []);
    } catch {
      setUploaded([]);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(uploaded));
  }, [uploaded, loaded]);

  // Combine at render time: fresh defaults + persisted uploads.
  const certs = [...uploaded, ...defaults];

  const addCert = (c: Certificate) => setUploaded((prev) => [c, ...prev]);
  const removeCert = (id: string) => setUploaded((prev) => prev.filter((c) => c.id !== id));

  return (
    <main>
    <BackgroundBeams>
      
    </BackgroundBeams>
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <header className="animate-fade-up flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold text-foreground md:text-5xl"><ColourfulText text="Certificates"></ColourfulText></h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Courses, credentials, and awards. Uploaded certificates are saved
            in your browser.
          </p>
        </div>
        
      </header>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((c) => {
          const isUploaded = uploaded.some((u) => u.id === c.id);
          return (
            <div
              key={c.id}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
            >
              <button
                onClick={() => setPreview(c)}
                className="block w-full text-left"
                aria-label={`Preview ${c.title}`}
              >
                <img src={c.file} alt={c.title} className="h-44 w-full object-cover" />
              </button>
              <div className="p-5">
                <div className="flex items-start gap-2">
                  <Award size={16} className="mt-1 shrink-0 text-primary" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{c.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{c.date}</p>
                  </div>
                </div>
              </div>
              {/* Only uploaded certs can be deleted; seed/default certs are fixed */}
              {isUploaded && (
                <button
                  onClick={() => removeCert(c.id)}
                  aria-label="Delete certificate"
                  className="absolute right-3 top-3 rounded-full bg-background/90 p-1.5 text-muted-foreground opacity-0 shadow transition hover:text-destructive group-hover:opacity-100"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          );
        })}
      </div>
{/* 
      {preview && <PreviewModal cert={preview} onClose={() => setPreview(null)} />}
      {showForm && (
        <UploadModal
          onClose={() => setShowForm(false)}
          onSave={(c) => {
            addCert(c);
            setShowForm(false);
          }}
        />
      )} */}
    </div>
    </main>
  );
}

function PreviewModal({ cert, onClose }: { cert: Certificate; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-2xl bg-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 rounded-full bg-background/90 p-2 text-foreground shadow"
        >
          <X size={16} />
        </button>
        <img src={cert.file} alt={cert.title} className="max-h-[70vh] w-full object-contain" />
        <div className="border-t border-border p-5">
          <h3 className="text-lg font-semibold text-foreground">{cert.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {cert.issuer} · {cert.date}
          </p>
        </div>
      </div>
    </div>
  );
}

// function UploadModal({
//   onClose,
//   onSave,
// }: {
//   onClose: () => void;
//   onSave: (c: Certificate) => void;
// }) {
//   const [title, setTitle] = useState("");
//   const [issuer, setIssuer] = useState("");
//   const [date, setDate] = useState("");
//   const [image, setImage] = useState<string>("");
//   const [error, setError] = useState("");
//   const fileRef = useRef<HTMLInputElement>(null);

//   const handleFile = (file: File) => {
//     if (!file.type.startsWith("image/")) {
//       setError("Please choose an image file.");
//       return;
//     }
//     if (file.size > 5 * 1024 * 1024) {
//       setError("Image must be under 5 MB.");
//       return;
//     }
//     const reader = new FileReader();
//     reader.onload = () => setImage(String(reader.result));
//     reader.readAsDataURL(file);
//   };

//   const submit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!title.trim() || !image) {
//       setError("Title and image are required.");
//       return;
//     }
//     onSave({
//       id: crypto.randomUUID(),
//       title: title.trim().slice(0, 120),
//       issuer: issuer.trim().slice(0, 120) || "—",
//       date: date.trim().slice(0, 40) || "—",
//       type: "image",
//       file: image,
//     });
//   };

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4"
//       onClick={onClose}
//     >
//       <form
//         onSubmit={submit}
//         onClick={(e) => e.stopPropagation()}
//         className="w-full max-w-md space-y-4 rounded-2xl bg-card p-6 shadow-[var(--shadow-soft)]"
//       >
//         <div className="flex items-center justify-between">
//           <h3 className="text-lg font-semibold text-foreground">Upload Certificate</h3>
//           <button type="button" onClick={onClose} aria-label="Close" className="text-muted-foreground">
//             <X size={18} />
//           </button>
//         </div>

//         <button
//           type="button"
//           onClick={() => fileRef.current?.click()}
//           className="flex h-40 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-secondary/40 text-sm text-muted-foreground transition hover:border-primary hover:text-primary"
//         >
//           {image ? (
//             <img src={image} alt="Preview" className="h-full w-full rounded-lg object-contain" />
//           ) : (
//             <>
//               <Upload size={20} />
//               <span>Click to select an image</span>
//             </>
//           )}
//         </button>
//         <input
//           ref={fileRef}
//           type="file"
//           accept="image/*"
//           className="hidden"
//           onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
//         />

//         <Field label="Title" value={title} onChange={setTitle} placeholder="e.g. AWS Certified Cloud Practitioner" />
//         <Field label="Issuer" value={issuer} onChange={setIssuer} placeholder="e.g. Amazon Web Services" />
//         <Field label="Date" value={date} onChange={setDate} placeholder="e.g. Jun 2024" />

//         {error && <p className="text-sm text-destructive">{error}</p>}

//         <button
//           type="submit"
//           className="w-full rounded-full bg-primary py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
//         >
//           Save Certificate
//         </button>
//       </form>
//     </div>
//   );
// }

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-muted-foreground">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
      />
    </label>
  );
}