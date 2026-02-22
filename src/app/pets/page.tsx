import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PawPrint } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { ja } from "date-fns/locale";

async function getPetsData() {
  const pets = await prisma.pet.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      owner: { select: { id: true, name: true } },
    },
  });

  return pets;
}

function getSpeciesEmoji(species: string): string {
  if (species === "犬" || species.toLowerCase().includes("dog")) return "🐕";
  if (species === "猫" || species.toLowerCase().includes("cat")) return "🐈";
  return "🐾";
}

function hasAllergies(allergies: string | null): boolean {
  if (!allergies) return false;
  const trimmed = allergies.trim();
  if (trimmed === "" || trimmed === "なし" || trimmed === "ない" || trimmed === "無し") return false;
  return true;
}

function formatGender(gender: string): string {
  if (gender === "male" || gender === "オス") return "オス";
  if (gender === "female" || gender === "メス") return "メス";
  return gender;
}

export default async function PetsPage() {
  const pets = await getPetsData();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
            <PawPrint className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">ペット一覧</h1>
          <Badge className="bg-amber-100 text-amber-700 border-amber-300 text-base px-3 py-1">
            {pets.length}頭
          </Badge>
        </div>
        <p className="text-gray-500 mt-1">登録されているすべてのペットです</p>
      </div>

      {pets.length === 0 ? (
        <Card className="border-2 border-dashed border-amber-200">
          <CardContent className="py-16 text-center">
            <span className="text-5xl mb-4 block">🐾</span>
            <p className="text-gray-500 text-lg">
              ペットが登録されていません
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {pets.map((pet) => (
            <Card
              key={pet.id}
              className="border border-amber-100 hover:border-amber-300 hover:shadow-md transition-all"
            >
              <CardContent className="p-5">
                {/* Species emoji + name */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-amber-50 border border-amber-200 rounded-full flex items-center justify-center text-2xl shrink-0">
                    {getSpeciesEmoji(pet.species)}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-bold text-lg text-gray-900 truncate">
                      {pet.name}
                    </h2>
                    <p className="text-sm text-gray-500 truncate">
                      {[pet.breed, formatGender(pet.gender)]
                        .filter(Boolean)
                        .join(" / ")}
                    </p>
                  </div>
                </div>

                {/* Owner */}
                <div className="mb-2">
                  <span className="text-xs text-gray-400">飼い主</span>
                  <div>
                    <Link
                      href={`/customers/${pet.owner.id}`}
                      className="text-amber-700 hover:text-amber-900 hover:underline font-medium text-sm"
                    >
                      {pet.owner.name}
                    </Link>
                  </div>
                </div>

                {/* Birthday */}
                {pet.birthday && (
                  <div className="mb-2">
                    <span className="text-xs text-gray-400">誕生日</span>
                    <p className="text-sm text-gray-700">
                      {format(new Date(pet.birthday), "yyyy年M月d日", {
                        locale: ja,
                      })}
                    </p>
                  </div>
                )}

                {/* Allergies */}
                {hasAllergies(pet.allergies) && (
                  <div className="mt-3">
                    <Badge className="bg-red-100 text-red-700 border-red-200 text-xs font-medium">
                      アレルギー: {pet.allergies}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
