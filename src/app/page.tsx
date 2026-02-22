import { prisma } from "@/lib/prisma";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  ShoppingBag,
  Star,
  CalendarDays,
  Camera,
  UserPlus,
  Plus,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { ja } from "date-fns/locale";

async function getDashboardData() {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const [
    totalOwners,
    totalAmbassadors,
    totalPurchases,
    recentPurchases,
    thisMonthEvents,
    recentCustomers,
    recentPhotos,
    totalPhotos,
  ] = await Promise.all([
    prisma.owner.count(),
    prisma.owner.count({ where: { isAmbassador: true } }),
    prisma.purchase.count(),
    prisma.purchase.findMany({
      take: 5,
      orderBy: { purchaseDate: "desc" },
      include: { owner: true, pet: true },
    }),
    prisma.eventVisit.groupBy({
      by: ["eventName"],
      where: {
        eventDate: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
      },
    }),
    prisma.owner.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { pets: true },
    }),
    prisma.photo.findMany({
      take: 8,
      orderBy: { uploadedAt: "desc" },
      include: { owner: true, pet: true },
    }),
    prisma.photo.count(),
  ]);

  return {
    totalOwners,
    totalAmbassadors,
    totalPurchases,
    recentPurchases,
    thisMonthEventCount: thisMonthEvents.length,
    recentCustomers,
    recentPhotos,
    totalPhotos,
  };
}

export default async function HomePage() {
  const {
    totalOwners,
    totalAmbassadors,
    totalPurchases,
    recentPurchases,
    thisMonthEventCount,
    recentCustomers,
    recentPhotos,
    totalPhotos,
  } = await getDashboardData();

  return (
    <div className="p-4 sm:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
          ダッシュボード
        </h1>
        <p className="text-gray-500">
          {format(new Date(), "yyyy年M月d日（EEEE）", { locale: ja })}
        </p>
      </div>

      {/* Quick Action Buttons - BIG */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Link
          href="/customers/new"
          className="flex items-center gap-4 p-6 bg-gradient-to-br from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-2xl font-bold text-lg transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
        >
          <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
            <UserPlus className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xl font-bold">顧客登録</p>
            <p className="text-amber-100 text-sm font-normal">
              新しいお客様を追加
            </p>
          </div>
        </Link>

        <Link
          href="/purchases"
          className="flex items-center gap-4 p-6 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-2xl font-bold text-lg transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
        >
          <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
            <Plus className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xl font-bold">購入記録</p>
            <p className="text-green-100 text-sm font-normal">
              購入履歴を確認
            </p>
          </div>
        </Link>

        <Link
          href="/customers"
          className="flex items-center gap-4 p-6 bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-2xl font-bold text-lg transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
        >
          <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
            <Camera className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xl font-bold">写真追加</p>
            <p className="text-purple-100 text-sm font-normal">
              顧客を選んで写真追加
            </p>
          </div>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="border-2 border-blue-100 bg-blue-50">
          <CardContent className="p-4 sm:p-6">
            <div className="mb-3">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold text-blue-900">{totalOwners}</p>
            <p className="text-sm text-blue-600 font-medium mt-1">総顧客数</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-100 bg-amber-50">
          <CardContent className="p-4 sm:p-6">
            <div className="mb-3">
              <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center">
                <Star className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold text-amber-900">
              {totalAmbassadors}
            </p>
            <p className="text-sm text-amber-600 font-medium mt-1">
              アンバサダー数
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-100 bg-green-50">
          <CardContent className="p-4 sm:p-6">
            <div className="mb-3">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold text-green-900">
              {totalPurchases}
            </p>
            <p className="text-sm text-green-600 font-medium mt-1">
              総購入件数
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-100 bg-purple-50">
          <CardContent className="p-4 sm:p-6">
            <div className="mb-3">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                <CalendarDays className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold text-purple-900">
              {thisMonthEventCount}
            </p>
            <p className="text-sm text-purple-600 font-medium mt-1">
              今月のイベント
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Photos Carousel */}
      {recentPhotos.length > 0 && (
        <Card className="mb-8 border-2 border-gray-100">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Camera className="w-5 h-5 text-amber-500" />
                最近の写真
                <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-xs">
                  {totalPhotos}枚
                </Badge>
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
              {recentPhotos.map((photo) => (
                <Link
                  key={photo.id}
                  href={`/customers/${photo.ownerId}`}
                  className="flex-shrink-0 group"
                >
                  <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-xl overflow-hidden border-2 border-gray-100 group-hover:border-amber-300 transition-all group-hover:shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.url}
                      alt={photo.caption || "写真"}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="mt-1.5 w-36 sm:w-44">
                    <p className="text-xs text-gray-500 truncate">
                      {photo.owner.name}
                      {photo.pet && ` / ${photo.pet.name}`}
                    </p>
                    {photo.caption && (
                      <p className="text-xs text-gray-400 truncate">
                        {photo.caption}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Purchases */}
        <Card className="border-2 border-gray-100">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-green-500" />
                最近の購入履歴
              </CardTitle>
              <Link
                href="/purchases"
                className="text-sm text-amber-600 hover:underline flex items-center gap-1"
              >
                すべて見る
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentPurchases.length === 0 ? (
              <p className="text-gray-400 text-center py-4">
                購入履歴がありません
              </p>
            ) : (
              recentPurchases.map((purchase) => (
                <Link
                  key={purchase.id}
                  href={`/customers/${purchase.ownerId}`}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900 truncate">
                      {purchase.productName}
                    </p>
                    <p className="text-sm text-gray-500">
                      {purchase.owner.name}
                      {purchase.pet && ` / ${purchase.pet.name}`}
                    </p>
                  </div>
                  <div className="text-right ml-3">
                    <p className="font-bold text-gray-900">
                      ¥{purchase.price.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-400">
                      {format(new Date(purchase.purchaseDate), "M/d", {
                        locale: ja,
                      })}
                    </p>
                  </div>
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        {/* Recent Customers */}
        <Card className="border-2 border-gray-100">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                最近の顧客登録
              </CardTitle>
              <Link
                href="/customers"
                className="text-sm text-amber-600 hover:underline flex items-center gap-1"
              >
                すべて見る
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentCustomers.length === 0 ? (
              <p className="text-gray-400 text-center py-4">
                顧客がいません
              </p>
            ) : (
              recentCustomers.map((owner) => (
                <Link
                  key={owner.id}
                  href={`/customers/${owner.id}`}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                >
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-700 font-bold text-lg flex-shrink-0">
                    {owner.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900">{owner.name}</p>
                    <p className="text-sm text-gray-500">
                      ペット {owner.pets.length}頭
                      {owner.pets.length > 0 &&
                        ` (${owner.pets.map((p) => p.name).join(", ")})`}
                    </p>
                  </div>
                  {owner.isAmbassador && (
                    <Badge className="bg-gradient-to-r from-amber-400 to-yellow-500 text-white border-0 shrink-0 gap-1 text-xs">
                      <Star className="w-3 h-3 fill-white" />
                      アンバサダー
                    </Badge>
                  )}
                </Link>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
