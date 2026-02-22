import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, Database, BookOpen, Info } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">設定</h1>
        </div>
        <p className="text-gray-500 mt-1">システム情報と使い方のガイドです</p>
      </div>

      <div className="space-y-6">
        {/* System Info */}
        <Card className="border border-amber-100">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
              <Info className="w-5 h-5 text-amber-500" />
              システム情報
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
              <span className="text-gray-500 font-medium">システム名</span>
              <span className="text-gray-900 font-bold">わんカルテ</span>

              <span className="text-gray-500 font-medium">バージョン</span>
              <span className="text-gray-900">
                <span className="inline-flex items-center px-2 py-0.5 bg-amber-100 text-amber-700 rounded text-xs font-mono font-bold">
                  v1.0.0
                </span>
              </span>

              <span className="text-gray-500 font-medium">説明</span>
              <span className="text-gray-700 leading-relaxed">
                わんカルテはペットショップ・サロン向けのスタッフ専用内部管理ツールです。
                顧客・ペット情報の管理、購入履歴の記録、イベント参加履歴の追跡、
                アンバサダーの管理などを一元的に行えます。
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card className="border border-amber-100">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
              <Database className="w-5 h-5 text-amber-500" />
              データ管理
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <p className="font-medium text-amber-800 mb-1">データベースについて</p>
              <p className="text-amber-700 leading-relaxed">
                本システムはローカルの SQLite データベース（<code className="bg-amber-100 px-1 py-0.5 rounded font-mono text-xs">dev.db</code>）を使用しています。
                データはサーバー上にローカル保存されており、外部には送信されません。
              </p>
            </div>
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
              <p className="font-medium text-gray-700 mb-1">バックアップ</p>
              <p className="text-gray-600 leading-relaxed">
                定期的にデータベースファイルをバックアップしてください。
                プロジェクトルートにある <code className="bg-gray-100 px-1 py-0.5 rounded font-mono text-xs">dev.db</code> ファイルをコピーすることでバックアップできます。
              </p>
            </div>
          </CardContent>
        </Card>

        {/* How to use */}
        <Card className="border border-amber-100">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
              <BookOpen className="w-5 h-5 text-amber-500" />
              使い方
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-4">
            <ul className="space-y-3">
              {[
                {
                  icon: "👥",
                  title: "顧客管理",
                  desc: "サイドバーの「顧客一覧」から顧客の追加・編集・検索ができます。顧客ページでは購入履歴、ペット情報、イベント参加記録をまとめて確認できます。",
                },
                {
                  icon: "🐾",
                  title: "ペット管理",
                  desc: "「ペット一覧」で登録されているすべてのペットを確認できます。ペットの追加は各顧客のプロフィールページから行ってください。",
                },
                {
                  icon: "🛍️",
                  title: "購入履歴",
                  desc: "「購入履歴」では全顧客の購入記録を日付順に一覧できます。購入の追加は顧客プロフィールページから行います。",
                },
                {
                  icon: "📅",
                  title: "イベント管理",
                  desc: "「イベント一覧」でイベントごとの参加者を確認できます。イベント参加記録は顧客プロフィールページから追加します。",
                },
                {
                  icon: "⭐",
                  title: "アンバサダー管理",
                  desc: "「アンバサダー一覧」でアンバサダーに設定された顧客を確認できます。アンバサダー設定は顧客プロフィールの編集から行えます。",
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-3 p-3 bg-gray-50 rounded-xl">
                  <span className="text-xl shrink-0 mt-0.5">{item.icon}</span>
                  <div>
                    <p className="font-bold text-gray-800 mb-0.5">{item.title}</p>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
