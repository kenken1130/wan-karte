"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { ja } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Instagram,
  Star,
  ShoppingBag,
  Heart,
  Calendar,
  FileText,
  Sparkles,
  PawPrint,
  Camera,
} from "lucide-react";
import { PhotoGallery, PhotoTimeline } from "@/components/photo-gallery";
import { PhotoUpload } from "@/components/photo-upload";

interface Pet {
  id: number;
  name: string;
  birthday: string | null;
  breed: string | null;
  gender: string;
  species: string;
  allergies: string | null;
  notes: string | null;
}

interface Purchase {
  id: number;
  productName: string;
  price: number;
  purchaseDate: string;
  source: string;
  eventName: string | null;
  pet: { id: number; name: string } | null;
}

interface Letter {
  id: number;
  content: string;
  sentDate: string;
}

interface EventVisit {
  id: number;
  eventName: string;
  eventDate: string;
  notes: string | null;
  purchasedItems: string | null;
}

interface Photo {
  id: number;
  url: string;
  caption: string | null;
  uploadedAt: string;
  pet?: { id: number; name: string } | null;
  purchase?: { id: number; productName: string } | null;
}

interface CustomField {
  id: number;
  fieldName: string;
  fieldValue: string;
}

interface Owner {
  id: number;
  name: string;
  phone: string | null;
  email: string | null;
  lineId: string | null;
  instagramId: string | null;
  instagramUrl: string | null;
  address: string | null;
  notes: string | null;
  isAmbassador: boolean;
  ambassadorSince: string | null;
  createdAt: string;
  pets: Pet[];
  purchases: Purchase[];
  letters: Letter[];
  eventVisits: EventVisit[];
  photos: Photo[];
  customFields: CustomField[];
}

function SpeciesEmoji({ species }: { species: string }) {
  const s = species.toLowerCase();
  if (s === "dog" || s === "犬") return <>🐕</>;
  if (s === "cat" || s === "猫") return <>🐈</>;
  return <>🐾</>;
}

const tabs = [
  { id: "info", label: "基本情報", icon: FileText },
  { id: "pets", label: "ペット", icon: PawPrint },
  { id: "purchases", label: "購入履歴", icon: ShoppingBag },
  { id: "letters", label: "お手紙", icon: Heart },
  { id: "photos", label: "写真", icon: Camera },
  { id: "events", label: "イベント", icon: Sparkles },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function CustomerDetailTabs({ owner }: { owner: Owner }) {
  const [activeTab, setActiveTab] = useState<TabId>("info");
  const router = useRouter();

  const handlePhotoUploaded = useCallback(() => {
    router.refresh();
  }, [router]);

  const handlePhotoDelete = useCallback(
    async (photoId: number) => {
      if (!confirm("この写真を削除しますか？")) return;
      await fetch(`/api/photos/${photoId}`, { method: "DELETE" });
      router.refresh();
    },
    [router]
  );

  return (
    <div>
      {/* Tab Navigation */}
      <div className="flex gap-1 mb-6 overflow-x-auto pb-2 -mx-2 px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          let count: number | undefined;
          if (tab.id === "pets") count = owner.pets.length;
          if (tab.id === "purchases") count = owner.purchases.length;
          if (tab.id === "letters") count = owner.letters.length;
          if (tab.id === "photos") count = owner.photos.length;
          if (tab.id === "events") count = owner.eventVisits.length;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-base whitespace-nowrap transition-all ${
                isActive
                  ? "bg-amber-500 text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-amber-100 hover:text-amber-700"
              }`}
            >
              <Icon className="w-4.5 h-4.5" />
              {tab.label}
              {count !== undefined && count > 0 && (
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white/25 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === "info" && <InfoTab owner={owner} />}
      {activeTab === "pets" && <PetsTab pets={owner.pets} />}
      {activeTab === "purchases" && (
        <PurchasesTab purchases={owner.purchases} />
      )}
      {activeTab === "letters" && <LettersTab letters={owner.letters} />}
      {activeTab === "photos" && (
        <PhotosTab
          owner={owner}
          onUploaded={handlePhotoUploaded}
          onDelete={handlePhotoDelete}
        />
      )}
      {activeTab === "events" && (
        <EventsTab events={owner.eventVisits} />
      )}
    </div>
  );
}

function InfoTab({ owner }: { owner: Owner }) {
  return (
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
          {owner.customFields.length > 0 && (
            <>
              {owner.customFields.map((field) => (
                <div key={field.id}>
                  <dt className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                    {field.fieldName}
                  </dt>
                  <dd className="text-base font-medium text-gray-800">
                    {field.fieldValue}
                  </dd>
                </div>
              ))}
            </>
          )}
          {!owner.phone &&
            !owner.email &&
            !owner.lineId &&
            !owner.instagramId &&
            !owner.address &&
            !owner.notes &&
            owner.customFields.length === 0 && (
              <div className="sm:col-span-2 text-center py-4 text-gray-400">
                基本情報が登録されていません
              </div>
            )}
        </dl>
      </CardContent>
    </Card>
  );
}

function PetsTab({ pets }: { pets: Pet[] }) {
  return (
    <Card className="border-2 border-gray-100">
      <CardHeader className="border-b border-gray-100 pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
            <PawPrint className="w-5 h-5 text-amber-500" />
            ペット
            <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-xs">
              {pets.length}頭
            </Badge>
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-5">
        {pets.length === 0 ? (
          <p className="text-center text-gray-400 py-6">
            ペットが登録されていません
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pets.map((pet) => (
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
  );
}

function PurchasesTab({ purchases }: { purchases: Purchase[] }) {
  return (
    <Card className="border-2 border-gray-100">
      <CardHeader className="border-b border-gray-100 pb-4">
        <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
          <ShoppingBag className="w-5 h-5 text-amber-500" />
          購入履歴
          <Badge className="bg-green-100 text-green-700 border-green-200 text-xs">
            {purchases.length}件
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-5">
        {purchases.length === 0 ? (
          <p className="text-center text-gray-400 py-6">
            購入履歴がありません
          </p>
        ) : (
          <div className="space-y-3">
            {purchases.map((purchase) => (
              <div
                key={purchase.id}
                className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:bg-amber-50/50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900">
                    {purchase.productName}
                  </p>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-sm text-gray-500">
                      {format(
                        new Date(purchase.purchaseDate),
                        "yyyy/M/d",
                        { locale: ja }
                      )}
                    </span>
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
                    {purchase.eventName && (
                      <span className="text-sm text-purple-600">
                        {purchase.eventName}
                      </span>
                    )}
                    {purchase.pet && (
                      <Badge className="bg-amber-100 text-amber-700 border-amber-200">
                        {purchase.pet.name}
                      </Badge>
                    )}
                  </div>
                </div>
                <p className="text-lg font-bold text-gray-900 ml-4 whitespace-nowrap">
                  ¥{purchase.price.toLocaleString()}
                </p>
              </div>
            ))}
            <div className="text-right pt-3 border-t border-gray-100">
              <span className="text-sm text-gray-500">合計: </span>
              <span className="text-xl font-bold text-gray-900">
                ¥
                {purchases
                  .reduce((sum, p) => sum + p.price, 0)
                  .toLocaleString()}
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function LettersTab({ letters }: { letters: Letter[] }) {
  return (
    <Card className="border-2 border-gray-100">
      <CardHeader className="border-b border-gray-100 pb-4">
        <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
          <Heart className="w-5 h-5 text-amber-500" />
          お手紙
          <Badge className="bg-rose-100 text-rose-700 border-rose-200 text-xs">
            {letters.length}通
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-5">
        {letters.length === 0 ? (
          <p className="text-center text-gray-400 py-6">
            お手紙の記録がありません
          </p>
        ) : (
          <div className="space-y-3">
            {letters.map((letter) => (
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
                <p className="text-sm text-gray-700 whitespace-pre-wrap">
                  {letter.content}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function PhotosTab({
  owner,
  onUploaded,
  onDelete,
}: {
  owner: Owner;
  onUploaded: () => void;
  onDelete: (id: number) => void;
}) {
  const [view, setView] = useState<"grid" | "timeline">("grid");

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex gap-2">
          <button
            onClick={() => setView("grid")}
            className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${
              view === "grid"
                ? "bg-amber-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-amber-100"
            }`}
          >
            グリッド
          </button>
          <button
            onClick={() => setView("timeline")}
            className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${
              view === "timeline"
                ? "bg-amber-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-amber-100"
            }`}
          >
            タイムライン
          </button>
        </div>
        <PhotoUpload
          ownerId={owner.id}
          pets={owner.pets}
          purchases={owner.purchases}
          onUploaded={onUploaded}
        />
      </div>

      <Card className="border-2 border-gray-100">
        <CardHeader className="border-b border-gray-100 pb-4">
          <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
            <Camera className="w-5 h-5 text-amber-500" />
            写真
            <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-xs">
              {owner.photos.length}枚
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-5">
          {view === "grid" ? (
            <PhotoGallery photos={owner.photos} onDelete={onDelete} />
          ) : (
            <PhotoTimeline photos={owner.photos} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function EventsTab({ events }: { events: EventVisit[] }) {
  return (
    <Card className="border-2 border-gray-100">
      <CardHeader className="border-b border-gray-100 pb-4">
        <CardTitle className="flex items-center gap-2 text-lg text-gray-800">
          <Sparkles className="w-5 h-5 text-amber-500" />
          イベント参加
          <Badge className="bg-purple-100 text-purple-700 border-purple-200 text-xs">
            {events.length}回
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-5">
        {events.length === 0 ? (
          <p className="text-center text-gray-400 py-6">
            イベント参加の記録がありません
          </p>
        ) : (
          <div className="space-y-3">
            {events.map((visit) => (
              <div
                key={visit.id}
                className="border border-gray-100 rounded-xl p-4 hover:bg-amber-50/50 transition-colors"
              >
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
                  <p className="text-sm text-gray-600 mb-2">{visit.notes}</p>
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
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
