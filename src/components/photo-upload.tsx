"use client";

import { useState, useRef } from "react";
import { Camera, Upload, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Pet {
  id: number;
  name: string;
}

interface Purchase {
  id: number;
  productName: string;
}

interface PhotoUploadProps {
  ownerId: number;
  pets?: Pet[];
  purchases?: Purchase[];
  onUploaded?: () => void;
}

export function PhotoUpload({
  ownerId,
  pets = [],
  purchases = [],
  onUploaded,
}: PhotoUploadProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  const [petId, setPetId] = useState("");
  const [purchaseId, setPurchaseId] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (selected.size > 10 * 1024 * 1024) {
      setError("ファイルサイズは10MB以下にしてください");
      return;
    }

    setFile(selected);
    setError("");
    const reader = new FileReader();
    reader.onload = (ev) => setPreview(ev.target?.result as string);
    reader.readAsDataURL(selected);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("ownerId", String(ownerId));
      if (petId) formData.append("petId", petId);
      if (purchaseId) formData.append("purchaseId", purchaseId);
      if (caption.trim()) formData.append("caption", caption.trim());

      const res = await fetch("/api/photos", { method: "POST", body: formData });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "アップロードに失敗しました");
      }

      // Reset
      setFile(null);
      setPreview(null);
      setCaption("");
      setPetId("");
      setPurchaseId("");
      setIsOpen(false);
      onUploaded?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "エラーが発生しました");
    } finally {
      setUploading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setCaption("");
    setPetId("");
    setPurchaseId("");
    setError("");
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="h-12 px-6 text-lg bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold gap-2"
      >
        <Camera className="w-5 h-5" />
        写真を追加
      </Button>
    );
  }

  return (
    <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
          <Camera className="w-5 h-5 text-amber-500" />
          写真をアップロード
        </h3>
        <button onClick={reset} className="text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
      </div>

      {!preview ? (
        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-amber-300 rounded-xl p-8 text-center cursor-pointer hover:bg-amber-100/50 transition-colors"
        >
          <Upload className="w-10 h-10 text-amber-400 mx-auto mb-3" />
          <p className="text-amber-700 font-medium text-lg">
            タップして写真を選択
          </p>
          <p className="text-amber-500 text-sm mt-1">
            JPEG, PNG, WebP, GIF（10MBまで）
          </p>
        </div>
      ) : (
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt="プレビュー"
            className="w-full max-h-64 object-contain rounded-xl bg-gray-100"
          />
          <button
            onClick={() => {
              setFile(null);
              setPreview(null);
            }}
            className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1.5 hover:bg-black/70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={handleFileSelect}
        className="hidden"
      />

      <input
        type="text"
        placeholder="キャプション（任意）"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 text-base focus:outline-none focus:border-amber-400"
      />

      <div className="grid grid-cols-2 gap-3">
        {pets.length > 0 && (
          <select
            value={petId}
            onChange={(e) => setPetId(e.target.value)}
            className="h-12 px-4 rounded-xl border-2 border-gray-200 text-base focus:outline-none focus:border-amber-400 bg-white"
          >
            <option value="">ペットを選択</option>
            {pets.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        )}
        {purchases.length > 0 && (
          <select
            value={purchaseId}
            onChange={(e) => setPurchaseId(e.target.value)}
            className="h-12 px-4 rounded-xl border-2 border-gray-200 text-base focus:outline-none focus:border-amber-400 bg-white"
          >
            <option value="">購入を紐付け</option>
            {purchases.map((p) => (
              <option key={p.id} value={p.id}>
                {p.productName}
              </option>
            ))}
          </select>
        )}
      </div>

      {error && (
        <p className="text-red-600 text-sm font-medium bg-red-50 rounded-lg p-3">
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <Button
          onClick={handleUpload}
          disabled={!file || uploading}
          className="flex-1 h-12 text-lg bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold"
        >
          {uploading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              アップロード中...
            </>
          ) : (
            <>
              <Upload className="w-5 h-5" />
              アップロード
            </>
          )}
        </Button>
        <Button
          onClick={reset}
          variant="outline"
          className="h-12 px-6 text-lg rounded-xl font-bold"
        >
          キャンセル
        </Button>
      </div>
    </div>
  );
}
