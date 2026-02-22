// ダミーデータ - GitHub Pages 静的デモ用
// すべてのPrisma呼び出しをこのデータで置換

export interface Pet {
  id: number;
  ownerId: number;
  name: string;
  birthday: string | null;
  breed: string | null;
  gender: string;
  species: string;
  allergies: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  owner?: { id: number; name: string };
}

export interface Purchase {
  id: number;
  ownerId: number;
  petId: number | null;
  productName: string;
  price: number;
  purchaseDate: string;
  source: string;
  eventName: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  owner?: { id: number; name: string };
  pet?: { id: number; name: string } | null;
}

export interface Letter {
  id: number;
  ownerId: number;
  purchaseId: number | null;
  content: string;
  sentDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface EventVisit {
  id: number;
  ownerId: number;
  eventName: string;
  eventDate: string;
  notes: string | null;
  purchasedItems: string | null;
  createdAt: string;
  updatedAt: string;
  owner?: { id: number; name: string };
}

export interface Photo {
  id: number;
  ownerId: number;
  petId: number | null;
  purchaseId: number | null;
  url: string;
  caption: string | null;
  uploadedAt: string;
  owner?: { id: number; name: string };
  pet?: { id: number; name: string } | null;
  purchase?: { id: number; productName: string } | null;
}

export interface CustomField {
  id: number;
  ownerId: number;
  fieldName: string;
  fieldValue: string;
  createdAt: string;
  updatedAt: string;
}

export interface Owner {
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
  updatedAt: string;
  pets: Pet[];
  purchases: Purchase[];
  letters: Letter[];
  eventVisits: EventVisit[];
  photos: Photo[];
  customFields: CustomField[];
  _count?: { pets: number; purchases: number; photos: number };
}

// --- ダミーデータ定義 ---

const BASE = process.env.NODE_ENV === "production" ? "/wan-karte" : "";

export const owners: Owner[] = [
  {
    id: 1,
    name: "田中 美咲",
    phone: "090-1234-5678",
    email: "misaki.tanaka@example.com",
    lineId: "misaki_tanaka",
    instagramId: "misaki_and_pochi",
    instagramUrl: "https://www.instagram.com/misaki_and_pochi/",
    address: "東京都世田谷区三軒茶屋2-14-12",
    notes: "トリミングは毎月第2土曜日を希望。ポチは他の犬が苦手なので注意。",
    isAmbassador: true,
    ambassadorSince: "2024-06-01T00:00:00.000Z",
    createdAt: "2024-03-15T10:00:00.000Z",
    updatedAt: "2025-12-01T10:00:00.000Z",
    pets: [
      {
        id: 1,
        ownerId: 1,
        name: "ポチ",
        birthday: "2021-04-10T00:00:00.000Z",
        breed: "柴犬",
        gender: "オス",
        species: "犬",
        allergies: "チキン",
        notes: "人懐っこいが他の犬は苦手",
        createdAt: "2024-03-15T10:00:00.000Z",
        updatedAt: "2024-03-15T10:00:00.000Z",
      },
      {
        id: 2,
        ownerId: 1,
        name: "ハナ",
        birthday: "2023-08-20T00:00:00.000Z",
        breed: "トイプードル",
        gender: "メス",
        species: "犬",
        allergies: null,
        notes: null,
        createdAt: "2024-05-01T10:00:00.000Z",
        updatedAt: "2024-05-01T10:00:00.000Z",
      },
    ],
    purchases: [
      {
        id: 1,
        ownerId: 1,
        petId: 1,
        productName: "プレミアムドッグフード（ラム&玄米）",
        price: 4800,
        purchaseDate: "2025-12-15T00:00:00.000Z",
        source: "オンライン",
        eventName: null,
        notes: null,
        createdAt: "2025-12-15T10:00:00.000Z",
        updatedAt: "2025-12-15T10:00:00.000Z",
        pet: { id: 1, name: "ポチ" },
      },
      {
        id: 2,
        ownerId: 1,
        petId: 2,
        productName: "犬用シャンプー（低刺激タイプ）",
        price: 2200,
        purchaseDate: "2025-11-20T00:00:00.000Z",
        source: "イベント",
        eventName: "わんわんマルシェ 冬",
        notes: null,
        createdAt: "2025-11-20T10:00:00.000Z",
        updatedAt: "2025-11-20T10:00:00.000Z",
        pet: { id: 2, name: "ハナ" },
      },
      {
        id: 3,
        ownerId: 1,
        petId: 1,
        productName: "デンタルケアガム（30本入り）",
        price: 1500,
        purchaseDate: "2025-10-05T00:00:00.000Z",
        source: "オンライン",
        eventName: null,
        notes: null,
        createdAt: "2025-10-05T10:00:00.000Z",
        updatedAt: "2025-10-05T10:00:00.000Z",
        pet: { id: 1, name: "ポチ" },
      },
      {
        id: 4,
        ownerId: 1,
        petId: null,
        productName: "お散歩バッグ（カーキ）",
        price: 3500,
        purchaseDate: "2025-08-12T00:00:00.000Z",
        source: "イベント",
        eventName: "ペットフェスタ 2025夏",
        notes: null,
        createdAt: "2025-08-12T10:00:00.000Z",
        updatedAt: "2025-08-12T10:00:00.000Z",
        pet: null,
      },
    ],
    letters: [
      {
        id: 1,
        ownerId: 1,
        purchaseId: null,
        content:
          "田中さま\nいつもご愛顧いただきありがとうございます。ポチちゃんとハナちゃんのご健康をお祈りしています。\n来月のわんわんマルシェでもお待ちしております！",
        sentDate: "2025-11-01T00:00:00.000Z",
        createdAt: "2025-11-01T10:00:00.000Z",
        updatedAt: "2025-11-01T10:00:00.000Z",
      },
    ],
    eventVisits: [
      {
        id: 1,
        ownerId: 1,
        eventName: "わんわんマルシェ 冬",
        eventDate: "2025-11-20T00:00:00.000Z",
        notes: "ポチちゃんがドッグランで楽しそうにしていた",
        purchasedItems: "犬用シャンプー、おやつセット",
        createdAt: "2025-11-20T10:00:00.000Z",
        updatedAt: "2025-11-20T10:00:00.000Z",
      },
      {
        id: 2,
        ownerId: 1,
        eventName: "ペットフェスタ 2025夏",
        eventDate: "2025-08-12T00:00:00.000Z",
        notes: null,
        purchasedItems: "お散歩バッグ",
        createdAt: "2025-08-12T10:00:00.000Z",
        updatedAt: "2025-08-12T10:00:00.000Z",
      },
    ],
    photos: [
      {
        id: 1,
        ownerId: 1,
        petId: 1,
        purchaseId: null,
        url: `${BASE}/demo/dog1.svg`,
        caption: "お散歩中のポチ",
        uploadedAt: "2025-12-10T10:00:00.000Z",
        pet: { id: 1, name: "ポチ" },
        purchase: null,
      },
      {
        id: 2,
        ownerId: 1,
        petId: 2,
        purchaseId: null,
        url: `${BASE}/demo/dog2.svg`,
        caption: "トリミング後のハナ",
        uploadedAt: "2025-11-25T10:00:00.000Z",
        pet: { id: 2, name: "ハナ" },
        purchase: null,
      },
      {
        id: 3,
        ownerId: 1,
        petId: 1,
        purchaseId: 1,
        url: `${BASE}/demo/dog3.svg`,
        caption: "新しいフードを食べるポチ",
        uploadedAt: "2025-12-16T10:00:00.000Z",
        pet: { id: 1, name: "ポチ" },
        purchase: { id: 1, productName: "プレミアムドッグフード（ラム&玄米）" },
      },
    ],
    customFields: [
      {
        id: 1,
        ownerId: 1,
        fieldName: "紹介者",
        fieldValue: "鈴木さんからの紹介",
        createdAt: "2024-03-15T10:00:00.000Z",
        updatedAt: "2024-03-15T10:00:00.000Z",
      },
    ],
  },
  {
    id: 2,
    name: "鈴木 健太",
    phone: "080-9876-5432",
    email: "kenta.suzuki@example.com",
    lineId: "kenta_sz",
    instagramId: null,
    instagramUrl: null,
    address: "東京都目黒区自由が丘1-8-3",
    notes: null,
    isAmbassador: true,
    ambassadorSince: "2024-09-01T00:00:00.000Z",
    createdAt: "2024-04-20T10:00:00.000Z",
    updatedAt: "2025-10-15T10:00:00.000Z",
    pets: [
      {
        id: 3,
        ownerId: 2,
        name: "マロン",
        birthday: "2020-11-03T00:00:00.000Z",
        breed: "ゴールデンレトリバー",
        gender: "オス",
        species: "犬",
        allergies: null,
        notes: "とても穏やかな性格",
        createdAt: "2024-04-20T10:00:00.000Z",
        updatedAt: "2024-04-20T10:00:00.000Z",
      },
    ],
    purchases: [
      {
        id: 5,
        ownerId: 2,
        petId: 3,
        productName: "大型犬用ハーネス（L）",
        price: 6800,
        purchaseDate: "2025-12-01T00:00:00.000Z",
        source: "オンライン",
        eventName: null,
        notes: null,
        createdAt: "2025-12-01T10:00:00.000Z",
        updatedAt: "2025-12-01T10:00:00.000Z",
        pet: { id: 3, name: "マロン" },
      },
      {
        id: 6,
        ownerId: 2,
        petId: 3,
        productName: "関節サポートサプリ",
        price: 3200,
        purchaseDate: "2025-11-10T00:00:00.000Z",
        source: "オンライン",
        eventName: null,
        notes: null,
        createdAt: "2025-11-10T10:00:00.000Z",
        updatedAt: "2025-11-10T10:00:00.000Z",
        pet: { id: 3, name: "マロン" },
      },
      {
        id: 7,
        ownerId: 2,
        petId: 3,
        productName: "オーガニックドッグフード（サーモン）",
        price: 5500,
        purchaseDate: "2025-09-22T00:00:00.000Z",
        source: "イベント",
        eventName: "ドッグフード試食会",
        notes: null,
        createdAt: "2025-09-22T10:00:00.000Z",
        updatedAt: "2025-09-22T10:00:00.000Z",
        pet: { id: 3, name: "マロン" },
      },
    ],
    letters: [],
    eventVisits: [
      {
        id: 3,
        ownerId: 2,
        eventName: "わんわんマルシェ 冬",
        eventDate: "2025-11-20T00:00:00.000Z",
        notes: "マロンちゃんが人気者でした",
        purchasedItems: null,
        createdAt: "2025-11-20T10:00:00.000Z",
        updatedAt: "2025-11-20T10:00:00.000Z",
      },
      {
        id: 4,
        ownerId: 2,
        eventName: "ドッグフード試食会",
        eventDate: "2025-09-22T00:00:00.000Z",
        notes: null,
        purchasedItems: "オーガニックドッグフード",
        createdAt: "2025-09-22T10:00:00.000Z",
        updatedAt: "2025-09-22T10:00:00.000Z",
      },
    ],
    photos: [
      {
        id: 4,
        ownerId: 2,
        petId: 3,
        purchaseId: null,
        url: `${BASE}/demo/dog4.svg`,
        caption: "公園で遊ぶマロン",
        uploadedAt: "2025-12-05T10:00:00.000Z",
        pet: { id: 3, name: "マロン" },
        purchase: null,
      },
      {
        id: 5,
        ownerId: 2,
        petId: 3,
        purchaseId: null,
        url: `${BASE}/demo/dog5.svg`,
        caption: "マロンの笑顔",
        uploadedAt: "2025-11-15T10:00:00.000Z",
        pet: { id: 3, name: "マロン" },
        purchase: null,
      },
    ],
    customFields: [],
  },
  {
    id: 3,
    name: "山本 あおい",
    phone: "070-5555-1234",
    email: "aoi.yamamoto@example.com",
    lineId: null,
    instagramId: "aoi_chihuahua",
    instagramUrl: "https://www.instagram.com/aoi_chihuahua/",
    address: "東京都渋谷区恵比寿3-5-7",
    notes: "チョコちゃんは小柄なのでXSサイズ。寒がりなので冬は洋服必須。",
    isAmbassador: false,
    ambassadorSince: null,
    createdAt: "2024-07-10T10:00:00.000Z",
    updatedAt: "2025-11-30T10:00:00.000Z",
    pets: [
      {
        id: 4,
        ownerId: 3,
        name: "チョコ",
        birthday: "2022-02-14T00:00:00.000Z",
        breed: "チワワ",
        gender: "メス",
        species: "犬",
        allergies: "小麦",
        notes: "とても甘えん坊",
        createdAt: "2024-07-10T10:00:00.000Z",
        updatedAt: "2024-07-10T10:00:00.000Z",
      },
    ],
    purchases: [
      {
        id: 8,
        ownerId: 3,
        petId: 4,
        productName: "犬用ウィンターコート（XS）",
        price: 3800,
        purchaseDate: "2025-12-18T00:00:00.000Z",
        source: "オンライン",
        eventName: null,
        notes: null,
        createdAt: "2025-12-18T10:00:00.000Z",
        updatedAt: "2025-12-18T10:00:00.000Z",
        pet: { id: 4, name: "チョコ" },
      },
      {
        id: 9,
        ownerId: 3,
        petId: 4,
        productName: "グレインフリーおやつ",
        price: 980,
        purchaseDate: "2025-10-28T00:00:00.000Z",
        source: "オンライン",
        eventName: null,
        notes: null,
        createdAt: "2025-10-28T10:00:00.000Z",
        updatedAt: "2025-10-28T10:00:00.000Z",
        pet: { id: 4, name: "チョコ" },
      },
      {
        id: 10,
        ownerId: 3,
        petId: 4,
        productName: "小型犬用ベッド（ピンク）",
        price: 4200,
        purchaseDate: "2025-09-15T00:00:00.000Z",
        source: "イベント",
        eventName: "ペットフェスタ 2025秋",
        notes: null,
        createdAt: "2025-09-15T10:00:00.000Z",
        updatedAt: "2025-09-15T10:00:00.000Z",
        pet: { id: 4, name: "チョコ" },
      },
    ],
    letters: [
      {
        id: 2,
        ownerId: 3,
        purchaseId: null,
        content:
          "山本さま\nチョコちゃんの冬用ウェア、お気に召していただけましたら幸いです。\n新作の春物も入荷予定ですので、ぜひチェックしてくださいね。",
        sentDate: "2025-12-20T00:00:00.000Z",
        createdAt: "2025-12-20T10:00:00.000Z",
        updatedAt: "2025-12-20T10:00:00.000Z",
      },
    ],
    eventVisits: [
      {
        id: 5,
        ownerId: 3,
        eventName: "ペットフェスタ 2025秋",
        eventDate: "2025-09-15T00:00:00.000Z",
        notes: "チョコちゃんが写真撮影会に参加",
        purchasedItems: "小型犬用ベッド",
        createdAt: "2025-09-15T10:00:00.000Z",
        updatedAt: "2025-09-15T10:00:00.000Z",
      },
    ],
    photos: [
      {
        id: 6,
        ownerId: 3,
        petId: 4,
        purchaseId: null,
        url: `${BASE}/demo/dog6.svg`,
        caption: "お洋服を着たチョコ",
        uploadedAt: "2025-12-19T10:00:00.000Z",
        pet: { id: 4, name: "チョコ" },
        purchase: null,
      },
    ],
    customFields: [],
  },
  {
    id: 4,
    name: "佐藤 大輔",
    phone: "090-3333-7777",
    email: null,
    lineId: "daisuke_s",
    instagramId: null,
    instagramUrl: null,
    address: "東京都杉並区高円寺北3-22-1",
    notes: null,
    isAmbassador: false,
    ambassadorSince: null,
    createdAt: "2025-01-08T10:00:00.000Z",
    updatedAt: "2025-12-10T10:00:00.000Z",
    pets: [
      {
        id: 5,
        ownerId: 4,
        name: "ソラ",
        birthday: "2023-05-05T00:00:00.000Z",
        breed: "フレンチブルドッグ",
        gender: "オス",
        species: "犬",
        allergies: "鶏肉、大豆",
        notes: null,
        createdAt: "2025-01-08T10:00:00.000Z",
        updatedAt: "2025-01-08T10:00:00.000Z",
      },
      {
        id: 6,
        ownerId: 4,
        name: "ルナ",
        birthday: "2024-01-15T00:00:00.000Z",
        breed: "ミニチュアダックスフンド",
        gender: "メス",
        species: "犬",
        allergies: null,
        notes: "腰が弱いので抱き方に注意",
        createdAt: "2025-03-20T10:00:00.000Z",
        updatedAt: "2025-03-20T10:00:00.000Z",
      },
    ],
    purchases: [
      {
        id: 11,
        ownerId: 4,
        petId: 5,
        productName: "アレルギー対応フード（鹿肉）",
        price: 5800,
        purchaseDate: "2025-12-08T00:00:00.000Z",
        source: "オンライン",
        eventName: null,
        notes: null,
        createdAt: "2025-12-08T10:00:00.000Z",
        updatedAt: "2025-12-08T10:00:00.000Z",
        pet: { id: 5, name: "ソラ" },
      },
      {
        id: 12,
        ownerId: 4,
        petId: 6,
        productName: "腰サポートハーネス（S）",
        price: 4500,
        purchaseDate: "2025-11-25T00:00:00.000Z",
        source: "オンライン",
        eventName: null,
        notes: null,
        createdAt: "2025-11-25T10:00:00.000Z",
        updatedAt: "2025-11-25T10:00:00.000Z",
        pet: { id: 6, name: "ルナ" },
      },
    ],
    letters: [],
    eventVisits: [
      {
        id: 6,
        ownerId: 4,
        eventName: "わんわんマルシェ 冬",
        eventDate: "2025-11-20T00:00:00.000Z",
        notes: null,
        purchasedItems: null,
        createdAt: "2025-11-20T10:00:00.000Z",
        updatedAt: "2025-11-20T10:00:00.000Z",
      },
    ],
    photos: [
      {
        id: 7,
        ownerId: 4,
        petId: 5,
        purchaseId: null,
        url: `${BASE}/demo/dog7.svg`,
        caption: "ソラのお昼寝",
        uploadedAt: "2025-12-09T10:00:00.000Z",
        pet: { id: 5, name: "ソラ" },
        purchase: null,
      },
      {
        id: 8,
        ownerId: 4,
        petId: 6,
        purchaseId: null,
        url: `${BASE}/demo/dog8.svg`,
        caption: "ルナとお散歩",
        uploadedAt: "2025-11-28T10:00:00.000Z",
        pet: { id: 6, name: "ルナ" },
        purchase: null,
      },
    ],
    customFields: [],
  },
  {
    id: 5,
    name: "中村 さくら",
    phone: "080-1111-2222",
    email: "sakura.nakamura@example.com",
    lineId: null,
    instagramId: "sakura_shiba",
    instagramUrl: "https://www.instagram.com/sakura_shiba/",
    address: "神奈川県横浜市青葉区美しが丘1-2-3",
    notes: "毎回トリミング後に写真撮影を希望",
    isAmbassador: true,
    ambassadorSince: "2025-01-15T00:00:00.000Z",
    createdAt: "2024-10-01T10:00:00.000Z",
    updatedAt: "2025-12-15T10:00:00.000Z",
    pets: [
      {
        id: 7,
        ownerId: 5,
        name: "もも",
        birthday: "2022-03-03T00:00:00.000Z",
        breed: "豆柴",
        gender: "メス",
        species: "犬",
        allergies: null,
        notes: "おとなしくてトリミングしやすい",
        createdAt: "2024-10-01T10:00:00.000Z",
        updatedAt: "2024-10-01T10:00:00.000Z",
      },
    ],
    purchases: [
      {
        id: 13,
        ownerId: 5,
        petId: 7,
        productName: "和柄カラー&リードセット",
        price: 4200,
        purchaseDate: "2025-12-20T00:00:00.000Z",
        source: "オンライン",
        eventName: null,
        notes: null,
        createdAt: "2025-12-20T10:00:00.000Z",
        updatedAt: "2025-12-20T10:00:00.000Z",
        pet: { id: 7, name: "もも" },
      },
      {
        id: 14,
        ownerId: 5,
        petId: 7,
        productName: "ナチュラルスキンケアスプレー",
        price: 1800,
        purchaseDate: "2025-11-05T00:00:00.000Z",
        source: "イベント",
        eventName: "わんわんマルシェ 冬",
        notes: null,
        createdAt: "2025-11-05T10:00:00.000Z",
        updatedAt: "2025-11-05T10:00:00.000Z",
        pet: { id: 7, name: "もも" },
      },
      {
        id: 15,
        ownerId: 5,
        petId: 7,
        productName: "ヒノキの木製フードボウル",
        price: 3500,
        purchaseDate: "2025-08-20T00:00:00.000Z",
        source: "オンライン",
        eventName: null,
        notes: null,
        createdAt: "2025-08-20T10:00:00.000Z",
        updatedAt: "2025-08-20T10:00:00.000Z",
        pet: { id: 7, name: "もも" },
      },
    ],
    letters: [],
    eventVisits: [
      {
        id: 7,
        ownerId: 5,
        eventName: "わんわんマルシェ 冬",
        eventDate: "2025-11-20T00:00:00.000Z",
        notes: "ももちゃんのSNS投稿が話題に",
        purchasedItems: "スキンケアスプレー、おやつ",
        createdAt: "2025-11-20T10:00:00.000Z",
        updatedAt: "2025-11-20T10:00:00.000Z",
      },
      {
        id: 8,
        ownerId: 5,
        eventName: "ペットフェスタ 2025夏",
        eventDate: "2025-08-12T00:00:00.000Z",
        notes: null,
        purchasedItems: null,
        createdAt: "2025-08-12T10:00:00.000Z",
        updatedAt: "2025-08-12T10:00:00.000Z",
      },
    ],
    photos: [
      {
        id: 9,
        ownerId: 5,
        petId: 7,
        purchaseId: null,
        url: `${BASE}/demo/dog1.svg`,
        caption: "もものトリミング後",
        uploadedAt: "2025-12-21T10:00:00.000Z",
        pet: { id: 7, name: "もも" },
        purchase: null,
      },
      {
        id: 10,
        ownerId: 5,
        petId: 7,
        purchaseId: null,
        url: `${BASE}/demo/dog3.svg`,
        caption: "お正月のもも",
        uploadedAt: "2025-12-01T10:00:00.000Z",
        pet: { id: 7, name: "もも" },
        purchase: null,
      },
    ],
    customFields: [],
  },
  {
    id: 6,
    name: "高橋 裕子",
    phone: "090-8888-4444",
    email: "yuko.takahashi@example.com",
    lineId: null,
    instagramId: null,
    instagramUrl: null,
    address: "東京都中野区中野5-1-1",
    notes: null,
    isAmbassador: false,
    ambassadorSince: null,
    createdAt: "2025-06-15T10:00:00.000Z",
    updatedAt: "2025-12-01T10:00:00.000Z",
    pets: [
      {
        id: 8,
        ownerId: 6,
        name: "コタロウ",
        birthday: "2024-07-07T00:00:00.000Z",
        breed: "パグ",
        gender: "オス",
        species: "犬",
        allergies: null,
        notes: "食いしん坊",
        createdAt: "2025-06-15T10:00:00.000Z",
        updatedAt: "2025-06-15T10:00:00.000Z",
      },
    ],
    purchases: [
      {
        id: 16,
        ownerId: 6,
        petId: 8,
        productName: "知育トイ（おやつ入れタイプ）",
        price: 2800,
        purchaseDate: "2025-12-10T00:00:00.000Z",
        source: "オンライン",
        eventName: null,
        notes: null,
        createdAt: "2025-12-10T10:00:00.000Z",
        updatedAt: "2025-12-10T10:00:00.000Z",
        pet: { id: 8, name: "コタロウ" },
      },
    ],
    letters: [],
    eventVisits: [],
    photos: [],
    customFields: [],
  },
];

// 初期化: _count フィールドの自動計算
for (const owner of owners) {
  owner._count = {
    pets: owner.pets.length,
    purchases: owner.purchases.length,
    photos: owner.photos.length,
  };
}

// --- ヘルパー関数 ---

export function getAllOwners(): Owner[] {
  return owners;
}

export function getOwnerById(id: number): Owner | undefined {
  return owners.find((o) => o.id === id);
}

export function searchOwners(query?: string, filter?: string): Owner[] {
  let result = [...owners];

  if (query) {
    const q = query.toLowerCase();
    result = result.filter(
      (o) =>
        o.name.toLowerCase().includes(q) ||
        o.phone?.toLowerCase().includes(q) ||
        o.email?.toLowerCase().includes(q) ||
        o.pets.some(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.breed?.toLowerCase().includes(q)
        )
    );
  }

  if (filter === "ambassador") {
    result = result.filter((o) => o.isAmbassador);
  }

  return result;
}

export function getAllPets(): (Pet & { owner: { id: number; name: string } })[] {
  return owners.flatMap((o) =>
    o.pets.map((p) => ({ ...p, owner: { id: o.id, name: o.name } }))
  );
}

export function getAllPurchases(): Purchase[] {
  return owners
    .flatMap((o) =>
      o.purchases.map((p) => ({
        ...p,
        owner: { id: o.id, name: o.name },
      }))
    )
    .sort(
      (a, b) =>
        new Date(b.purchaseDate).getTime() -
        new Date(a.purchaseDate).getTime()
    );
}

export function getAllEvents(): {
  eventName: string;
  eventDate: string;
  visitors: { id: number; name: string }[];
}[] {
  const eventMap = new Map<
    string,
    {
      eventName: string;
      eventDate: string;
      visitors: { id: number; name: string }[];
    }
  >();

  for (const owner of owners) {
    for (const visit of owner.eventVisits) {
      const key = `${visit.eventName}__${visit.eventDate}`;
      if (!eventMap.has(key)) {
        eventMap.set(key, {
          eventName: visit.eventName,
          eventDate: visit.eventDate,
          visitors: [],
        });
      }
      eventMap.get(key)!.visitors.push({ id: owner.id, name: owner.name });
    }
  }

  return Array.from(eventMap.values()).sort(
    (a, b) =>
      new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime()
  );
}

export function getAmbassadors(): Owner[] {
  return owners
    .filter((o) => o.isAmbassador)
    .sort(
      (a, b) =>
        new Date(a.ambassadorSince || 0).getTime() -
        new Date(b.ambassadorSince || 0).getTime()
    );
}

export function getAllPhotos(): Photo[] {
  return owners
    .flatMap((o) =>
      o.photos.map((p) => ({
        ...p,
        owner: { id: o.id, name: o.name },
      }))
    )
    .sort(
      (a, b) =>
        new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
}

export function getDashboardData() {
  const allPurchases = getAllPurchases();
  const allPhotos = getAllPhotos();
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const thisMonthEvents = new Set<string>();
  for (const owner of owners) {
    for (const visit of owner.eventVisits) {
      const d = new Date(visit.eventDate);
      if (d >= startOfMonth && d <= endOfMonth) {
        thisMonthEvents.add(visit.eventName);
      }
    }
  }

  return {
    totalOwners: owners.length,
    totalAmbassadors: owners.filter((o) => o.isAmbassador).length,
    totalPurchases: allPurchases.length,
    recentPurchases: allPurchases.slice(0, 5),
    thisMonthEventCount: thisMonthEvents.size,
    recentCustomers: owners.slice(0, 5),
    recentPhotos: allPhotos.slice(0, 8),
    totalPhotos: allPhotos.length,
  };
}
