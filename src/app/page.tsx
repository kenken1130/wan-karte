import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, ShoppingBag, Star, CalendarDays } from "lucide-react";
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
    recentPurchases,
    thisMonthEvents,
    recentCustomers,
  ] = await Promise.all([
    prisma.owner.count(),
    prisma.owner.count({ where: { isAmbassador: true } }),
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
  ]);

  return {
    totalOwners,
    totalAmbassadors,
    recentPurchases,
    thisMonthEventCount: thisMonthEvents.length,
    recentCustomers,
  };
}

export default async function HomePage() {
  const {
    totalOwners,
    totalAmbassadors,
    recentPurchases,
    thisMonthEventCount,
    recentCustomers,
  } = await getDashboardData();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">ダッシュボード</h1>
        <p className="text-gray-500">
          {format(new Date(), "yyyy年M月d日（EEEE）", { locale: ja })}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="border-2 border-blue-100 bg-blue-50">
          <CardContent className="p-6">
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
          <CardContent className="p-6">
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
          <CardContent className="p-6">
            <div className="mb-3">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold text-green-900">
              {recentPurchases.length}
            </p>
            <p className="text-sm text-green-600 font-medium mt-1">最近の購入</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-100 bg-purple-50">
          <CardContent className="p-6">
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

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Purchases */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">最近の購入履歴</CardTitle>
              <Link
                href="/purchases"
                className="text-sm text-amber-600 hover:underline"
              >
                すべて見る →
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
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">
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
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">最近の顧客登録</CardTitle>
              <Link
                href="/customers"
                className="text-sm text-amber-600 hover:underline"
              >
                すべて見る →
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentCustomers.length === 0 ? (
              <p className="text-gray-400 text-center py-4">顧客がいません</p>
            ) : (
              recentCustomers.map((owner) => (
                <Link
                  key={owner.id}
                  href={`/customers/${owner.id}`}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100"
                >
                  <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-700 font-bold text-sm flex-shrink-0">
                    {owner.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900">{owner.name}</p>
                    <p className="text-sm text-gray-500">
                      ペット {owner.pets.length}頭
                    </p>
                  </div>
                  {owner.isAmbassador && (
                    <Badge className="bg-amber-100 text-amber-700 border-amber-200 shrink-0">
                      アンバサダー
                    </Badge>
                  )}
                </Link>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mt-6">
        <h2 className="text-lg font-bold text-gray-800 mb-3">
          クイックアクション
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/customers/new"
            className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-base transition-colors shadow-sm"
          >
            + 新規顧客を登録
          </Link>
          <Link
            href="/customers"
            className="px-6 py-3 bg-white hover:bg-gray-50 text-gray-800 rounded-xl font-bold text-base transition-colors shadow-sm border-2 border-gray-200"
          >
            顧客を検索する
          </Link>
        </div>
      </div>
    </div>
  );
}
