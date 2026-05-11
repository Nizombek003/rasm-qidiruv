"use client";

import { motion } from "framer-motion";
import { Camera, Image as ImageIcon, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { validateImageFile } from "@/lib/file-validation";
import { Button } from "@/components/ui/button";

type UploadZoneProps = {
  onUpload: (file: File) => void;
  disabled?: boolean;
};

export function UploadZone({ onUpload, disabled }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const submitFile = (file?: File) => {
    if (!file) return;
    const error = validateImageFile(file);
    if (error) {
      toast.error(error);
      return;
    }
    onUpload(file);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        submitFile(event.dataTransfer.files[0]);
      }}
      className={`relative overflow-hidden rounded-3xl border-2 border-dashed p-8 text-center transition-all sm:p-12 ${
        isDragging
          ? "border-[#06B6D4] bg-[rgba(6,182,212,0.1)] shadow-[0_0_46px_rgba(6,182,212,0.25)]"
          : "border-[rgba(139,92,246,0.34)] bg-[#111827]/80 hover:border-[rgba(139,92,246,0.72)]"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        disabled={disabled}
        onChange={(event) => submitFile(event.target.files?.[0])}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.07)_1px,transparent_1px)] bg-[size:42px_42px] opacity-50" />
      <div className="relative mx-auto flex max-w-xl flex-col items-center gap-6">
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2.4, repeat: Infinity }} className="relative">
          <div className="absolute inset-0 rounded-full bg-[#8B5CF6] blur-2xl opacity-50" />
          <div className="relative rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] p-7">
            <Upload className="h-12 w-12" />
          </div>
        </motion.div>
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">Rasm yuklash</h2>
          <p className="mt-2 text-white/62">Rasmni bu yerga tashlang yoki fayl tanlang. AI mahsulotga mos kalit so'zlarni yaratadi.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="button" onClick={() => inputRef.current?.click()} disabled={disabled}>
            <ImageIcon className="h-5 w-5" />
            Fayl tanlash
          </Button>
          <Button type="button" variant="outline" onClick={() => inputRef.current?.click()} disabled={disabled}>
            <Camera className="h-5 w-5" />
            Kamera
          </Button>
        </div>
        <p className="text-sm text-white/40">PNG, JPG, WEBP yoki GIF. Maksimal hajm 10MB.</p>
      </div>
    </motion.div>
  );
}
