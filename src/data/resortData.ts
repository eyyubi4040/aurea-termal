export const CDN_BASE = "https://storage.googleapis.com/eycodex/aurea-termal";

export const MEDIA = {
  logo: `${CDN_BASE}/images/Aurealogo.png`,
  logoLight: `${CDN_BASE}/images/Aurealogo-light.png`,
  heroPool: `${CDN_BASE}/images/hero-thermal-pool.jpg`,
  suiteRoyal: `${CDN_BASE}/images/suite-royal-thermal.jpg`,
  suiteVilla: `${CDN_BASE}/images/suite-villa-garden.jpg`,
  suitePanoramic: `${CDN_BASE}/images/suite-panoramic-king.jpg`,
  spaHamam: `${CDN_BASE}/images/spa-hamam-sanctuary.jpg`,
  spaRitual: `${CDN_BASE}/images/spa-wellness-ritual.jpg`,
  gastronomy: `${CDN_BASE}/images/gastronomy-fine-dining.jpg`,
  mineralWater: `${CDN_BASE}/images/thermal-mineral-water.jpg`,
  favicon: `${CDN_BASE}/favicon.svg`,
} as const;

export const DIRECT_DISCOUNT_RATE = 0.18; // %18 Komisyonsuz Direkt Rezervasyon Avantajı

export interface SuiteRoom {
  id: string;
  slug: string;
  name: string;
  category: "termal-havuzlu" | "villa" | "panoramik" | "aile";
  categoryLabel: string;
  tagline: string;
  description: string;
  areaSqm: number;
  maxGuests: number;
  bedType: string;
  thermalTemp: string;
  view: string;
  otaNightlyPrice: number; // OTA (Booking/Expedia) fiyatı
  directNightlyPrice: number; // Komisyonsuz Direkt Fiyat (%18 avantaj)
  remainingUnits: number;
  featured?: boolean;
  image: string;
  gallery: string[];
  highlights: string[];
  amenities: string[];
}

export const SUITES: SuiteRoom[] = [
  {
    id: "phrygia-royal-thermal-suite",
    slug: "terme-royal-termal-suit",
    name: "Terme Royal Termal Süit",
    category: "termal-havuzlu",
    categoryLabel: "Özel Termal Havuzlu",
    tagline: "Odanızın içinde 41°C doğal kaynaklı özel traverten termal havuz",
    description:
      "Kırşehir Terme'nin huzurlu vadisine bakan tabandan tavana cam cephesi ve yalnızca size ait 14 m² derin traverten termal havuzuyla kesintisiz şifa ve mutlak mahremiyet.",
    areaSqm: 78,
    maxGuests: 3,
    bedType: "1 Super King Yatak + Dinlenme Divanı",
    thermalTemp: "41°C Sürekli Taze Kaynak",
    view: "Terme Vadisi & Çam Korusu",
    otaNightlyPrice: 14800,
    directNightlyPrice: 12136,
    remainingUnits: 2,
    featured: true,
    image: MEDIA.suiteRoyal,
    gallery: [MEDIA.suiteRoyal, MEDIA.mineralWater, MEDIA.spaHamam],
    highlights: [
      "Oda içi 14 m² özel traverten termal havuz",
      "Özel buhar odası & yağmur duşu",
      "Organik pamuklu bornoz & yastık menüsü",
      "Direkt rezervasyona özel 14:00 geç çıkış",
    ],
    amenities: [
      "41°C Doğal Mineral Termal Havuz",
      "Sedir Ağacı Tavan & Yerden Isıtma",
      "Nespresso Vertuo & Bitki Çayı Barı",
      "Bang & Olufsen Akustik Sistem",
      "Özel Balkon & Şezlong",
      "7/24 Kişisel Butler Hattı",
    ],
  },
  {
    id: "aurea-sanctuary-pool-villa",
    slug: "aurea-sanctuary-termal-villa",
    name: "Aurea Sanctuary Termal Villa",
    category: "villa",
    categoryLabel: "Müstakil Termal Villa",
    tagline: "Dışa kapalı taş avlu, açık termal havuz ve şömineli yaşam alanı",
    description:
      "Tamamen korunaklı taş avlusu içerisinde dört mevsim buharı tüten açık bazalt termal havuzu, çukur ateş başı locası ve özel hamamıyla seçkin balayı ve aile konaklamaları için tasarlandı.",
    areaSqm: 135,
    maxGuests: 4,
    bedType: "2 King Yatak Odası + Şömineli Salon",
    thermalTemp: "42°C Özel Açık & Kapalı Termal",
    view: "Özel Korunaklı Avlu & Bahçe",
    otaNightlyPrice: 23500,
    directNightlyPrice: 19270,
    remainingUnits: 1,
    featured: true,
    image: MEDIA.suiteVilla,
    gallery: [MEDIA.suiteVilla, MEDIA.heroPool, MEDIA.spaRitual],
    highlights: [
      "%100 muhafazakar, dışa tamamen kapalı avlu",
      "24 m² ısıtmalı açık bazalt termal havuz",
      "Villa içi özel Türk hamamı & şömine",
      "Ücretsiz VIP havalimanı / YHT transferi",
    ],
    amenities: [
      "Özel Açık Termal Havuz (24 m²)",
      "Villa İçi Özel Mermer Hamam",
      "Odun Ateşli Avlu Şöminesi",
      "2 Ayrı Ebeveyn Banyolu Yatak Odası",
      "Gurme Karşılama & Organik Meyve Tabağı",
      "Özel Vale & Elektrikli Araç Şarjı",
    ],
  },
  {
    id: "obsidian-panoramic-king",
    slug: "obsidyen-panoramik-king-suit",
    name: "Obsidyen Panoramik King Süit",
    category: "panoramik",
    categoryLabel: "Panoramik Süit",
    tagline: "Sıcak traverten mimari, vadi manzaralı teras ve özel termal küvet",
    description:
      "Doğal ceviz ahşap, el yontması traverten ve fırçalanmış bronz detayların kusursuz dengesi. Geniş terasında sabah sisini izlerken banyonuzda saf termal mineral suyun tadını çıkarın.",
    areaSqm: 54,
    maxGuests: 2,
    bedType: "1 King Yatak",
    thermalTemp: "40°C Derin Termal Küvet",
    view: "Panoramik Dağ & Vadi",
    otaNightlyPrice: 9800,
    directNightlyPrice: 8036,
    remainingUnits: 4,
    featured: true,
    image: MEDIA.suitePanoramic,
    gallery: [MEDIA.suitePanoramic, MEDIA.heroPool, MEDIA.gastronomy],
    highlights: [
      "Vadi manzaralı 12 m² özel teras",
      "Banyo içi termal mineral taş küvet",
      "Tüm ortak termal havuz & spa alanlarına erişim",
      "Sabah gurme serpme kahvaltı & akşam yemeği",
    ],
    amenities: [
      "Doğal Termal Su Bağlantılı Taş Küvet",
      "Geniş Panoramik Balkon",
      "Organik Anadolu Zeytinyağlı Banyo Serisi",
      "Akıllı Oda Otomasyonu & Karartma Perde",
      "Ücretsiz Fiber Wi-Fi & Çalışma Alanı",
      "Yastık & Uyku Aromaterapi Menüsü",
    ],
  },
  {
    id: "anatolia-grand-family-suite",
    slug: "anadolu-grand-aile-termal-suit",
    name: "Anadolu Grand Aile Termal Süiti",
    category: "aile",
    categoryLabel: "Aile Süiti",
    tagline: "Ara kapılı çift yatak odası ve aileye özel kapalı termal havuz",
    description:
      "Çocuklu aileler ve kalabalık konaklamalar için geniş yaşam alanı, iki bağımsız yatak odası ve çocuk dostu sığ kademeli özel termal havuzu ile konforu bir arada sunar.",
    areaSqm: 102,
    maxGuests: 5,
    bedType: "1 King + 2 Tek Kişilik Yatak + Salon",
    thermalTemp: "39°C Aile Dostu Özel Termal",
    view: "Botanik Bahçe & Çamlık",
    otaNightlyPrice: 17900,
    directNightlyPrice: 14678,
    remainingUnits: 2,
    featured: false,
    image: MEDIA.suiteRoyal,
    gallery: [MEDIA.suiteRoyal, MEDIA.suitePanoramic, MEDIA.heroPool],
    highlights: [
      "İki bağımsız yatak odası ve ara kapılı mahremiyet",
      "Çocuk kademeli özel oda içi termal havuz",
      "0–6 yaş 2 çocuk tamamen ücretsiz konaklama",
      "Aileye özel 60 dk VIP hamam rezervasyon hakkı",
    ],
    amenities: [
      "Özel Kademeli Termal Havuz",
      "2 Banyo & Çift Lavabo",
      "Çocuk Bornoz & Organik Bakım Seti",
      "Geniş Oturma Grubu & Yemek Köşesi",
      "Ücretsiz Çocuk Kulübü Erişimi",
      "Mini Mutfak & Bebek Ekipmanları",
    ],
  },
];

export interface BoardPlan {
  id: "hb" | "fb-wellness";
  name: string;
  subtitle: string;
  extraPerAdultPerNight: number;
  inclusions: string[];
}

export const BOARD_PLANS: BoardPlan[] = [
  {
    id: "hb",
    name: "Yarım Pansiyon Gurme",
    subtitle: "Organik Anadolu Kahvaltısı + Şef Akşam Yemeği",
    extraPerAdultPerNight: 0,
    inclusions: [
      "Çiftlikten sofraya açık büfe & alakart sabah kahvaltısı",
      "5 aşamalı mevsimsel şef akşam yemeği",
      "16:00 Termal Çay Saati & artizan tatlılar",
      "Tüm termal havuzlar, sauna, buhar ve tuz odası erişimi",
    ],
  },
  {
    id: "fb-wellness",
    name: "Tam Pansiyon Wellness Plus",
    subtitle: "3 Öğün Gurme + Günlük Detoks Bar + 1 Spa Ritüeli",
    extraPerAdultPerNight: 1850,
    inclusions: [
      "Sabah, öğle wellness büfesi ve şef akşam yemeği",
      "Gün boyu soğuk sıkım detoks & bitki iksirleri",
      "Konaklama başına kişi başı 50 dk Aromaterapi Masajı",
      "Öncelikli VIP termal aile banyosu rezervasyonu",
    ],
  },
];

export interface BookingAddOn {
  id: string;
  name: string;
  duration: string;
  description: string;
  price: number;
  priceUnit: string;
  category: "spa" | "transfer" | "romantik";
}

export const BOOKING_ADDONS: BookingAddOn[] = [
  {
    id: "private-hamam",
    name: "Özel Sultan Hamam & Kese-Köpük Ritüeli",
    duration: "75 Dakika • 2 Kişilik",
    description: "Tamamen size ayrılmış mermer hamamda organik zeytinyağlı kese, köpük masajı ve soğuk meyve ikramı.",
    price: 3400,
    priceUnit: "Çift / Tek Sefer",
    category: "spa",
  },
  {
    id: "volcanic-stone-massage",
    name: "Sıcak Bazalt Taşı & Mineral Yağ Terapisi",
    duration: "60 Dakika • Kişi Başı",
    description: "Anadolu volkanik bazalt taşları ve sıcak aromatik yağlarla derin kas gevşetme ve dolaşım yenileme.",
    price: 2200,
    priceUnit: "Kişi Başı",
    category: "spa",
  },
  {
    id: "vip-transfer",
    name: "Mercedes V-Class VIP Transfer (Kapadokya / Kayseri Havalimanı)",
    duration: "Gidiş-Dönüş Özel Şoförlü",
    description: "Nevşehir Kapadokya veya Kayseri Havalimanı'ndan karşılama ve Kırşehir otel kapısına kesintisiz ulaşım.",
    price: 2900,
    priceUnit: "Araç Başı (Gidiş-Dönüş)",
    category: "transfer",
  },
  {
    id: "honeymoon-ritual",
    name: "Balayı & Kutlama Süit Hazırlığı",
    duration: "Giriş Günü Özel",
    description: "Termal havuz kenarı gül yaprakları, el yapımı çikolata, alkolsüz köpüklü üzüm şırası veya şarap, odaya kahvaltı.",
    price: 2600,
    priceUnit: "Konaklama Başı",
    category: "romantik",
  },
];

export const MINERAL_ANALYSIS = [
  {
    symbol: "HCO₃⁻",
    name: "Bikarbonat",
    value: "1.420",
    unit: "mg/L",
    benefit: "Kas ve eklem yorgunluğunu giderir, cildi pH dengesiyle yeniler.",
  },
  {
    symbol: "Ca²⁺",
    name: "Kalsiyum",
    value: "248",
    unit: "mg/L",
    benefit: "Kemik ve eklem dokularını destekler, cilt bariyerini güçlendirir.",
  },
  {
    symbol: "Mg²⁺",
    name: "Magnezyum",
    value: "94",
    unit: "mg/L",
    benefit: "Sinir sistemini sakinleştirir, derin ve kaliteli uyku sağlar.",
  },
  {
    symbol: "SO₄²⁻",
    name: "Sülfat & Kükürt",
    value: "312",
    unit: "mg/L",
    benefit: "Doğal detoks etkisi sunar, dermatolojik yenilenmeyi hızlandırır.",
  },
  {
    symbol: "Na⁺",
    name: "Sodyum",
    value: "418",
    unit: "mg/L",
    benefit: "Hücresel mineral emilimini ve kan dolaşımını dengeler.",
  },
  {
    symbol: "42°C",
    name: "Kaynak Sıcaklığı",
    value: "42.4",
    unit: "°C",
    benefit: "Isıtma veya kimyasal işlem olmadan 780 m derinlikten saf çıkış.",
  },
];

export const DIRECT_PERKS = [
  {
    title: "%18 Anında Fiyat Avantajı",
    description: "Booking, Expedia ve acente komisyonlarını aradan çıkarıyor; bu tasarrufu doğrudan oda fiyatınıza yansıtıyoruz.",
  },
  {
    title: "Ön Ödemesiz Otelde Öde Güvencesi",
    description: "Kartınızdan anında çekim yapılmaz. Dilerseniz konaklama gününde resepsiyonda ödeme yapabilirsiniz.",
  },
  {
    title: "48 Saate Kadar %100 Ücretsiz İptal",
    description: "Planlarınız değişirse girişten 48 saat öncesine kadar tek tıkla kesintisiz iptal veya tarih değişikliği.",
  },
  {
    title: "Ücretsiz 14:00 Geç Çıkış & Karşılama",
    description: "Yalnızca resmi sitemizden rezervasyon yapan misafirlerimize özel esnek çıkış ve aromaterapi karşılama ritüeli.",
  },
];

export const REVIEWS = [
  {
    name: "Dr. Selin Karahan",
    location: "İstanbul",
    stay: "Terme Royal Termal Süit • 3 Gece",
    rating: 5,
    date: "Kasım 2026",
    savedAmount: "₺6.980 Direkt Tasarruf",
    comment:
      "Odanın içindeki traverten termal havuzda sabah sisini izlemek Türkiye'de yaşadığım en dingin deneyimdi. Booking'de gördüğümüz fiyatın tam %18 altına doğrudan siteden rezervasyon yaptık; üstelik ücretsiz 14:00 geç çıkış tanımlandı.",
  },
  {
    name: "Emre & Deniz Alkan",
    location: "Ankara",
    stay: "Aurea Sanctuary Termal Villa • 2 Gece",
    rating: 5,
    date: "Ekim 2026",
    savedAmount: "₺8.460 Direkt Tasarruf",
    comment:
      "Tamamen korunaklı taş avludaki açık termal havuz ve şömine muazzam. Personel tek bir an bile rahatsız etmeden her ihtiyacı önceden düşünüyor. Akşam yemeğindeki yerel Kırşehir ve Anadolu mutfağı modern yorumuyla Michelin seviyesindeydi.",
  },
  {
    name: "Mimar Kerem Yücel",
    location: "İzmir",
    stay: "Obsidyen Panoramik King Süit • 4 Gece",
    rating: 5,
    date: "Aralık 2026",
    savedAmount: "₺7.056 Direkt Tasarruf",
    comment:
      "Malzeme kalitesi, ışık tasarımı ve akustik sessizlik Aman standartlarında. Termal suyun kokusu ve sıcaklığı gerçekten doğal kaynak olduğunu ilk dakikada hissettiriyor. Komisyonsuz rezervasyon ekranı 2 dakikada bitti.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Neden Aurea resmi web sitesi üzerinden rezervasyon yapmalıyım?",
    answer:
      "Aracı rezervasyon portalları (OTA) konaklama bedeli üzerinden %15 ile %22 arasında komisyon alır. Resmi web sitemizde aracı bulunmadığı için bu komisyonu doğrudan misafirlerimize %18 anında indirim, ücretsiz 14:00 geç çıkış, esnek iptal ve otelde ödeme ayrıcalığı olarak yansıtıyoruz.",
  },
  {
    question: "Rezervasyon sırasında kredi kartımdan anında çekim yapılıyor mu?",
    answer:
      "Hayır. 'Otelde Öde' seçeneğini tercih ettiğinizde rezervasyonunuz anında PNR koduyla kesinleşir ve ödemenizi giriş günü resepsiyonda gerçekleştirebilirsiniz. Online ödeme seçen misafirlerimiz için 3D Secure ile vade farksız 3-6 taksit veya EFT'de ekstra %3 indirim sunulur.",
  },
  {
    question: "Termal suyunuz gerçekten doğal mı, klorlanıyor mu?",
    answer:
      "Tesisimizin 780 metre derinliğindeki kendi jeotermal kaynağından 42.4°C sıcaklıkta çıkan saf mineral su, T.C. Sağlık Bakanlığı Kaplıca İşletme Ruhsatı standartlarında, hiçbir kimyasal klorlama yapılmadan sürekli taze akış (devirdaimsiz) sistemiyle havuzlara ve oda içi termal küvetlere iletilir.",
  },
  {
    question: "Muhafazakar aileler ve kadın/erkek ayrı termal alanlar mevcut mu?",
    answer:
      "Evet. Tesisimizde karma açık/kapalı sonsuzluk termal havuzunun yanı sıra yalnızca kadın misafirlerimize özel kapalı termal havuz, hamam ve sauna katı; yalnızca erkek misafirlerimize özel termal alan ve ayrıca ailece kullanılabilen saatlik özel VIP aile hamamları bulunmaktadır. Termal villalarımız ise %100 dışa kapalıdır.",
  },
  {
    question: "İptal ve tarih değişikliği koşullarınız nedir?",
    answer:
      "Doğrudan rezervasyonlarda giriş tarihinizden 48 saat öncesine kadar hiçbir kesinti olmaksızın %100 ücretsiz iptal veya ücretsiz tarih değişikliği hakkınız bulunmaktadır.",
  },
  {
    question: "Çocuklu aileler için yaş politikası ve olanaklar nelerdir?",
    answer:
      "0–6 yaş arası ilk çocuk (Aile Süitlerinde 2 çocuk) tamamen ücretsizdir. 36°C ılık çocuk termal havuzumuz, organik çocuk menümüz ve profesyonel gözetimli doğa atölyemiz gün boyu hizmetinizdedir.",
  },
];

export const SPA_RITUALS = [
  {
    name: "Terme İmza Termal Ritüeli",
    duration: "90 Dakika",
    price: 3900,
    tag: "En Çok Tercih Edilen",
    description:
      "Mineral çamur maskesi, ılık kaynak suyu duşu ve sıcak volkanik bazalt taşlarıyla uygulanan bütünsel yenilenme terapisi.",
  },
  {
    name: "Geleneksel Mermer Sultan Hamamı",
    duration: "60 Dakika",
    price: 2450,
    tag: "Geleneksel",
    description:
      "Ham ipek kese, soğuk sıkım zeytinyağlı doğal sabun köpüğü masajı ve ılık gül suyu ritüeli.",
  },
  {
    name: "Derin Doku & Aromaterapi Masajı",
    duration: "60 Dakika",
    price: 2600,
    tag: "Stres Giderici",
    description:
      "Lavanta, sedir ağacı ve bergamot esanslı organik yağlarla kronik sırt ve boyun gerginliğini çözen terapi.",
  },
  {
    name: "Tuz Mağarası & Solunum Terapisi",
    duration: "45 Dakika",
    price: 1200,
    tag: "Sağlık & Detoks",
    description:
      "Çankırı kaya tuzuyla örülmüş haloterapi odasında solunum yollarını açan ve bağışıklığı destekleyen seans.",
  },
];

export const DINING_VENUES = [
  {
    name: "Terra Anatolica Fine Dining",
    hours: "19:00 – 22:30",
    type: "Mevsimsel Şef Mutfağı",
    description:
      "Kırşehir'in tescilli Kaman cevizi, siyez buğdayı, dağ kekiği ve taş fırın ağır ateş tekniklerinin çağdaş gastronomiyle buluştuğu akşam deneyimi.",
    highlights: ["5 Aşamalı Tadım Menüsü", "Glutensiz & Vegan Seçenekler", "Organik Yerel Üreticiler"],
  },
  {
    name: "Solstice Kahvaltı Terası",
    hours: "07:30 – 11:00",
    type: "Çiftlikten Sofraya",
    description:
      "Vadiye bakan taş terasta ılık ekşi mayalı ekmekler, petek balı, Kaman cevizi, köy yumurtası ve taze demlenmiş bitki çaylarıyla huzurlu sabahlar.",
    highlights: ["Sıcak Alakart Yumurta Çeşitleri", "Taze Soğuk Sıkım İksirler", "Yerel Peynir & Zeytin Seçkisi"],
  },
  {
    name: "Mineral Lounge & Çay Evi",
    hours: "10:00 – 23:00",
    type: "Wellness Bar & Şömine",
    description:
      "Termal banyo sonrası mineral dengenizi destekleyen elektrolit bazlı detoks içecekleri, artizan pastane ve akşamları şömine başı sohbetleri.",
    highlights: ["16:00 Ücretsiz Termal Çay Saati", "Fonksiyonel Bitki Çayları", "Alkolsüz Botanik Kokteyller"],
  },
];

export function formatTRY(amount: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDefaultDates() {
  const today = new Date();
  const checkIn = new Date(today);
  checkIn.setDate(today.getDate() + 3);
  const checkOut = new Date(checkIn);
  checkOut.setDate(checkIn.getDate() + 2);

  const toISO = (d: Date) => d.toISOString().split("T")[0];
  return {
    today: toISO(today),
    checkIn: toISO(checkIn),
    checkOut: toISO(checkOut),
  };
}

export function diffNights(checkIn: string, checkOut: string): number {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}
