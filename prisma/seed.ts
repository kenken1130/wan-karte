import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import path from "path";

const DB_PATH = path.resolve(process.cwd(), "dev.db");
const adapter = new PrismaBetterSqlite3({ url: `file:${DB_PATH}` });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clear existing data
  await prisma.customField.deleteMany();
  await prisma.photo.deleteMany();
  await prisma.eventVisit.deleteMany();
  await prisma.letter.deleteMany();
  await prisma.purchase.deleteMany();
  await prisma.pet.deleteMany();
  await prisma.owner.deleteMany();

  // Seed owners
  const owner1 = await prisma.owner.create({
    data: {
      name: "田中 さくら",
      phone: "090-1234-5678",
      email: "sakura.tanaka@example.com",
      lineId: "sakura_tanaka",
      instagramId: "sakura_wanwan",
      instagramUrl: "https://www.instagram.com/sakura_wanwan",
      address: "東京都渋谷区1-2-3",
      notes: "毎月オンラインで購入してくれる常連さん。犬おやつ大好き！",
      isAmbassador: true,
      ambassadorSince: new Date("2024-04-01"),
    },
  });

  const owner2 = await prisma.owner.create({
    data: {
      name: "山田 花子",
      phone: "080-2345-6789",
      email: "hanako.yamada@example.com",
      lineId: "hanako_y",
      instagramId: "hanako_pets",
      instagramUrl: "https://www.instagram.com/hanako_pets",
      address: "神奈川県横浜市2-3-4",
      notes: "イベントで知り合い。お子さんも一緒に来てくれる。",
      isAmbassador: true,
      ambassadorSince: new Date("2024-06-15"),
    },
  });

  const owner3 = await prisma.owner.create({
    data: {
      name: "鈴木 一郎",
      phone: "070-3456-7890",
      email: "ichiro.suzuki@example.com",
      address: "埼玉県さいたま市3-4-5",
      notes: "アレルギーが多いわんこのオーナー。成分確認を徹底。",
      isAmbassador: false,
    },
  });

  const owner4 = await prisma.owner.create({
    data: {
      name: "佐藤 美咲",
      phone: "090-4567-8901",
      email: "misaki.sato@example.com",
      lineId: "misaki_sato_pet",
      address: "千葉県千葉市4-5-6",
      isAmbassador: false,
    },
  });

  const owner5 = await prisma.owner.create({
    data: {
      name: "高橋 誠",
      phone: "080-5678-9012",
      email: "makoto.takahashi@example.com",
      instagramId: "makoto_dogs",
      instagramUrl: "https://www.instagram.com/makoto_dogs",
      address: "東京都新宿区5-6-7",
      isAmbassador: false,
    },
  });

  // Seed pets
  const pet1 = await prisma.pet.create({
    data: {
      ownerId: owner1.id,
      name: "ポチ",
      birthday: new Date("2020-03-15"),
      breed: "トイプードル",
      gender: "male",
      species: "dog",
      allergies: "なし",
      notes: "元気いっぱい！おやつは何でも食べる。",
    },
  });

  const pet2 = await prisma.pet.create({
    data: {
      ownerId: owner1.id,
      name: "モモ",
      birthday: new Date("2022-07-20"),
      breed: "チワワ",
      gender: "female",
      species: "dog",
      allergies: "鶏肉",
      notes: "小柄でデリケート。アレルギーに注意。",
    },
  });

  const pet3 = await prisma.pet.create({
    data: {
      ownerId: owner2.id,
      name: "ハナ",
      birthday: new Date("2019-11-05"),
      breed: "柴犬",
      gender: "female",
      species: "dog",
      allergies: "なし",
      notes: "おとなしい性格。",
    },
  });

  const pet4 = await prisma.pet.create({
    data: {
      ownerId: owner3.id,
      name: "ゴロ",
      birthday: new Date("2021-01-10"),
      breed: "ミニチュアシュナウザー",
      gender: "male",
      species: "dog",
      allergies: "小麦・乳製品",
      notes: "アレルギー多め。グレインフリーのみ。",
    },
  });

  const pet5 = await prisma.pet.create({
    data: {
      ownerId: owner4.id,
      name: "ルナ",
      birthday: new Date("2023-05-22"),
      breed: "ポメラニアン",
      gender: "female",
      species: "dog",
      allergies: "なし",
      notes: "子犬、食欲旺盛。",
    },
  });

  const pet6 = await prisma.pet.create({
    data: {
      ownerId: owner5.id,
      name: "タロ",
      birthday: new Date("2018-08-30"),
      breed: "ゴールデンレトリバー",
      gender: "male",
      species: "dog",
      allergies: "なし",
      notes: "大型犬。おやつは大きめサイズが好み。",
    },
  });

  // Seed purchases
  const purchase1 = await prisma.purchase.create({
    data: {
      ownerId: owner1.id,
      petId: pet1.id,
      productName: "さつまいもジャーキー 100g",
      price: 1200,
      purchaseDate: new Date("2026-01-15"),
      source: "online",
      notes: "定期購入 初回",
    },
  });

  const purchase2 = await prisma.purchase.create({
    data: {
      ownerId: owner1.id,
      petId: pet2.id,
      productName: "無添加チキンスティック 50g",
      price: 980,
      purchaseDate: new Date("2026-01-20"),
      source: "online",
      notes: "モモちゃん用（鶏肉除外品）",
    },
  });

  const purchase3 = await prisma.purchase.create({
    data: {
      ownerId: owner2.id,
      petId: pet3.id,
      productName: "国産野菜チップス アソート",
      price: 1500,
      purchaseDate: new Date("2026-02-01"),
      source: "event",
      eventName: "代官山マルシェ 2026春",
      notes: "イベントで試食後に購入",
    },
  });

  const purchase4 = await prisma.purchase.create({
    data: {
      ownerId: owner3.id,
      petId: pet4.id,
      productName: "グレインフリー鹿肉スナック",
      price: 1800,
      purchaseDate: new Date("2026-01-28"),
      source: "online",
      notes: "アレルギー対応品",
    },
  });

  const purchase5 = await prisma.purchase.create({
    data: {
      ownerId: owner5.id,
      petId: pet6.id,
      productName: "大型犬用 牛タンジャーキー 200g",
      price: 2200,
      purchaseDate: new Date("2026-02-10"),
      source: "event",
      eventName: "目黒ドッグフェスタ 2026",
    },
  });

  const purchase6 = await prisma.purchase.create({
    data: {
      ownerId: owner4.id,
      petId: pet5.id,
      productName: "子犬用ミルクビスケット",
      price: 800,
      purchaseDate: new Date("2026-02-15"),
      source: "online",
    },
  });

  // Seed letters
  await prisma.letter.create({
    data: {
      ownerId: owner1.id,
      purchaseId: purchase1.id,
      content:
        "田中さま、いつもありがとうございます！ポチちゃんのお気に入りのさつまいもジャーキーをお届けします。今後ともよろしくお願いいたします。",
      sentDate: new Date("2026-01-16"),
    },
  });

  await prisma.letter.create({
    data: {
      ownerId: owner2.id,
      purchaseId: purchase3.id,
      content:
        "山田さま、代官山マルシェではご購入いただきありがとうございました！ハナちゃんに気に入っていただければ嬉しいです。またイベントでお会いしましょう！",
      sentDate: new Date("2026-02-02"),
    },
  });

  // Seed event visits
  await prisma.eventVisit.create({
    data: {
      ownerId: owner2.id,
      eventName: "代官山マルシェ 2026春",
      eventDate: new Date("2026-02-01"),
      notes: "お子さんと一緒に来場。試食をたくさんしてくれた。",
      purchasedItems: "国産野菜チップス アソート",
    },
  });

  await prisma.eventVisit.create({
    data: {
      ownerId: owner5.id,
      eventName: "目黒ドッグフェスタ 2026",
      eventDate: new Date("2026-02-10"),
      notes: "タロちゃんも一緒に来場。大型犬コーナーで人気に。",
      purchasedItems: "大型犬用 牛タンジャーキー 200g",
    },
  });

  await prisma.eventVisit.create({
    data: {
      ownerId: owner1.id,
      eventName: "目黒ドッグフェスタ 2026",
      eventDate: new Date("2026-02-10"),
      notes: "アンバサダーとしてPRに協力してくれた。",
      purchasedItems: "さつまいもジャーキー 100g × 2",
    },
  });

  // Seed custom fields
  await prisma.customField.create({
    data: {
      ownerId: owner1.id,
      fieldName: "お気に入りフレーバー",
      fieldValue: "さつまいも・かぼちゃ",
    },
  });

  await prisma.customField.create({
    data: {
      ownerId: owner1.id,
      fieldName: "次回おすすめ商品",
      fieldValue: "新作 紫芋チップス",
    },
  });

  await prisma.customField.create({
    data: {
      ownerId: owner3.id,
      fieldName: "対応可能食材",
      fieldValue: "鹿肉・馬肉・さつまいも",
    },
  });

  console.log("✅ シードデータを作成しました！");
  console.log(`  - 飼い主: 5件`);
  console.log(`  - ペット: 6件`);
  console.log(`  - 購入履歴: 6件`);
  console.log(`  - お手紙: 2件`);
  console.log(`  - イベント参加: 3件`);
  console.log(`  - カスタム項目: 3件`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
