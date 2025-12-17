"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, Loader2, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface UploadResult {
  fileName: string;
  success: boolean;
  error?: string;
  chunksCount?: number;
}

interface DocumentUploadProps {
  onUploadComplete: () => void;
}

export function DocumentUpload({ onUploadComplete }: DocumentUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [results, setResults] = useState<UploadResult[]>([]);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;

      setIsUploading(true);
      setResults([]);

      const formData = new FormData();
      acceptedFiles.forEach((file) => {
        formData.append("files", file);
      });

      try {
        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        const data = await response.json();

        if (data.results) {
          setResults(data.results);
          onUploadComplete();
        } else if (data.error) {
          setResults(
            acceptedFiles.map((file) => ({
              fileName: file.name,
              success: false,
              error: data.error,
            }))
          );
        }
      } catch {
        setResults(
          acceptedFiles.map((file) => ({
            fileName: file.name,
            success: false,
            error: "Upload failed. Is Qdrant running?",
          }))
        );
      } finally {
        setIsUploading(false);
      }
    },
    [onUploadComplete]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "text/plain": [".txt"],
      "text/markdown": [".md", ".markdown"],
    },
    disabled: isUploading,
  });

  return (
    <Card>
      <CardContent className="p-4">
        <div
          {...getRootProps()}
          className={cn(
            "border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors",
            isDragActive
              ? "border-primary bg-primary/5"
              : "border-muted-foreground/25 hover:border-primary/50",
            isUploading && "pointer-events-none opacity-50"
          )}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-2">
            {isUploading ? (
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            ) : (
              <Upload className="h-8 w-8 text-muted-foreground" />
            )}
            <div className="text-sm">
              {isDragActive ? (
                <p className="text-primary">Drop files here...</p>
              ) : (
                <p className="text-muted-foreground">
                  Drag & drop files here, or click to select
                </p>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Supports PDF, TXT, and Markdown files
            </p>
          </div>
        </div>

        {results.length > 0 && (
          <div className="mt-4 space-y-2">
            {results.map((result, index) => (
              <div
                key={index}
                className={cn(
                  "flex items-center gap-2 p-2 rounded text-sm",
                  result.success ? "bg-green-500/10" : "bg-destructive/10"
                )}
              >
                {result.success ? (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                ) : (
                  <XCircle className="h-4 w-4 text-destructive" />
                )}
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="flex-1 truncate">{result.fileName}</span>
                {result.success ? (
                  <span className="text-xs text-muted-foreground">
                    {result.chunksCount} chunks
                  </span>
                ) : (
                  <span className="text-xs text-destructive">
                    {result.error}
                  </span>
                )}
              </div>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setResults([])}
              className="w-full"
            >
              Clear
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
