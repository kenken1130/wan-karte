import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { ja } from "date-fns/locale";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Instagram,
  Star,
  ChevronRight,
  ShoppingBag,
  Heart,
  Calendar,
  FileText,
  Sparkles,
  PawPrint,
} from "lucide-react";
import Link from "next/link";

async function getOwner(id: number) {
  return prisma.owner.findUnique({
    where: { id },
    include: {
      pets: true,
      purchases: {
        include: { pet: true },
        orderBy: { purchaseDate: "desc" },
      },
      letters: { orderBy: { sentDate: "desc" } },
      eventVisits: { orderBy: { eventDate: "desc" } },
      photos: true,
      customFields: true,
    },
  });
}

function SpeciesEmoji({ species }: { species: string }) {
  const s = species.toLowerCase();
  if (s === "dog" || s === "犬") return <>🐕</>;
  if (s === "cat" || s === "猫") return <>🐈</>;
  return <>🐾</>;
}

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ownerId = parseInt(id, 10);
  if (isNaN(ownerId)) notFound();

  const owner = await getOwner(ownerId);
  if (!owner) notFound();

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/customers" className="hover:text-amber-600 transition-colors">
          顧客一覧
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">{owner.name}</span>
      </nav>

      {/* Page Header */}
      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-sm">
            {owner.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-3xl font-bold text-gray-900">{owner.name}</h1>
              {owner.isAmbassador && (
                <Badge className="bg-amber-100 text-amber-700 border-amber-200 gap-1 text-sm px-3 py-1">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  アンバサダー
                </Badge>
              )}
            </div>
            <p className="text-sm text-gray-400 mt-1">
              登録日:{" "}
              {format(new Date(owner.createdAt), "yyyy年M月d日", { locale: ja })}
            </p>
          </div>
        </div>
        <Link
          href={`/customers/${owner.id}/edit`}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-200 hover:border-amber-400 text-gray-700 hover:text-amber-700 rounded-xl font-medium text-sm transition-all"
        >
          編集
        </Link>
      </div>

      <div className="space-y-6">
        {/* Section 1: 基本情報 */}
        <Card className="border-2 border-gray-100">
          <CardHeader className="border-b border-gray-100 pb-4">
            <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
              <FileText className="w-5 h-5 text-amber-500" />
              基本情報
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8">
              {owner.phone && (
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                    <Phone className="w-3.5 h-3.5" />
                    電話番号
                  </dt>
                  <dd>
                    <a
                      href={`tel:${owner.phone}`}
                      className="text-base font-medium text-amber-600 hover:text-amber-700 hover:underline"
                    >
                      {owner.phone}
                    </a>
                  </dd>
                </div>
              )}

              {owner.email && (
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                    <Mail className="w-3.5 h-3.5" />
                    メールアドレス
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${owner.email}`}
                      className="text-base font-medium text-amber-600 hover:text-amber-700 hover:underline break-all"
                    >
                      {owner.email}
                    </a>
                  </dd>
                </div>
              )}

              {owner.lineId && (
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                    <MessageSquare className="w-3.5 h-3.5" />
                    LINE ID
                  </dt>
                  <dd className="text-base font-medium text-gray-800 font-mono">
                    {owner.lineId}
                  </dd>
                </div>
              )}

              {owner.instagramId && (
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                    <Instagram className="w-3.5 h-3.5" />
                    Instagram
                  </dt>
                  <dd>
                    {owner.instagramUrl ? (
                      <a
                        href={owner.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-medium text-amber-600 hover:text-amber-700 hover:underline"
                      >
                        @{owner.instagramId}
                      </a>
                    ) : (
                      <span className="text-base font-medium text-gray-800">
                        @{owner.instagramId}
                      </span>
                    )}
                  </dd>
                </div>
              )}

              {owner.address && (
                <div className="sm:col-span-2">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    住所
                  </dt>
                  <dd className="text-base font-medium text-gray-800">
                    {owner.address}
                  </dd>
                </div>
              )}

              {owner.isAmbassador && owner.ambassadorSince && (
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                    <Star className="w-3.5 h-3.5" />
                    アンバサダー開始日
                  </dt>
                  <dd className="text-base font-medium text-gray-800">
                    {format(new Date(owner.ambassadorSince), "yyyy年M月d日", {
                      locale: ja,
                    })}
                  </dd>
                </div>
              )}

              {owner.notes && (
                <div className="sm:col-span-2">
                  <dt className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                    メモ
                  </dt>
                  <dd className="text-base text-gray-700 whitespace-pre-wrap bg-amber-50 rounded-xl p-4 border border-amber-100">
                    {owner.notes}
                  </dd>
                </div>
              )}

              {!owner.phone &&
                !owner.email &&
                !owner.lineId &&
                !owner.instagramId &&
                !owner.address &&
                !owner.notes && (
                  <div className="sm:col-span-2 text-center py-4 text-gray-400">
                    基本情報が登録されていません
                  </div>
                )}
            </dl>
          </CardContent>
        </Card>

        {/* Section 2: ペット */}
        <Card className="border-2 border-gray-100">
          <CardHeader className="border-b border-gray-100 pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
                <PawPrint className="w-5 h-5 text-amber-500" />
                ペット
                <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-xs">
                  {owner.pets.length}頭
                </Badge>
              </CardTitle>
              <button
                disabled
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-400 border-2 border-dashed border-gray-200 rounded-xl cursor-not-allowed"
              >
                + ペットを追加
              </button>
            </div>
          </CardHeader>
          <CardContent className="pt-5">
            {owner.pets.length === 0 ? (
              <p className="text-center text-gray-400 py-6">
                ペットが登録されていません
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {owner.pets.map((pet) => (
                  <div
                    key={pet.id}
                    className="bg-amber-50 border border-amber-100 rounded-2xl p-4"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">
                        <SpeciesEmoji species={pet.species} />
                      </span>
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">
                          {pet.name}
                        </h3>
                        {pet.breed && (
                          <p className="text-sm text-gray-500">{pet.breed}</p>
                        )}
                      </div>
                    </div>
                    <div className="space-y-1.5 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400 w-16 shrink-0">性別</span>
                        <span className="font-medium text-gray-700">
                          {pet.gender}
                        </span>
                      </div>
                      {pet.birthday && (
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400 w-16 shrink-0">
                            誕生日
                          </span>
                          <span className="font-medium text-gray-700">
                            {format(new Date(pet.birthday), "yyyy年M月d日", {
                              locale: ja,
                            })}
                          </span>
                        </div>
                      )}
                      {pet.allergies && (
                        <div className="flex items-start gap-2">
                          <span className="text-gray-400 w-16 shrink-0">
                            アレルギー
                          </span>
                          <span className="font-medium text-red-600">
                            {pet.allergies}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Section 3: 購入履歴 */}
        <Card className="border-2 border-gray-100">
          <CardHeader className="border-b border-gray-100 pb-4">
            <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
              <ShoppingBag className="w-5 h-5 text-amber-500" />
              購入履歴
              <Badge className="bg-green-100 text-green-700 border-green-200 text-xs">
                {owner.purchases.length}件
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5">
            {owner.purchases.length === 0 ? (
              <p className="text-center text-gray-400 py-6">
                購入履歴がありません
              </p>
            ) : (
              <div className="overflow-x-auto -mx-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-6 pb-3">
                        日付
                      </th>
                      <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-3 pb-3">
                        商品名
                      </th>
                      <th className="text-right text-xs font-semibold text-gray-400 uppercase tracking-wide px-3 pb-3">
                        金額
                      </th>
                      <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-3 pb-3">
                        購入元
                      </th>
                      <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-3 pb-3">
                        イベント
                      </th>
                      <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide px-6 pb-3">
                        ペット
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {owner.purchases.map((purchase) => (
                      <tr
                        key={purchase.id}
                        className="hover:bg-amber-50/50 transition-colors"
                      >
                        <td className="px-6 py-3 text-gray-500 whitespace-nowrap">
                          {format(
                            new Date(purchase.purchaseDate),
                            "yyyy/M/d",
                            { locale: ja }
                          )}
                        </td>
                        <td className="px-3 py-3 font-medium text-gray-900">
                          {purchase.productName}
                        </td>
                        <td className="px-3 py-3 text-right font-bold text-gray-900 whitespace-nowrap">
                          ¥{purchase.price.toLocaleString()}
                        </td>
                        <td className="px-3 py-3">
                          <Badge
                            className={
                              purchase.source === "online" ||
                              purchase.source === "オンライン"
                                ? "bg-blue-100 text-blue-700 border-blue-200"
                                : "bg-purple-100 text-purple-700 border-purple-200"
                            }
                          >
                            {purchase.source === "online"
                              ? "オンライン"
                              : purchase.source === "event"
                              ? "イベント"
                              : purchase.source}
                          </Badge>
                        </td>
                        <td className="px-3 py-3 text-gray-500">
                          {purchase.eventName || "—"}
                        </td>
                        <td className="px-6 py-3 text-gray-500">
                          {purchase.pet ? purchase.pet.name : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Section 4: お手紙 */}
        <Card className="border-2 border-gray-100">
          <CardHeader className="border-b border-gray-100 pb-4">
            <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
              <Heart className="w-5 h-5 text-amber-500" />
              お手紙
              <Badge className="bg-rose-100 text-rose-700 border-rose-200 text-xs">
                {owner.letters.length}通
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5">
            {owner.letters.length === 0 ? (
              <p className="text-center text-gray-400 py-6">
                お手紙の記録がありません
              </p>
            ) : (
              <div className="space-y-3">
                {owner.letters.map((letter) => (
                  <div
                    key={letter.id}
                    className="bg-rose-50 border border-rose-100 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-3.5 h-3.5 text-rose-400" />
                      <span className="text-xs font-semibold text-rose-400">
                        {format(new Date(letter.sentDate), "yyyy年M月d日", {
                          locale: ja,
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 line-clamp-3 whitespace-pre-wrap">
                      {letter.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Section 5: イベント参加 */}
        <Card className="border-2 border-gray-100">
          <CardHeader className="border-b border-gray-100 pb-4">
            <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
              <Sparkles className="w-5 h-5 text-amber-500" />
              イベント参加
              <Badge className="bg-purple-100 text-purple-700 border-purple-200 text-xs">
                {owner.eventVisits.length}回
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5">
            {owner.eventVisits.length === 0 ? (
              <p className="text-center text-gray-400 py-6">
                イベント参加の記録がありません
              </p>
            ) : (
              <div className="space-y-3">
                {owner.eventVisits.map((visit) => (
                  <div
                    key={visit.id}
                    className="border border-gray-100 rounded-xl p-4 hover:bg-amber-50/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">
                          {visit.eventName}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                          <Calendar className="w-3 h-3" />
                          {format(new Date(visit.eventDate), "yyyy年M月d日", {
                            locale: ja,
                          })}
                        </div>
                        {visit.notes && (
                          <p className="text-sm text-gray-600 mb-2">
                            {visit.notes}
                          </p>
                        )}
                        {visit.purchasedItems && (
                          <div className="flex items-center gap-1.5 mt-2">
                            <ShoppingBag className="w-3.5 h-3.5 text-green-500" />
                            <span className="text-xs font-medium text-green-700 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">
                              {visit.purchasedItems}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Section 6: カスタム項目 */}
        {owner.customFields.length > 0 && (
          <Card className="border-2 border-gray-100">
            <CardHeader className="border-b border-gray-100 pb-4">
              <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
                <FileText className="w-5 h-5 text-amber-500" />
                カスタム項目
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-5">
              <div className="overflow-x-auto -mx-6">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-gray-50">
                    {owner.customFields.map((field) => (
                      <tr key={field.id} className="hover:bg-gray-50/50">
                        <td className="px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide w-40">
                          {field.fieldName}
                        </td>
                        <td className="px-6 py-3 font-medium text-gray-800">
                          {field.fieldValue}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
