// Kademe 3 Content — Aligned with /workspace/hayalindeki-universite/kademe2-3-content.json

export interface SimMoodEntry {
  id: string;
  moodTag: string;
  kinds: string[];
  statusText: string;
  lines: string[];
}

export interface GardenMilestone {
  id: string;
  name: string;
  category: "agac" | "bank" | "heykel" | "plaket" | "yapi" | "su_ogesi" | "anit";
  description: string;
  flavor: string;
  slotIndex: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const SIM_FIRST_NAMES_F: readonly string[] = ["Zeynep","Elif","Ayşe","Defne","Ecrin","İrem","Merve","Buse","Selin","Eylül","Ceren","Gizem","Melis","Derya","Esra","Büşra","Sude","Yağmur","Nehir","İlayda","Tuğçe","Aslı","Pelin","Sevgi"];
export const SIM_FIRST_NAMES_M: readonly string[] = ["Yusuf","Emir","Kerem","Mert","Burak","Emre","Ahmet","Mehmet","Mustafa","Kaan","Arda","Efe","Berk","Can","Oğuz","Furkan","Enes","Barış","Onur","Umut","Cem","Deniz","Tolga","Serkan"];
export const SIM_LAST_NAMES: readonly string[] = ["Yılmaz","Kaya","Demir","Şahin","Çelik","Yıldız","Yıldırım","Öztürk","Aydın","Özdemir","Arslan","Doğan","Kılıç","Aslan","Çetin","Kara","Koç","Kurt","Özkan","Şimşek","Polat","Korkmaz","Çakır","Erdoğan","Güneş","Aksoy","Yalçın","Tekin","Bulut","Acar"];
export const SIM_ACADEMIC_TITLES: readonly string[] = ["Prof. Dr.","Doç. Dr.","Dr. Öğr. Üyesi","Öğr. Gör. Dr.","Öğr. Gör.","Arş. Gör.","Arş. Gör. Dr."];
export const SIM_ADMIN_TITLES: readonly string[] = ["Daire Başkanı","Şube Müdürü","Şef","Uzman","Memur","Bilgisayar İşletmeni","Tekniker","Kütüphaneci","Sekreter","Destek Personeli"];
export const SIM_UNITS: readonly string[] = ["Yönetim Bilişim Sistemleri","Bilgisayar Mühendisliği","Tıp","Hukuk","Mimarlık","İktisat","Psikoloji","Hemşirelik","İşletme","Uluslararası İlişkiler","Öğrenci İşleri Daire Başkanlığı","Sağlık, Kültür ve Spor Daire Başkanlığı","Yapı İşleri ve Teknik Daire Başkanlığı","Kütüphane ve Dokümantasyon Daire Başkanlığı"];

export const SIM_MOOD_LINES: readonly SimMoodEntry[] = [
  {
    "id": "mood_notr_ogrenci",
    "moodTag": "notr",
    "kinds": [
      "ogrenci"
    ],
    "statusText": "Derse yetişmeye çalışıyor",
    "lines": [
      "Selam! Bugün üç ders, bir de topluluk toplantısı var.",
      "Kantin sırası yine uzamış ama idare ederiz.",
      "Şu ödevi teslim edince biraz nefes alacağım."
    ]
  },
  {
    "id": "mood_notr_akademisyen",
    "moodTag": "notr",
    "kinds": [
      "akademisyen"
    ],
    "statusText": "Ders notlarını gözden geçiriyor",
    "lines": [
      "Merhaba, birazdan danışmanlık saatim başlıyor.",
      "Hakem raporları geldi, bakalım neler demişler.",
      "Öğrenciler bu dönem oldukça meraklı."
    ]
  },
  {
    "id": "mood_notr_idari",
    "moodTag": "notr",
    "kinds": [
      "idari"
    ],
    "statusText": "EBYS'de evrak kontrol ediyor",
    "lines": [
      "Buyurun, hangi belgeyi arıyordunuz?",
      "Üst yazı imzaya gitti, birazdan döner.",
      "Bugün gelen evrak sayısı epey fazla."
    ]
  },
  {
    "id": "mood_mutlu",
    "moodTag": "mutlu",
    "kinds": [
      "ogrenci",
      "akademisyen",
      "idari"
    ],
    "statusText": "Keyfi yerinde, kampüsten memnun",
    "lines": [
      "Kampüs bu dönem gerçekten iyiye gidiyor!",
      "Yönetim bizi dinliyor, bu hoşuma gidiyor.",
      "Arkadaşlarıma bu üniversiteyi tavsiye ediyorum."
    ]
  },
  {
    "id": "mood_yemekhane_memnun",
    "moodTag": "yemekhane_memnun",
    "kinds": [
      "ogrenci",
      "idari"
    ],
    "statusText": "Yemekhaneden memnun çıkıyor",
    "lines": [
      "Bugün menüde kuru fasulye vardı, efsaneydi!",
      "Porsiyonlar büyümüş, herkes fark etti.",
      "Yemekhane kartına para yüklemek artık dert değil."
    ]
  },
  {
    "id": "mood_yemekhane_sikayet",
    "moodTag": "yemekhane_sikayet",
    "kinds": [
      "ogrenci"
    ],
    "statusText": "Yemekhane sırasında söyleniyor",
    "lines": [
      "Yine pilav mı? Bari sıcak olsaydı...",
      "Sıra kapıya kadar uzuyor, ders kaçacak.",
      "Yemekhane için bir şey yapılacak mı acaba?"
    ]
  },
  {
    "id": "mood_sinav_haftasi",
    "moodTag": "sinav_haftasi",
    "kinds": [
      "ogrenci"
    ],
    "statusText": "Sınav haftası: kütüphanede yer arıyor",
    "lines": [
      "Kütüphanede boş masa kalmamış!",
      "Üçüncü kahvem... daha üçüncü gün.",
      "Final haftası bitsin, sahile ineceğim."
    ]
  },
  {
    "id": "mood_sinav_haftasi_akademik",
    "moodTag": "sinav_haftasi",
    "kinds": [
      "akademisyen"
    ],
    "statusText": "Sınav kâğıdı okuyor",
    "lines": [
      "Kâğıtlar bitmek bilmiyor ama güzel cevaplar var.",
      "Notları otomasyona girmem gerek, son gün yarın.",
      "Bütünleme listesi şimdiden kabarık."
    ]
  },
  {
    "id": "mood_butce_sikintisi_idari",
    "moodTag": "butce_sikintisi",
    "kinds": [
      "idari"
    ],
    "statusText": "Bütçe kısıtını hesaplıyor",
    "lines": [
      "Kırtasiye siparişini yine erteledik.",
      "Ödenek gelmeden ihale yapamıyoruz.",
      "Tasarruf genelgesi panoda asılı."
    ]
  },
  {
    "id": "mood_butce_sikintisi_akademik",
    "moodTag": "butce_sikintisi",
    "kinds": [
      "akademisyen"
    ],
    "statusText": "Laboratuvar sarf malzemesi bekliyor",
    "lines": [
      "Sarf malzeme talebi iki aydır bekliyor.",
      "Kongre desteği bu yıl kısıldı.",
      "Bütçe toparlanırsa projeyi büyüteceğiz."
    ]
  },
  {
    "id": "mood_senlik",
    "moodTag": "senlik",
    "kinds": [
      "ogrenci",
      "akademisyen",
      "idari"
    ],
    "statusText": "Bahar şenliği coşkusunda",
    "lines": [
      "Akşam konser var, sahne önünden yer tuttum!",
      "Topluluk standında bileklik dağıtıyoruz.",
      "Bir günlüğüne notları unutalım!"
    ]
  },
  {
    "id": "mood_mezuniyet",
    "moodTag": "mezuniyet",
    "kinds": [
      "ogrenci"
    ],
    "statusText": "Kep ve cübbesiyle törene hazırlanıyor",
    "lines": [
      "Dört yıl nasıl geçti anlamadım!",
      "Annem kep atma anını çekmek için en önde.",
      "Kepimi havaya en yükseğe ben atacağım!"
    ]
  }
];

export const GARDEN_MILESTONES: readonly GardenMilestone[] = [
  {
    "id": "bahce_bilgelik_cinari",
    "name": "Bilgelik Çınarı",
    "category": "agac",
    "description": "Araştırma (AC) ≥ 58 veya en az 2 rol aksiyonu tamamlandığında açılır.",
    "flavor": "'Akademik Teşvik ve Q1 Yayın Yarışı' kartında 'Q1 yayınlara ek BAP desteği' seçildiyse.",
    "slotIndex": 0
  },
  {
    "id": "bahce_mezunlar_banki",
    "name": "Mezunlar Bankı",
    "category": "bank",
    "description": "Dönem 2'ye ulaşıldığında veya kampüste en az 6 bina bulunduğunda açılır.",
    "flavor": "'Mezuniyet ve Kariyer Fuarı' kartında 'Büyük fuar ve mezun buluşması' seçildiyse.",
    "slotIndex": 1
  },
  {
    "id": "bahce_proje_heykeli",
    "name": "Proje Meşalesi Heykeli",
    "category": "heykel",
    "description": "Araştırma (AC) ≥ 64 veya kampüste bir Laboratuvar kurulduğunda açılır.",
    "flavor": "'Büyük TÜBİTAK / AB Projesi Kazanımı' olayı yaşandıysa.",
    "slotIndex": 2
  },
  {
    "id": "bahce_akreditasyon_plaket_duvari",
    "name": "Akreditasyon Plaket Duvarı",
    "category": "plaket",
    "description": "Akreditasyon (AK) ≥ 60 veya Akreditasyon Hattı kombosu tetiklendiğinde açılır.",
    "flavor": "'YÖKAK Kurumsal Akreditasyon Denetimi' kartında 'Kanıt ve iyileştirme seferberliği' seçildiyse ve AK ≥ 70 ise.",
    "slotIndex": 3
  },
  {
    "id": "bahce_acik_hava_laboratuvari",
    "name": "Açık Hava Laboratuvarı",
    "category": "yapi",
    "description": "En az 2 bina sinerjisi keşfedildiğinde veya 2 Laboratuvar kurulduğunda açılır.",
    "flavor": "'Teknokent ve Sektör İş Birliği' kartında 'Ortak laboratuvarı kur' seçildiyse.",
    "slotIndex": 4
  },
  {
    "id": "bahce_gunes_paneli_cardagi",
    "name": "Güneş Paneli Çardağı",
    "category": "yapi",
    "description": "Kampüste hem Avlu hem Kafe birlikte bulunduğunda açılır.",
    "flavor": "'Yeşil ve Yaya Kampüs Dönüşümü' senato gündemi kabul edildiyse.",
    "slotIndex": 5
  },
  {
    "id": "bahce_mezunlar_cesmesi",
    "name": "Mezunlar Çeşmesi",
    "category": "su_ogesi",
    "description": "Kasa ≥ 115 MB olduğunda veya Üniversite Kademe 2'ye yükseldiğinde açılır.",
    "flavor": "'Mezun Bağış Kampanyası' kartında 'Kampanyayı başlat, isim hakkını ver' seçildiyse.",
    "slotIndex": 6
  },
  {
    "id": "bahce_odul_kuresi",
    "name": "Ödül Küresi",
    "category": "anit",
    "description": "Akademik İtibar (AI) ≥ 70 ve Araştırma (AC) ≥ 65 olduğunda açılır.",
    "flavor": "Akademik İtibar ≥ 75 ve Araştırma ≥ 70 olduğunda.",
    "slotIndex": 7
  },
  {
    "id": "bahce_ogrenci_dostu_salincak",
    "name": "Öğrenci Dostu Salıncak Köşesi",
    "category": "yapi",
    "description": "Öğrenci Memnuniyeti (OM) ≥ 65 veya Spor Tesisi kurulduğunda açılır.",
    "flavor": "'Yemekhane ve Yurt Memnuniyet Krizi' kartında 'Yemek ihalesini yenile, porsiyonu artır' seçildiyse.",
    "slotIndex": 8
  },
  {
    "id": "bahce_erasmus_dunya_kuresi",
    "name": "Dünya Dostluk Küresi",
    "category": "heykel",
    "description": "Ansiklopedi Quiz'de en az 3 soru çözüldüğünde veya İtibar (AI) ≥ 62 olduğunda açılır.",
    "flavor": "'Erasmus+ İkili Anlaşma Teklifi' kartında 'Üç anlaşmayı da imzala' seçildiyse.",
    "slotIndex": 9
  },
  {
    "id": "bahce_dayanisma_taslari",
    "name": "Dayanışma Taşları",
    "category": "anit",
    "description": "Mali Sürdürülebilirlik (MS) ≥ 65 ve Personel Memnuniyeti (PM) ≥ 60 olduğunda açılır.",
    "flavor": "'Bütçe Kesintisi ve Ödenek Krizi' kartında 'Yatırımları dondur, hizmeti koru' seçildiyse.",
    "slotIndex": 10
  },
  {
    "id": "bahce_sprint_sampiyon_kubbesi",
    "name": "Sprint Şampiyonları Kubbesi",
    "category": "anit",
    "description": "10 Dönemlik Sprint 900+ TP ile tamamlandığında açılır.",
    "flavor": "Herhangi bir haftalık 10 dönem sprintte Altın madalya kazanıldıysa.",
    "slotIndex": 11
  }
];

export const ENCYCLOPEDIA_QUIZ: readonly QuizQuestion[] = [
  {
    "id": "q_senato_yk",
    "question": "2547 sayılı Yükseköğretim Kanunu'na göre üniversitenin eğitim-öğretim, bilimsel araştırma ve yayın faaliyetlerinde en üst akademik karar organı hangisidir?",
    "options": [
      "Üniversite Senatosu",
      "Üniversite Yönetim Kurulu",
      "Genel Sekreterlik",
      "Strateji Geliştirme Daire Başkanlığı"
    ],
    "correctIndex": 0,
    "explanation": "Üniversite Senatosu akademik konularda en üst karar organıdır; Yönetim Kurulu ise idari ve mali uygulamalarda Rektöre yardımcı olur."
  },
  {
    "id": "q_yokak",
    "question": "Türkiye'de yükseköğretim kurumlarının kurumsal dış değerlendirme ve akreditasyon süreçlerini yürüten bağımsız kamu kurumu hangisidir?",
    "options": [
      "ÖSYM",
      "YÖKAK",
      "TÜBİTAK",
      "KPSS Merkezi"
    ],
    "correctIndex": 1,
    "explanation": "Yükseköğretim Kalite Kurulu (YÖKAK), üniversitelerin kalite güvence sistemlerini ve kurumsal akreditasyonlarını değerlendirir."
  },
  {
    "id": "q_akts",
    "question": "Bologna Süreci kapsamında bir akademik yılda tam zamanlı bir lisans öğrencisinin standart iş yükü kaç AKTS (ECTS) kredisine karşılık gelir?",
    "options": [
      "30 AKTS",
      "45 AKTS",
      "60 AKTS",
      "90 AKTS"
    ],
    "correctIndex": 2,
    "explanation": "Bir akademik yıl (Güz + Bahar) 60 AKTS, dört yıllık bir lisans programı ise toplam 240 AKTS kredisinden oluşur."
  },
  {
    "id": "q_bap",
    "question": "Üniversite bünyesinde öğretim üyelerinin bilimsel araştırma projelerini öz kaynaklarla destekleyen birim kısaca nasıl adlandırılır?",
    "options": [
      "ÖİDB",
      "SKS",
      "BAP",
      "EBYS"
    ],
    "correctIndex": 2,
    "explanation": "Bilimsel Araştırma Projeleri (BAP) Koordinasyon Birimi, üniversite içi araştırma fonlarını ve proje desteklerini yönetir."
  },
  {
    "id": "q_sks",
    "question": "Kampüste beslenme, barınma, sağlık, spor ve öğrenci toplulukları hizmetlerinden sorumlu daire başkanlığı hangisidir?",
    "options": [
      "Sağlık, Kültür ve Spor (SKS)",
      "Öğrenci İşleri (ÖİDB)",
      "Yapı İşleri ve Teknik",
      "Bilgi İşlem"
    ],
    "correctIndex": 0,
    "explanation": "SKS Daire Başkanlığı yemekhane, yurt/sosyal tesis, kulüp etkinlikleri ve kampüs yaşam kalitesini yürütür."
  },
  {
    "id": "q_oidb",
    "question": "Akademik takvim, ders kayıtları, kontenjan/doluluk takibi ve diploma işlemlerini yürüten temel idari birim hangisidir?",
    "options": [
      "Strateji Geliştirme",
      "Öğrenci İşleri Daire Başkanlığı (ÖİDB)",
      "Kütüphane ve Dokümantasyon",
      "Personel Daire Başkanlığı"
    ],
    "correctIndex": 1,
    "explanation": "ÖİDB öğrencinin üniversiteye girişinden mezuniyetine kadar tüm kayıt, takvim ve mezuniyet süreçlerini yönetir."
  },
  {
    "id": "q_oran",
    "question": "Öğrenci / Akademisyen oranının aşırı yükselmesi (ör. 35:1 üstü) üniversite yönetiminde öncelikle hangi riski tetikler?",
    "options": [
      "Araştırma fonlarının otomatik ikiye katlanması",
      "Eğitim kalitesi ve öğrenci memnuniyetinde düşüş",
      "Bina bakım giderlerinin sıfırlanması",
      "Kütüphane kapasitesinin artması"
    ],
    "correctIndex": 1,
    "explanation": "Aşırı kalabalık sınıflar ve yüksek danışmanlık yükü hem akademik kaliteyi hem de öğrenci ve personel memnuniyetini hızla düşürür."
  },
  {
    "id": "q_vakif_devlet",
    "question": "Türkiye'de vakıf üniversitelerinin mali yapısını devlet üniversitelerinden ayıran temel gelir unsuru hangisidir?",
    "options": [
      "Merkezi bütçeden tam hazine ödeneği",
      "Öğrenim ücretleri, burs dengesi ve vakıf katkıları",
      "Belediye vergileri",
      "Sadece yemekhane gelirleri"
    ],
    "correctIndex": 1,
    "explanation": "Vakıf üniversiteleri öğrenim ücreti ve burs dengesiyle finanse edilirken, devlet üniversitelerinin ana kaynağı merkezi bütçe ödenekleridir."
  },
  {
    "id": "q_q1",
    "question": "Akademik yayıncılıkta bir derginin kendi alanındaki etki faktörü sıralamasında en üst %25'lik dilimde yer alması nasıl ifade edilir?",
    "options": [
      "Q1",
      "Q4",
      "TR-100",
      "B-Sınıfı"
    ],
    "correctIndex": 0,
    "explanation": "Q1 (Quartile 1), alanındaki en yüksek etki değerine sahip ilk %25'lik uluslararası hakemli dergi grubunu ifade eder."
  },
  {
    "id": "q_teknokent",
    "question": "Üniversite laboratuvarları ile sanayi kuruluşlarının ortak Ar-Ge ve girişimcilik yürüttüğü bölgeye ne ad verilir?",
    "options": [
      "Teknoloji Geliştirme Bölgesi (Teknokent)",
      "Açıköğretim Merkezi",
      "Genel Evrak Arşivi",
      "Rektörlük Protokol Alanı"
    ],
    "correctIndex": 0,
    "explanation": "Teknokentler üniversite-sanayi iş birliğini, patent üretimini ve öğrenci/akademisyen girişimciliğini destekler."
  },
  {
    "id": "q_genel_sekreter",
    "question": "Üniversitenin tüm idari teşkilatının (daire başkanlıklarının) eşgüdümünden ve Senato/Yönetim Kurulu raportörlüğünden kim sorumludur?",
    "options": [
      "Dekan",
      "Genel Sekreter",
      "Bölüm Başkanı",
      "Öğrenci Temsilcisi"
    ],
    "correctIndex": 1,
    "explanation": "Genel Sekreter, üniversite idari teşkilatının başıdır ve üst kurullarda oy hakkı olmaksızın raportörlük yapar."
  },
  {
    "id": "q_erasmus",
    "question": "Avrupa yükseköğretim alanında öğrenci ve akademisyen hareketliliğini destekleyen uluslararası değişim programı hangisidir?",
    "options": [
      "Erasmus+",
      "KPSS+",
      "YKS-Global",
      "BAP-EU"
    ],
    "correctIndex": 0,
    "explanation": "Erasmus+ programı ikili anlaşmalarla öğrenci ve öğretim elemanlarının yurtdışında eğitim, staj ve ders verme hareketliliğini sağlar."
  }
];

export const QUIZ_KP_REWARD = 15;
