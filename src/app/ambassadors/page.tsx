import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Instagram, PawPrint } from "lucide-react";
import Link from "next/link";
import { format, differenceInMonths } from "date-fns";
import { ja } from "date-fns/locale";

async function getAmbassadorsData() {
  const ambassadors = await prisma.owner.findMany({
    where: { isAmbassador: true },
    orderBy: { ambassadorSince: "asc" },
    include: {
      pets: {
        select: { id: true, name: true, species: true },
      },
      purchases: {
        select: { price: true },
      },
    },
  });

  return ambassadors;
}

function formatAmbassadorDuration(since: Date | null): string | null {
  if (!since) return null;
  const now = new Date();
  const totalMonths = differenceInMonths(now, since);
  if (totalMonths < 0) return null;
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  if (years === 0 && months === 0) return "1ヶ月未満";
  const parts: string[] = [];
  if (years > 0) parts.push(`${years}年`);
  if (months > 0) parts.push(`${months}ヶ月`);
  return parts.join("");
}

function getSpeciesEmoji(species: string): string {
  if (species === "犬" || species.toLowerCase().includes("dog")) return "🐕";
  if (species === "猫" || species.toLowerCase().includes("cat")) return "🐈";
  return "🐾";
}

export default async function AmbassadorsPage() {
  const ambassadors = await getAmbassadorsData();

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
            <Star className="w-5 h-5 text-white fill-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            アンバサダー 一覧
          </h1>
          <Badge className="bg-amber-100 text-amber-700 border-amber-300 text-base px-3 py-1">
            {ambassadors.length}名
          </Badge>
        </div>
        <p className="text-gray-500 mt-1 ml-13">
          ブランドアンバサダーの皆さまです
        </p>
      </div>

      {ambassadors.length === 0 ? (
        <Card className="border-2 border-dashed border-amber-200">
          <CardContent className="py-16 text-center">
            <Star className="w-12 h-12 text-amber-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              アンバサダーが登録されていません
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ambassadors.map((ambassador) => {
            const totalPurchase = ambassador.purchases.reduce(
              (sum, p) => sum + p.price,
              0
            );
            const duration = formatAmbassadorDuration(ambassador.ambassadorSince);

            return (
              <Link
                key={ambassador.id}
                href={`/customers/${ambassador.id}`}
                className="block group"
              >
                <Card className="border-2 border-amber-100 hover:border-amber-400 transition-all hover:shadow-lg group-hover:-translate-y-0.5 h-full">
                  <CardContent className="p-6">
                    {/* Avatar + Name */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md shrink-0">
                        {ambassador.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h2 className="text-xl font-bold text-gray-900">
                            {ambassador.name}
                          </h2>
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
                        </div>
                        {ambassador.ambassadorSince && (
                          <p className="text-sm text-amber-600 mt-0.5">
                            アンバサダー歴{" "}
                            {duration ?? format(new Date(ambassador.ambassadorSince), "yyyy年M月から", { locale: ja })}
                          </p>
                        )}
                        {ambassador.instagramUrl && (
                          <span className="inline-flex items-center gap-1 text-sm text-pink-600 mt-1">
                            <Instagram className="w-3.5 h-3.5" />
                            {ambassador.instagramId ?? "Instagram"}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Pets */}
                    {ambassador.pets.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {ambassador.pets.map((pet) => (
                          <span
                            key={pet.id}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-50 border border-amber-200 rounded-full text-sm text-amber-800"
                          >
                            {getSpeciesEmoji(pet.species)}
                            {pet.name}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Purchase total */}
                    <div className="flex items-center justify-between pt-3 border-t border-amber-100">
                      <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                        <PawPrint className="w-4 h-4" />
                        <span>購入総額</span>
                      </div>
                      <span className="font-bold text-lg text-gray-900">
                        ¥{totalPurchase.toLocaleString()}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
