import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { ja } from "date-fns/locale";

async function getPurchasesData() {
  const purchases = await prisma.purchase.findMany({
    orderBy: { purchaseDate: "desc" },
    include: {
      owner: { select: { id: true, name: true } },
      pet: { select: { id: true, name: true } },
    },
  });

  const totalAmount = purchases.reduce((sum, p) => sum + p.price, 0);

  return { purchases, totalAmount };
}

function SourceBadge({ source }: { source: string }) {
  if (source === "online" || source === "オンライン") {
    return (
      <Badge className="bg-blue-100 text-blue-700 border-blue-200 font-medium">
        オンライン
      </Badge>
    );
  }
  if (source === "event" || source === "イベント") {
    return (
      <Badge className="bg-purple-100 text-purple-700 border-purple-200 font-medium">
        イベント
      </Badge>
    );
  }
  return (
    <Badge className="bg-gray-100 text-gray-600 border-gray-200 font-medium">
      {source}
    </Badge>
  );
}

export default async function PurchasesPage() {
  const { purchases, totalAmount } = await getPurchasesData();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">購入履歴</h1>
        </div>
        <div className="flex items-center gap-4 mt-2">
          <p className="text-gray-500">
            全{" "}
            <span className="font-bold text-amber-600">{purchases.length}</span>{" "}
            件
          </p>
          <span className="text-gray-300">|</span>
          <p className="text-gray-500">
            合計金額:{" "}
            <span className="font-bold text-amber-700 text-lg">
              ¥{totalAmount.toLocaleString()}
            </span>
          </p>
        </div>
      </div>

      <Card className="border border-amber-100">
        <CardContent className="p-0">
          {purchases.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag className="w-12 h-12 text-amber-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">購入履歴がありません</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="bg-amber-50 hover:bg-amber-50">
                  <TableHead className="font-bold text-amber-800 w-28">
                    購入日
                  </TableHead>
                  <TableHead className="font-bold text-amber-800">
                    お客様
                  </TableHead>
                  <TableHead className="font-bold text-amber-800">
                    ペット
                  </TableHead>
                  <TableHead className="font-bold text-amber-800">
                    商品名
                  </TableHead>
                  <TableHead className="font-bold text-amber-800 text-right">
                    金額
                  </TableHead>
                  <TableHead className="font-bold text-amber-800 text-center w-28">
                    購入経路
                  </TableHead>
                  <TableHead className="font-bold text-amber-800">
                    イベント名
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {purchases.map((purchase) => (
                  <TableRow
                    key={purchase.id}
                    className="hover:bg-amber-50/50 transition-colors"
                  >
                    <TableCell className="text-gray-600 text-sm whitespace-nowrap">
                      {format(new Date(purchase.purchaseDate), "yyyy/MM/dd", {
                        locale: ja,
                      })}
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/customers/${purchase.owner.id}`}
                        className="text-amber-700 hover:text-amber-900 hover:underline font-medium"
                      >
                        {purchase.owner.name}
                      </Link>
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {purchase.pet ? purchase.pet.name : (
                        <span className="text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell className="font-medium text-gray-900">
                      {purchase.productName}
                    </TableCell>
                    <TableCell className="text-right font-bold text-gray-900 whitespace-nowrap">
                      ¥{purchase.price.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-center">
                      <SourceBadge source={purchase.source} />
                    </TableCell>
                    <TableCell className="text-gray-500 text-sm">
                      {purchase.eventName ?? (
                        <span className="text-gray-400">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>

        {/* Footer total */}
        {purchases.length > 0 && (
          <div className="border-t border-amber-100 px-6 py-4 bg-amber-50">
            <div className="flex justify-between items-center">
              <span className="text-amber-700 font-medium">
                {purchases.length}件の合計
              </span>
              <span className="text-2xl font-bold text-amber-900">
                ¥{totalAmount.toLocaleString()}
              </span>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
