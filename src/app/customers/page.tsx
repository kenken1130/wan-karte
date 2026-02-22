import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Search,
  Phone,
  Mail,
  Star,
  Plus,
  PawPrint,
  ShoppingBag,
} from "lucide-react";
import Link from "next/link";

async function getOwners(query?: string, filter?: string) {
  // Build where clause
  const whereConditions: Record<string, unknown>[] = [];

  if (query) {
    whereConditions.push({
      OR: [
        { name: { contains: query } },
        { phone: { contains: query } },
        { email: { contains: query } },
        { pets: { some: { name: { contains: query } } } },
        { pets: { some: { breed: { contains: query } } } },
      ],
    });
  }

  if (filter === "ambassador") {
    whereConditions.push({ isAmbassador: true });
  }

  const where = whereConditions.length > 0 ? { AND: whereConditions } : {};

  return prisma.owner.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      pets: true,
      purchases: {
        orderBy: { purchaseDate: "desc" },
        take: 1,
      },
      photos: {
        orderBy: { uploadedAt: "desc" },
        take: 1,
      },
      _count: {
        select: {
          pets: true,
          purchases: true,
          photos: true,
        },
      },
    },
  });
}

export default async function CustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; filter?: string }>;
}) {
  const { q, filter } = await searchParams;
  const owners = await getOwners(q, filter);

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
            <Users className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              顧客一覧
            </h1>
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
          className="inline-flex items-center gap-2 h-12 px-6 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-lg transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          新規顧客登録
        </Link>
      </div>

      {/* Search Bar */}
      <form method="GET" action="/customers" className="mb-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="飼い主名・ペット名・犬種・電話番号・メールで検索..."
            className="w-full h-14 pl-12 pr-4 text-base rounded-2xl border-2 border-gray-200 bg-white shadow-sm focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-100 transition-all placeholder:text-gray-400"
          />
          {filter && <input type="hidden" name="filter" value={filter} />}
          {q && (
            <Link
              href={`/customers${filter ? `?filter=${filter}` : ""}`}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-600"
            >
              クリア
            </Link>
          )}
        </div>
      </form>

      {/* Filters */}
      <div className="flex gap-2 mb-6 flex-wrap">
        <Link
          href={`/customers${q ? `?q=${q}` : ""}`}
          className={`h-10 px-4 rounded-xl font-bold text-sm inline-flex items-center transition-all ${
            !filter
              ? "bg-amber-500 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-amber-100 hover:text-amber-700"
          }`}
        >
          すべて
        </Link>
        <Link
          href={`/customers?${q ? `q=${q}&` : ""}filter=ambassador`}
          className={`h-10 px-4 rounded-xl font-bold text-sm inline-flex items-center gap-1.5 transition-all ${
            filter === "ambassador"
              ? "bg-amber-500 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-amber-100 hover:text-amber-700"
          }`}
        >
          <Star className="w-4 h-4" />
          アンバサダー
        </Link>
      </div>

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
              : "「新規顧客登録」からはじめましょう"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {owners.map((owner) => {
            const latestPurchase = owner.purchases[0];
            const latestPhoto = owner.photos[0];
            return (
              <Link
                key={owner.id}
                href={`/customers/${owner.id}`}
                className="group block bg-white rounded-2xl border-2 border-gray-100 hover:border-amber-300 hover:shadow-lg transition-all overflow-hidden"
              >
                {/* Photo banner */}
                {latestPhoto ? (
                  <div className="h-32 bg-gray-100 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={latestPhoto.url}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                ) : (
                  <div className="h-8 bg-gradient-to-r from-amber-200 to-amber-100" />
                )}

                <div className="p-5">
                  {/* Avatar & Badge */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-sm -mt-8 border-4 border-white">
                        {owner.name.charAt(0)}
                      </div>
                      <h2 className="text-lg font-bold text-gray-900 group-hover:text-amber-700 transition-colors">
                        {owner.name}
                      </h2>
                    </div>
                    {owner.isAmbassador ? (
                      <Badge className="bg-gradient-to-r from-amber-400 to-yellow-500 text-white border-0 gap-1 text-xs px-2 py-1 shadow-sm">
                        <Star className="w-3 h-3 fill-white" />
                        アンバサダー
                      </Badge>
                    ) : (owner._count?.purchases ?? 0) >= 3 ? (
                      <Badge className="bg-blue-100 text-blue-700 border-blue-200 text-xs px-2 py-1">
                        常連
                      </Badge>
                    ) : null}
                  </div>

                  {/* Pet names */}
                  {owner.pets.length > 0 && (
                    <div className="flex items-center gap-1.5 mb-3 flex-wrap">
                      <PawPrint className="w-4 h-4 text-amber-400" />
                      {owner.pets.map((pet) => (
                        <Badge
                          key={pet.id}
                          className="bg-amber-50 text-amber-700 border-amber-200 text-xs"
                        >
                          {pet.name}
                          {pet.breed && (
                            <span className="text-amber-400 ml-1">
                              ({pet.breed})
                            </span>
                          )}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Contact */}
                  <div className="space-y-1 mb-3">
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

                  {/* Stats + last purchase */}
                  <div className="pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge
                        variant="secondary"
                        className="text-xs bg-blue-50 text-blue-600 border-blue-100"
                      >
                        ペット {owner._count?.pets ?? 0}頭
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="text-xs bg-green-50 text-green-600 border-green-100"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        購入 {owner._count?.purchases ?? 0}件
                      </Badge>
                      {(owner._count?.photos ?? 0) > 0 && (
                        <Badge
                          variant="secondary"
                          className="text-xs bg-purple-50 text-purple-600 border-purple-100"
                        >
                          写真 {owner._count?.photos ?? 0}枚
                        </Badge>
                      )}
                    </div>
                    {latestPurchase && (
                      <p className="text-xs text-gray-400 mt-2">
                        最終購入: {latestPurchase.productName} (
                        {new Date(
                          latestPurchase.purchaseDate
                        ).toLocaleDateString("ja-JP")}
                        )
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
