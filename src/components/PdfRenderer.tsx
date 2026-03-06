"use client";

import { useEffect, useRef, useState } from "react";

interface PdfRendererProps {
  file: File;
  onPdfLoad?: (pdf: any) => void;
}

export function PdfRenderer({ file, onPdfLoad }: PdfRendererProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const pdfRef = useRef<any>(null);
  const pdfjsLibRef = useRef<any>(null);

  useEffect(() => {
    // Dynamically import pdfjs-dist only on client
    const initPdf = async () => {
      const pdfjsLib = await import("pdfjs-dist");
      pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
      pdfjsLibRef.current = pdfjsLib;
      
      return pdfjsLib;
    };

    const renderPdf = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const pdfjsLib = await initPdf();

        // Read file as ArrayBuffer
        const arrayBuffer = await file.arrayBuffer();
        
        // Load PDF document
        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
        const pdf = await loadingTask.promise;
        
        pdfRef.current = pdf;
        setNumPages(pdf.numPages);
        onPdfLoad?.(pdf);

        // Render first page
        await renderPage(pdf, 1);
      } catch (err) {
        console.error("Error loading PDF:", err);
        setError("Fehler beim Laden des PDFs. Bitte versuchen Sie es erneut.");
      } finally {
        setIsLoading(false);
      }
    };

    renderPdf();
  }, [file, onPdfLoad]);

  const renderPage = async (pdf: any, pageNum: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const page = await pdf.getPage(pageNum);
    
    // Set scale for better resolution
    const scale = 1.5;
    const viewport = page.getViewport({ scale });

    // Set canvas dimensions
    canvas.height = viewport.height;
    canvas.width = viewport.width;

    // Render page
    const renderContext = {
      canvasContext: ctx,
      viewport: viewport,
    };

    const renderTask = page.render(renderContext);
    await renderTask.promise;
  };

  const handlePreviousPage = () => {
    if (currentPage > 1 && pdfRef.current) {
      const newPage = currentPage - 1;
      setCurrentPage(newPage);
      renderPage(pdfRef.current, newPage);
    }
  };

  const handleNextPage = () => {
    if (currentPage < numPages && pdfRef.current) {
      const newPage = currentPage + 1;
      setCurrentPage(newPage);
      renderPage(pdfRef.current, newPage);
    }
  };

  return (
    <div className="space-y-4">
      {isLoading && (
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <span className="ml-3 text-zinc-600 dark:text-zinc-400">PDF wird geladen...</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {!isLoading && !error && (
        <>
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage <= 1}
              className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
            >
              ← Zurück
            </button>
            <span className="text-zinc-600 dark:text-zinc-400">
              Seite {currentPage} von {numPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={currentPage >= numPages}
              className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
            >
              Weiter →
            </button>
          </div>

          <div className="flex justify-center overflow-auto max-h-[70vh] border rounded-lg bg-white dark:bg-zinc-900">
            <canvas
              ref={canvasRef}
              className="max-w-full"
              style={{ display: "block" }}
            />
          </div>
        </>
      )}
    </div>
  );
}
