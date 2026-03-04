import { PdfUploader } from "@/components/PdfUploader";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center gap-8 py-16 px-8 bg-white dark:bg-black">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100">
            PDF Filler
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Lade dein PDF hoch und fülle es aus
          </p>
        </div>

        <PdfUploader />
      </main>
    </div>
  );
}
