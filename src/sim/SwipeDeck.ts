import type { BuildingId, RoleId } from "../data/schema";

export type SwipeCategory = "insa" | "akademik" | "ogrenci" | "butce";

export interface SwipeEffects {
  /** Cash delta in MB */
  budget?: number;
  /** Maps to KPI AK (Akreditasyon & Eğitim) */
  academic?: number;
  /** Maps to KPI OM (Öğrenci Memnuniyeti) */
  satisfaction?: number;
  /** Maps to KPI AI (Akademik İtibar) */
  reputation?: number;
  research?: number;
}

export interface SwipeChoice {
  label: string;
  stamp: string;
  effects: SwipeEffects;
  buildId?: BuildingId;
}

export interface SwipeCard {
  id: string;
  category: SwipeCategory;
  emoji: string;
  speaker: string;
  title: string;
  prompt: string;
  left: SwipeChoice;
  right: SwipeChoice;
  rescue?: boolean;
  /** Kartı getiren unvan. Yoksa konuşandan türetilir. */
  role?: RoleId;
}

export const SWIPE_CATEGORY_LABEL: Record<SwipeCategory, string> = {
  insa: "Kampüs İnşa Teklifi",
  akademik: "Akademik & Araştırma",
  ogrenci: "Öğrenci Yaşamı",
  butce: "Bütçe, Senato & Kriz",
};

const VALID_SWIPE_ROLES = new Set<string>([
  "rektor",
  "dekan",
  "bolum",
  "profesor",
  "ogrenci",
  "genelsekreter",
  "oidb",
  "sks",
  "strateji",
  "yapi",
]);

/** Kart Modu levhasında gösterilen tam unvan adları. */
export const SWIPE_ROLE_LABEL: Record<RoleId, string> = {
  rektor: "Rektör",
  dekan: "Dekan",
  bolum: "Bölüm Başkanı",
  profesor: "Profesör",
  ogrenci: "Öğrenci",
  genelsekreter: "Genel Sekreter",
  oidb: "Öğrenci İşleri",
  sks: "Sağlık, Kültür ve Spor",
  strateji: "Strateji Geliştirme",
  yapi: "Yapı İşleri",
};

/**
 * Konuşan → unvan yedek tablosu.
 * v1 destesi ve olay çeşitliliği dalındaki 12 kartın konuşanlarını kapsar;
 * o 12 kart bu dalda yoktur, PR #2 birleşirse role alanı olmadan da doğru unvanı alır.
 */
export const SWIPE_SPEAKER_ROLE: Record<string, RoleId> = {
  "Kütüphane Daire Başkanı": "genelsekreter",
  "Öğrenci Konseyi": "ogrenci",
  "Araştırma Dekanlığı": "dekan",
  "Sağlık, Kültür ve Spor": "sks",
  "Öğrenci İşleri": "oidb",
  "Spor Kulüpleri Birliği": "ogrenci",
  "Kültür Sanat Kulübü": "ogrenci",
  "Peyzaj Ekibi": "yapi",
  "Genel Sekreterlik": "genelsekreter",
  "Profesörler Kurulu": "profesor",
  "Uluslararası İlişkiler": "oidb",
  "Bilgisayar Bölümü": "bolum",
  "Uzaktan Eğitim Merkezi": "dekan",
  "Lisansüstü Enstitü": "profesor",
  "Yayın Komisyonu": "profesor",
  "Kütüphane Personeli": "genelsekreter",
  "Kampüs Ulaşım Birimi": "genelsekreter",
  "Yemekhane Komisyonu": "sks",
  "Robotik ve E-Spor Kulübü": "ogrenci",
  "Psikolojik Danışmanlık": "sks",
  "Strateji Daire Başkanı": "strateji",
  Senato: "rektor",
  "Yapı İşleri": "yapi",
  "Akreditasyon Kurulu": "dekan",
  "Personel Daire Başkanlığı": "genelsekreter",
  "Mezunlar Derneği": "oidb",
  "Mali İşler": "strateji",
  "Veterinerlik Kulübü": "ogrenci",
  "İletişim Topluluğu": "ogrenci",
  "Bilgi İşlem": "genelsekreter",
  "Tarih Bölümü": "bolum",
  "Sürekli Eğitim Merkezi": "dekan",
  Kütüphane: "genelsekreter",
  "Döner Sermaye": "strateji",
  "Erişilebilirlik Komisyonu": "yapi",
};

const CATEGORY_ROLE: Record<SwipeCategory, RoleId> = {
  insa: "yapi",
  akademik: "dekan",
  ogrenci: "ogrenci",
  butce: "strateji",
};

function isSwipeRoleId(value: unknown): value is RoleId {
  return typeof value === "string" && VALID_SWIPE_ROLES.has(value);
}

/** Kartın unvanı: geçerli role, yoksa konuşan, yoksa kategori. */
export function swipeCardRole(card: Pick<SwipeCard, "speaker" | "category"> & { role?: unknown }): RoleId {
  if (isSwipeRoleId(card.role)) return card.role;
  const fromSpeaker = SWIPE_SPEAKER_ROLE[card.speaker];
  if (fromSpeaker) return fromSpeaker;
  return CATEGORY_ROLE[card.category] ?? "dekan";
}

const approve = (label: string, effects: SwipeEffects, buildId?: BuildingId): SwipeChoice => ({ label, stamp: "✓ " + label.toLocaleUpperCase("tr-TR"), effects, buildId });
const decline = (label: string, effects: SwipeEffects): SwipeChoice => ({ label, stamp: "✕ " + label.toLocaleUpperCase("tr-TR"), effects });

export const SWIPE_DECK: SwipeCard[] = [
  // ---------------- Kampüs İnşa Teklifleri ----------------
  { id: "b_kutuphane", category: "insa", emoji: "📚", speaker: "Kütüphane Daire Başkanı", title: "Yeni Merkez Kütüphane", prompt: "Öğrenciler sessiz çalışma alanı ve 7/24 açık bir merkez kütüphane istiyor. İnşa edelim mi?",
    role: "genelsekreter",
    left: decline("Şimdilik ertele", { satisfaction: -3 }), right: approve("Kütüphaneyi kur", { academic: 6, satisfaction: 3 }, "kutuphane") },
  { id: "b_kafe", category: "insa", emoji: "☕", speaker: "Öğrenci Konseyi", title: "Kampüs Kafesi", prompt: "Ders aralarında oturulacak uygun fiyatlı bir kafe / yemekhane açılsın mı?",
    role: "ogrenci",
    left: decline("Gerek yok", { satisfaction: -2 }), right: approve("Kafeyi aç", { satisfaction: 6, budget: 1 }, "kafe") },
  { id: "b_lab", category: "insa", emoji: "🧪", speaker: "Araştırma Dekanlığı", title: "Araştırma Laboratuvarı", prompt: "Yeni projeler için modern bir araştırma laboratuvarı kurma teklifi geldi.",
    role: "dekan",
    left: decline("Beklet", { research: -2 }), right: approve("Laboratuvarı kur", { academic: 4, reputation: 4 }, "laboratuvar") },
  { id: "b_yurt", category: "insa", emoji: "🛏️", speaker: "Sağlık, Kültür ve Spor", title: "Öğrenci Yurdu", prompt: "Şehir dışından gelen öğrenciler için kampüs içi yurt talebi artıyor.",
    role: "sks",
    left: decline("Özel yurtlara bırak", { satisfaction: -3, reputation: -1 }), right: approve("Yurdu inşa et", { satisfaction: 7 }, "yurt") },
  { id: "b_derslik", category: "insa", emoji: "🏫", speaker: "Öğrenci İşleri", title: "Yeni Derslik Bloğu", prompt: "Artan kontenjan nedeniyle derslikler dolup taşıyor. Yeni blok yapılsın mı?",
    role: "oidb",
    left: decline("Sıkışık devam", { academic: -3, satisfaction: -2 }), right: approve("Derslik bloğu yap", { academic: 5 }, "derslik") },
  { id: "b_spor", category: "insa", emoji: "⚽", speaker: "Spor Kulüpleri Birliği", title: "Spor ve Sosyal Tesis", prompt: "Kulüpler kapalı spor salonu ve sosyal tesis için imza topladı.",
    role: "ogrenci",
    left: decline("Reddet", { satisfaction: -4 }), right: approve("Tesisi kur", { satisfaction: 6, reputation: 2 }, "spor") },
  { id: "b_amfi", category: "insa", emoji: "🎭", speaker: "Kültür Sanat Kulübü", title: "Açık Hava Amfisi", prompt: "Konser, söyleşi ve mezuniyetler için bir amfi yapılması öneriliyor.",
    role: "ogrenci",
    left: decline("Salon kirala", { budget: -2, satisfaction: 1 }), right: approve("Amfiyi yap", { satisfaction: 4, reputation: 3 }, "amfi") },
  { id: "b_avlu", category: "insa", emoji: "🌳", speaker: "Peyzaj Ekibi", title: "Kampüs Avlusu ve Meydan", prompt: "Binalar arasına yeşil bir avlu / buluşma meydanı kazandıralım mı?",
    role: "yapi",
    left: decline("Otopark yap", { budget: 2, satisfaction: -2 }), right: approve("Avluyu düzenle", { satisfaction: 5 }, "avlu") },
  { id: "b_kule", category: "insa", emoji: "🕰️", speaker: "Genel Sekreterlik", title: "Saat Kulesi ve İdari Bina", prompt: "Kampüsün simgesi olacak saat kulesi ve idari bina için proje hazır.",
    role: "genelsekreter",
    left: decline("Vazgeç", {}), right: approve("Kuleyi dik", { reputation: 6, academic: 1 }, "kule") },

  // ---------------- Akademik & Araştırma ----------------
  { id: "a_tubitak", category: "akademik", emoji: "🔬", speaker: "Profesörler Kurulu", title: "TÜBİTAK Proje Çağrısı", prompt: "Büyük bir TÜBİTAK çağrısına başvurmak için eş finansman gerekiyor.",
    role: "profesor",
    left: decline("Bu yıl başvurma", { research: -2 }), right: approve("Eş finansman ayır", { budget: -6, research: 7, reputation: 3 }) },
  { id: "a_degisim", category: "akademik", emoji: "🌍", speaker: "Uluslararası İlişkiler", title: "Uluslararası Değişim", prompt: "Avrupa'daki üç üniversiteyle Erasmus benzeri değişim anlaşması teklif edildi.",
    role: "oidb",
    left: decline("Ertele", { reputation: -2 }), right: approve("Anlaşmayı imzala", { budget: -4, reputation: 5, satisfaction: 3 }) },
  { id: "a_yz", category: "akademik", emoji: "🤖", speaker: "Bilgisayar Bölümü", title: "Yapay Zekâ Laboratuvarı", prompt: "Öğrenciler ve akademisyenler için GPU'lu bir yapay zekâ laboratuvarı isteniyor.",
    role: "bolum",
    left: decline("Bulut kredisi al", { budget: -3, research: 2 }), right: approve("Labı kur", { academic: 3, research: 5 }, "laboratuvar") },
  { id: "a_acikders", category: "akademik", emoji: "🧑‍🏫", speaker: "Uzaktan Eğitim Merkezi", title: "Açık Ders Arşivi", prompt: "Ders kayıtlarını herkese açık bir arşivde yayınlayalım mı?",
    role: "dekan",
    left: decline("Kapalı tut", { reputation: -1 }), right: approve("Arşivi aç", { budget: -2, reputation: 4, academic: 2 }) },
  { id: "a_doktora", category: "akademik", emoji: "🎓", speaker: "Lisansüstü Enstitü", title: "Doktora Burs Programı", prompt: "Nitelikli doktora öğrencisi çekmek için burs programı başlatılsın mı?",
    role: "profesor",
    left: decline("Bütçeyi koru", { research: -1 }), right: approve("Bursları başlat", { budget: -7, research: 6, reputation: 2 }) },
  { id: "a_yayin", category: "akademik", emoji: "📰", speaker: "Yayın Komisyonu", title: "Yayın Teşviki", prompt: "Uluslararası indeksli yayın yapan akademisyenlere teşvik verilsin mi?",
    role: "profesor",
    left: decline("Verme", { reputation: -2 }), right: approve("Teşvik ver", { budget: -4, reputation: 5, research: 2 }) },

  // ---------------- Öğrenci Yaşamı & Kulüpler ----------------
  { id: "o_senlik", category: "ogrenci", emoji: "🎉", speaker: "Öğrenci Konseyi", title: "Bahar Şenliği", prompt: "Bu yıl kampüste büyük bir bahar şenliği düzenlemek istiyoruz!",
    role: "ogrenci",
    left: decline("Bütçe yok", { satisfaction: -5 }), right: approve("Şenliği destekle", { budget: -5, satisfaction: 8, reputation: 1 }) },
  { id: "o_724", category: "ogrenci", emoji: "🌙", speaker: "Kütüphane Personeli", title: "7/24 Açık Kütüphane", prompt: "Sınav döneminde kütüphane gece boyunca açık kalsın mı? Ek personel gerekir.",
    role: "genelsekreter",
    left: decline("Normal saatler", { satisfaction: -2 }), right: approve("Gece açık tut", { budget: -3, satisfaction: 4, academic: 3 }) },
  { id: "o_ring", category: "ogrenci", emoji: "🚌", speaker: "Kampüs Ulaşım Birimi", title: "Ring Otobüsleri", prompt: "Yurtlar ve fakülteler arasında ücretsiz ring seferleri başlatılsın mı?",
    role: "genelsekreter",
    left: decline("Gerek yok", { satisfaction: -3 }), right: approve("Ringleri başlat", { budget: -4, satisfaction: 5 }) },
  { id: "o_menu", category: "ogrenci", emoji: "🍽️", speaker: "Yemekhane Komisyonu", title: "Yemekhane Menüsü", prompt: "Öğrenciler yemekhane menüsünün iyileştirilmesini ve fiyatların sabitlenmesini istiyor.",
    role: "sks",
    left: decline("Fiyatı artır", { budget: 4, satisfaction: -5 }), right: approve("Menüyü iyileştir", { budget: -4, satisfaction: 6 }) },
  { id: "o_robotik", category: "ogrenci", emoji: "🕹️", speaker: "Robotik ve E-Spor Kulübü", title: "Robotik & E-Spor Kulübü", prompt: "Yarışmalara katılmak için kulübe ekipman ve sponsorluk desteği isteniyor.",
    role: "ogrenci",
    left: decline("Destekleme", { satisfaction: -2, reputation: -1 }), right: approve("Destekle", { budget: -3, satisfaction: 4, reputation: 3 }) },
  { id: "o_psikoloji", category: "ogrenci", emoji: "🧠", speaker: "Psikolojik Danışmanlık", title: "Danışmanlık Merkezi", prompt: "Öğrencilere ücretsiz psikolojik danışmanlık için ek kadro talep ediliyor.",
    role: "sks",
    left: decline("Mevcut kadro yeter", { satisfaction: -3 }), right: approve("Kadro ekle", { budget: -3, satisfaction: 5 }) },

  // ---------------- Bütçe, Senato & Krizler ----------------
  { id: "k_sponsor", category: "butce", emoji: "🤝", speaker: "Strateji Daire Başkanı", title: "Sponsorluk Anlaşması", prompt: "Bir teknoloji şirketi kampüse sponsor olmak istiyor; karşılığında bina isim hakkı talep ediyor.",
    role: "strateji",
    left: decline("Bağımsız kal", { reputation: 2 }), right: approve("Sponsorluğu kabul et", { budget: 14, reputation: -2 }) },
  { id: "k_burs", category: "butce", emoji: "🎓", speaker: "Senato", title: "Burs ve Ücret Dengesi", prompt: "Senato, burs sayısını artırmak için bütçeden pay ayrılmasını görüşüyor.",
    role: "rektor",
    left: decline("Bursları sabit tut", { satisfaction: -2, budget: 2 }), right: approve("Bursları artır", { budget: -6, satisfaction: 5, reputation: 2 }) },
  { id: "k_enerji", category: "butce", emoji: "💡", speaker: "Yapı İşleri", title: "Enerji Tasarrufu", prompt: "LED aydınlatma ve güneş panellerine yatırım yaparak enerji giderlerini düşürelim mi?",
    role: "yapi",
    left: decline("Sonraya bırak", { budget: -2 }), right: approve("Yatırım yap", { budget: -5, reputation: 3 }) },
  { id: "k_yagmur", category: "butce", emoji: "🌧️", speaker: "Yapı İşleri", title: "Yağmur Altyapısı", prompt: "Yoğun yağışlarda kampüs yolları su altında kalıyor. Drenaj yenilensin mi?",
    role: "yapi",
    left: decline("Riski al", { satisfaction: -3, academic: -1 }), right: approve("Drenajı yenile", { budget: -5, satisfaction: 3 }) },
  { id: "k_yok", category: "butce", emoji: "📋", speaker: "Akreditasyon Kurulu", title: "YÖK Akreditasyon Ziyareti", prompt: "Akreditasyon heyeti gelecek ay kampüste olacak. Hazırlık için ek kaynak ayıralım mı?",
    role: "dekan",
    left: decline("Mevcut hâliyle gir", { academic: -4 }), right: approve("Hazırlığa yatırım yap", { budget: -5, academic: 7 }) },
  { id: "k_personel", category: "butce", emoji: "👩‍🏫", speaker: "Personel Daire Başkanlığı", title: "Akademik Kadro Talebi", prompt: "Bölümler ders yükü için yeni öğretim üyesi kadrosu istiyor.",
    role: "genelsekreter",
    left: decline("Kadroyu dondur", { academic: -3 }), right: approve("Kadro aç", { budget: -6, academic: 4, reputation: 2 }) },
  { id: "k_mezun", category: "butce", emoji: "🎗️", speaker: "Mezunlar Derneği", title: "Mezun Bağış Kampanyası", prompt: "Mezunlar derneği kampüs için bağış kampanyası başlatmayı öneriyor.",
    role: "oidb",
    left: decline("Gerek yok", {}), right: approve("Kampanyayı başlat", { budget: 9, reputation: 1 }) },

  // ---------------- Rescue ----------------
  { id: "r_acil", category: "butce", emoji: "🛟", speaker: "Mali İşler", title: "Acil Bütçe Desteği", prompt: "Kasa kritik seviyede! Mezun bağışçıları acil destek için hazır bekliyor.",
    role: "strateji",
    left: decline("Kemeri sık", { budget: 4, satisfaction: -3 }), right: approve("Acil desteği al", { budget: 22, reputation: -2 }), rescue: true },
];
