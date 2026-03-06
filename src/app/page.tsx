"use client";

import { useState } from "react";
import { PdfUploader } from "@/components/PdfUploader";
import { PdfRenderer } from "@/components/PdfRenderer";

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [pdfDoc, setPdfDoc] = useState<any>(null);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
  };

  const handlePdfLoad = (pdf: any) => {
    setPdfDoc(pdf);
  };

  const handleClear = () => {
    setSelectedFile(null);
    setPdfDoc(null);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-5xl flex-col items-center gap-8 py-16 px-8 bg-white dark:bg-black">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100">
            PDF Filler
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Lade dein PDF hoch und fülle es aus
          </p>
        </div>

        {!selectedFile ? (
          <PdfUploader onFileSelect={handleFileSelect} />
        ) : (
          <div className="w-full max-w-4xl space-y-6">
            <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
              <div className="flex items-center gap-3">
                <svg 
                  className="w-10 h-10 text-red-500" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM6 20V4h7v5h5v11H6z" />
                </svg>
                <div>
                  <p className="font-medium text-zinc-900 dark:text-zinc-100">
                    {selectedFile.name}
                  </p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <button
                onClick={handleClear}
                className="px-4 py-2 text-sm border border-zinc-300 dark:border-zinc-700 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                Anderes PDF wählen
              </button>
            </div>

            <PdfRenderer file={selectedFile} onPdfLoad={handlePdfLoad} />
          </div>
        )}
      </main>
    </div>
  );
}
