import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { ja } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import { Star, ChevronRight } from "lucide-react";
import Link from "next/link";
import { CustomerDetailTabs } from "@/components/customer-detail-tabs";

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
      photos: {
        include: { pet: true, purchase: true },
        orderBy: { uploadedAt: "desc" },
      },
      customFields: true,
    },
  });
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

  // Serialize dates for client component
  const serializedOwner = JSON.parse(JSON.stringify(owner));

  const purchaseCount = owner.purchases.length;
  const totalSpend = owner.purchases.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link
          href="/customers"
          className="hover:text-amber-600 transition-colors"
        >
          顧客一覧
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">{owner.name}</span>
      </nav>

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center text-white text-3xl sm:text-4xl font-bold shadow-sm">
            {owner.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                {owner.name}
              </h1>
              {owner.isAmbassador ? (
                <Badge className="bg-gradient-to-r from-amber-400 to-yellow-500 text-white border-0 gap-1 text-sm px-3 py-1 shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-white" />
                  アンバサダー
                </Badge>
              ) : purchaseCount >= 3 ? (
                <Badge className="bg-blue-100 text-blue-700 border-blue-200 gap-1 text-sm px-3 py-1">
                  常連
                </Badge>
              ) : null}
            </div>
            <p className="text-sm text-gray-400 mt-1">
              登録日:{" "}
              {format(new Date(owner.createdAt), "yyyy年M月d日", {
                locale: ja,
              })}
            </p>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <span className="text-sm text-gray-500">
                ペット {owner.pets.length}頭
              </span>
              <span className="text-sm text-gray-500">
                購入 {purchaseCount}件
              </span>
              {totalSpend > 0 && (
                <span className="text-sm font-bold text-amber-600">
                  累計 ¥{totalSpend.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </div>
        <Link
          href={`/customers/${owner.id}/edit`}
          className="inline-flex items-center justify-center gap-2 h-12 px-6 bg-white border-2 border-gray-200 hover:border-amber-400 text-gray-700 hover:text-amber-700 rounded-xl font-bold text-base transition-all"
        >
          編集
        </Link>
      </div>

      {/* Tabbed Content */}
      <CustomerDetailTabs owner={serializedOwner} />
    </div>
  );
}
