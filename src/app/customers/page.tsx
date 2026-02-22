import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Users, Search, Phone, Mail, Star, Plus } from "lucide-react";
import Link from "next/link";

async function getOwners(query?: string) {
  const where = query
    ? {
        OR: [
          { name: { contains: query } },
          { phone: { contains: query } },
          { email: { contains: query } },
        ],
      }
    : undefined;

  return prisma.owner.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: {
          pets: true,
          purchases: true,
        },
      },
    },
  });
}

export default async function CustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const owners = await getOwners(q);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
            <Users className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">顧客一覧</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-sm px-2 py-0.5">
                {owners.length}名
              </Badge>
              {q && (
                <span className="text-sm text-gray-500">
                  「{q}」の検索結果
                </span>
              )}
            </div>
          </div>
        </div>
        <Link
          href="/customers/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-sm transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          新規顧客登録
        </Link>
      </div>

      {/* Search Bar */}
      <form method="GET" action="/customers" className="mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="名前・電話番号・メールアドレスで検索..."
            className="w-full h-14 pl-12 pr-4 text-base rounded-2xl border-2 border-gray-200 bg-white shadow-sm focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all placeholder:text-gray-400"
          />
          {q && (
            <Link
              href="/customers"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600"
            >
              クリア
            </Link>
          )}
        </div>
      </form>

      {/* Customer Grid */}
      {owners.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-gray-300" />
          </div>
          <p className="text-xl font-bold text-gray-400 mb-2">
            {q ? "検索結果がありません" : "顧客が登録されていません"}
          </p>
          <p className="text-gray-400 text-sm">
            {q
              ? "別のキーワードで検索してみてください"
              : "右上の「新規顧客登録」からはじめましょう"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {owners.map((owner) => (
            <Link
              key={owner.id}
              href={`/customers/${owner.id}`}
              className="group block bg-white rounded-2xl border-2 border-gray-100 hover:border-amber-300 hover:shadow-md transition-all p-5"
            >
              {/* Avatar & Ambassador Badge */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-sm">
                  {owner.name.charAt(0)}
                </div>
                {owner.isAmbassador && (
                  <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 rounded-full px-2 py-1">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="text-xs font-bold text-amber-600">
                      アンバサダー
                    </span>
                  </div>
                )}
              </div>

              {/* Name */}
              <h2 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-amber-700 transition-colors">
                {owner.name}
              </h2>

              {/* Contact Info */}
              <div className="space-y-1.5 mb-4">
                {owner.phone && (
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span className="truncate">{owner.phone}</span>
                  </div>
                )}
                {owner.email && (
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span className="truncate">{owner.email}</span>
                  </div>
                )}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                <Badge
                  variant="secondary"
                  className="text-xs bg-blue-50 text-blue-600 border-blue-100"
                >
                  ペット {owner._count.pets}頭
                </Badge>
                <Badge
                  variant="secondary"
                  className="text-xs bg-green-50 text-green-600 border-green-100"
                >
                  購入 {owner._count.purchases}件
                </Badge>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
