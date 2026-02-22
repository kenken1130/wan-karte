"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UserPlus, ArrowLeft, Loader2, AlertCircle, Star } from "lucide-react";
import Link from "next/link";

interface FormData {
  name: string;
  phone: string;
  email: string;
  lineId: string;
  instagramId: string;
  instagramUrl: string;
  address: string;
  notes: string;
  isAmbassador: boolean;
  ambassadorSince: string;
}

const initialFormData: FormData = {
  name: "",
  phone: "",
  email: "",
  lineId: "",
  instagramId: "",
  instagramUrl: "",
  address: "",
  notes: "",
  isAmbassador: false,
  ambassadorSince: "",
};

export default function NewCustomerPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const target = e.target as HTMLInputElement;
    const { name, value, type } = target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? target.checked : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim()) {
      setError("名前は必須です");
      return;
    }

    setIsLoading(true);
    try {
      const body: Record<string, unknown> = {
        name: formData.name.trim(),
        phone: formData.phone.trim() || null,
        email: formData.email.trim() || null,
        lineId: formData.lineId.trim() || null,
        instagramId: formData.instagramId.trim() || null,
        instagramUrl: formData.instagramUrl.trim() || null,
        address: formData.address.trim() || null,
        notes: formData.notes.trim() || null,
        isAmbassador: formData.isAmbassador,
        ambassadorSince:
          formData.isAmbassador && formData.ambassadorSince
            ? new Date(formData.ambassadorSince).toISOString()
            : null,
      };

      const res = await fetch("/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "登録に失敗しました");
        return;
      }

      router.push(`/customers/${data.id}`);
    } catch {
      setError("サーバーエラーが発生しました。もう一度お試しください。");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      {/* Page Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
          <UserPlus className="w-5 h-5 text-amber-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">新規顧客登録</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            顧客情報を入力してください
          </p>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="flex items-center gap-3 bg-red-50 border-2 border-red-200 text-red-700 rounded-xl p-4 mb-6">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span className="font-medium">{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <Card className="border-2 border-gray-100 mb-4">
          <CardHeader className="border-b border-gray-100 pb-4">
            <CardTitle className="text-base text-gray-700">基本情報</CardTitle>
          </CardHeader>
          <CardContent className="pt-5 space-y-5">
            {/* 名前 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                名前{" "}
                <Badge className="bg-red-100 text-red-600 border-red-200 text-xs ml-1">
                  必須
                </Badge>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="例：山田 花子"
                required
                className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 bg-white text-base focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all placeholder:text-gray-300"
              />
            </div>

            {/* 電話番号 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                電話番号
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="例：090-1234-5678"
                className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 bg-white text-base focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all placeholder:text-gray-300"
              />
            </div>

            {/* メールアドレス */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                メールアドレス
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="例：hanako@example.com"
                className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 bg-white text-base focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all placeholder:text-gray-300"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-gray-100 mb-4">
          <CardHeader className="border-b border-gray-100 pb-4">
            <CardTitle className="text-base text-gray-700">SNS情報</CardTitle>
          </CardHeader>
          <CardContent className="pt-5 space-y-5">
            {/* LINE ID */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                LINE ID
              </label>
              <input
                type="text"
                name="lineId"
                value={formData.lineId}
                onChange={handleChange}
                placeholder="例：hanako_yamada"
                className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 bg-white text-base focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all placeholder:text-gray-300"
              />
            </div>

            {/* Instagram ID */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Instagram ID
              </label>
              <input
                type="text"
                name="instagramId"
                value={formData.instagramId}
                onChange={handleChange}
                placeholder="例：hanako_dog"
                className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 bg-white text-base focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all placeholder:text-gray-300"
              />
            </div>

            {/* Instagram URL */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Instagram URL
              </label>
              <input
                type="url"
                name="instagramUrl"
                value={formData.instagramUrl}
                onChange={handleChange}
                placeholder="例：https://www.instagram.com/hanako_dog/"
                className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 bg-white text-base focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all placeholder:text-gray-300"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-gray-100 mb-4">
          <CardHeader className="border-b border-gray-100 pb-4">
            <CardTitle className="text-base text-gray-700">その他</CardTitle>
          </CardHeader>
          <CardContent className="pt-5 space-y-5">
            {/* 住所 */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                住所
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="例：東京都渋谷区..."
                className="w-full h-12 px-4 rounded-xl border-2 border-gray-200 bg-white text-base focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all placeholder:text-gray-300"
              />
            </div>

            {/* メモ */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                メモ
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="顧客に関するメモを自由に入力..."
                rows={4}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white text-base focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all placeholder:text-gray-300 resize-none"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-100 bg-amber-50/30 mb-8">
          <CardHeader className="border-b border-amber-100 pb-4">
            <CardTitle className="flex items-center gap-2 text-base text-gray-700">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              アンバサダー設定
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5 space-y-4">
            {/* アンバサダー チェックボックス */}
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  name="isAmbassador"
                  checked={formData.isAmbassador}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div
                  className={`w-12 h-6 rounded-full transition-colors ${
                    formData.isAmbassador ? "bg-amber-500" : "bg-gray-200"
                  }`}
                >
                  <div
                    className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform absolute top-0.5 ${
                      formData.isAmbassador ? "translate-x-6.5" : "translate-x-0.5"
                    }`}
                  />
                </div>
              </div>
              <span className="text-base font-medium text-gray-700 group-hover:text-amber-700 transition-colors">
                アンバサダーとして登録する
              </span>
            </label>

            {/* アンバサダー開始日 (conditional) */}
            {formData.isAmbassador && (
              <div className="pl-15">
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  アンバサダー開始日
                </label>
                <input
                  type="date"
                  name="ambassadorSince"
                  value={formData.ambassadorSince}
                  onChange={handleChange}
                  className="h-12 px-4 rounded-xl border-2 border-amber-200 bg-white text-base focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all"
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 h-14 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 text-white font-bold text-lg rounded-2xl transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                登録中...
              </>
            ) : (
              "登録する"
            )}
          </button>
          <Link
            href="/customers"
            className="flex items-center gap-2 px-6 h-14 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-800 font-medium rounded-2xl transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            キャンセル
          </Link>
        </div>
      </form>
    </div>
  );
}
