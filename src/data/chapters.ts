import { QUESTION_BANK } from "./question-bank";
import { QUESTION_BANK_2 } from "./question-bank-2";
import { QUESTION_BANK_3 } from "./question-bank-3";
import type { Chapter, Question } from "./types";

export type { Chapter, KeyTerm, Question } from "./types";

export const FREE_TRIAL_SIZE = 15;

const q = (
  chapterSlug: string,
  id: string,
  textSv: string,
  optionsSv: [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  explanationTr: string,
  keywordSv?: string,
): Question => ({ id: `${chapterSlug}-${id}`, chapterSlug, textSv, optionsSv, correctIndex, explanationTr, keywordSv });

const CHAPTERS_BASE: Chapter[] = [
  // 1 — HISTORIA
  {
    id: 1,
    slug: "historia",
    titleSv: "Historia",
    titleTr: "İsveç Tarihi",
    icon: "Landmark",
    readMinutes: 9,
    summaryTr: `## Kısa İsveç Tarihi

İsveç tarihi binlerce yıl öncesine dayanır. Sınavda en sık karşılaşacağınız dönemler ve tarihler bu özette toplanmıştır.

### Viking Çağı (yaklaşık 800–1050)
**Vikingar** (Vikingler) İsveç, Norveç ve Danimarka'dan gelen denizci halklardı. Ticaret yapar, yeni topraklar keşfeder ve bazen baskınlar düzenlerdi. İsveç Vikingleri özellikle doğuya, Rusya ve Bizans'a kadar gitti. Bu dönem sonunda İsveç yavaş yavaş Hristiyanlaştı.

### Orta Çağ ve Krallığın Kuruluşu
Orta Çağ boyunca İsveç küçük krallıklardan tek bir krallığa dönüştü. **Kalmarunionen** (Kalmar Birliği, 1397) ile İsveç, Norveç ve Danimarka aynı kral altında birleşti. Ancak bu birlik çatışmalarla doluydu.

### Gustav Vasa ve Modern İsveç'in Doğuşu (1523)
**1523** çok önemli bir tarihtir. **Gustav Vasa** Danimarka egemenliğine karşı isyan ederek İsveç'i bağımsızlaştırdı ve kral oldu. Bu tarih modern İsveç devletinin başlangıcı sayılır. Aynı dönemde **reformation** (Reform) ile İsveç Katolik Kilisesi'nden ayrılıp Lutheran Protestan oldu.

### Büyük Güç Dönemi (Stormaktstiden, 1611–1718)
İsveç bu dönemde Avrupa'nın büyük güçlerinden biri oldu. Otuz Yıl Savaşı'na katıldı, Baltık Denizi çevresinde geniş topraklara hâkim oldu. Ancak savaşlar pahalıydı ve dönem büyük yenilgilerle son buldu.

### Finlandiya'nın Kaybı (1809)
**1809**: İsveç, Rusya ile yaptığı savaşta yenildi ve **Finland** (Finlandiya) Rusya'ya verildi. Aynı yıl yeni bir anayasa (1809 Regeringsform) yapıldı; kralın yetkisi azaldı.

### Norveç Birliği ve Ayrılığı (1814–1905)
**1814**: İsveç, Norveç ile birlik kurdu (kişisel birlik). **1905**: Norveç barışçıl bir şekilde bağımsızlığını ilan etti. Bu, İsveç'in son büyük toprak değişikliğiydi.

### 1900'ler — Refah Devleti ve Tarafsızlık
İsveç 1900'lerin başından itibaren **neutralitet** (tarafsızlık) politikası izledi. Hem 1. hem 2. Dünya Savaşı'nda tarafsız kaldı (resmi olarak). 20. yüzyılın ikinci yarısında **Socialdemokraterna** uzun süre iktidarda kaldı ve modern refah devleti (välfärdsstat) inşa edildi: ücretsiz sağlık, ücretsiz eğitim, sosyal güvenlik.

### Avrupa Birliği Üyeliği (1995)
**1995**: İsveç **EU** (Avrupa Birliği) üyesi oldu. Halkoylamasıyla karar verildi. İsveç **euro** kullanmaz, hâlâ **krona** kullanır (2003 halkoylamasında halk euro'ya hayır dedi).

### Yakın Dönem
2022'de Rusya'nın Ukrayna'yı işgali sonrası İsveç tarafsızlık politikasını değiştirdi ve **NATO** üyelik başvurusu yaptı; 2024'te NATO üyesi oldu.

### Sınav için kritik tarihler
- **1523** — Gustav Vasa, modern İsveç'in başlangıcı
- **1809** — Finlandiya kaybedildi, yeni anayasa
- **1814** — Norveç ile birlik
- **1905** — Norveç bağımsız oldu
- **1995** — AB üyeliği
- **2024** — NATO üyeliği`,
    keyTerms: [
      { sv: "Vikingatiden", tr: "Viking Çağı", example: "Vikingatiden varade ungefär från år 800 till 1050." },
      { sv: "Gustav Vasa", tr: "Modern İsveç'in kurucu kralı", example: "Gustav Vasa blev kung år 1523." },
      { sv: "Stormaktstiden", tr: "Büyük Güç Dönemi", example: "Under stormaktstiden var Sverige en stor militärmakt." },
      { sv: "Neutralitet", tr: "Tarafsızlık", example: "Sverige hade en politik av neutralitet under världskrigen." },
      { sv: "EU-medlemskap", tr: "AB üyeliği", example: "Sverige gick med i EU år 1995." },
    ],
    questions: [
      q("historia", "1", "Vilket år grundades det moderna Sverige under Gustav Vasa?", ["1397", "1523", "1611", "1809"], 1, "Gustav Vasa 1523'te kral oldu; bu tarih modern İsveç devletinin başlangıcı sayılır.", "1523"),
      q("historia", "2", "Vilket land förlorade Sverige år 1809?", ["Norge", "Danmark", "Finland", "Estland"], 2, "1809'da İsveç, Rusya ile yaptığı savaşta Finlandiya'yı kaybetti.", "Finland"),
      q("historia", "3", "När blev Norge självständigt från Sverige?", ["1809", "1814", "1905", "1945"], 2, "Norveç 1905'te İsveç ile olan birliği barışçıl bir şekilde sona erdirdi.", "1905"),
      q("historia", "4", "Vilket år gick Sverige med i EU?", ["1989", "1991", "1995", "2001"], 2, "İsveç 1995'te halkoylaması sonrasında AB üyesi oldu.", "EU"),
      q("historia", "5", "Vad kallas perioden då Sverige var en europeisk stormakt?", ["Vikingatiden", "Medeltiden", "Stormaktstiden", "Frihetstiden"], 2, "1611–1718 arası İsveç'in askeri olarak güçlü olduğu döneme stormaktstiden denir.", "Stormaktstiden"),
      q("historia", "6", "Vilken religion blev officiell i Sverige efter reformationen på 1500-talet?", ["Katolicism", "Lutheransk protestantism", "Ortodoxi", "Islam"], 1, "Gustav Vasa döneminde yapılan reformla İsveç Lutheran Protestan ülke oldu.", "Reformationen"),
      q("historia", "7", "Vilken politik förde Sverige under första och andra världskriget?", ["Krigföring på Tysklands sida", "Krigföring på Storbritanniens sida", "Neutralitet", "Total isolering"], 2, "İsveç her iki dünya savaşında da resmi olarak tarafsızlık (neutralitet) politikası izledi.", "Neutralitet"),
      q("historia", "8", "Vilken valuta använder Sverige?", ["Euro", "Svensk krona", "Dansk krona", "Dollar"], 1, "İsveç AB üyesi olmasına rağmen euro değil, svensk krona kullanır.", "Krona"),
      q("historia", "9", "Vilka var vikingarna?", ["Romerska soldater", "Skandinaviska sjöfarare och handelsmän", "Tyska köpmän", "Franska riddare"], 1, "Vikingler İskandinavyalı denizci, tüccar ve savaşçılardı; yaklaşık 800–1050 arası aktiftiler.", "Vikingar"),
      q("historia", "10", "När gick Sverige med i NATO?", ["1995", "2004", "2014", "2024"], 3, "İsveç uzun tarafsızlık geleneğinden sonra 2024'te NATO üyesi oldu.", "NATO"),
    ],
  },

  // 2 — KULTUR
  {
    id: 2,
    slug: "kultur",
    titleSv: "Kultur och traditioner",
    titleTr: "Kültür ve Gelenekler",
    icon: "PartyPopper",
    readMinutes: 5,
    summaryTr: `## İsveç Kültürü ve Gelenekleri

İsveç kültürü doğa sevgisi, eşitlik ve sade yaşam üzerine kuruludur. Sınavda en sık geçen bayramlar ve gelenekler aşağıdadır.

### Yıl içindeki önemli kutlamalar
- **Midsommar** (Yaz Ortası): Haziran sonunda kutlanır; en önemli yaz bayramıdır. İnsanlar çiçeklerle süslenmiş **midsommarstång** etrafında dans eder.
- **Lucia** (13 Aralık): Kızlar beyaz elbise ve mum taçlarıyla şarkı söyler. Karanlık kış aylarında ışık getiren bir kutlamadır.
- **Jul** (Noel, 24 Aralık): Aileler bir araya gelir, **julbord** (Noel sofrası) hazırlanır, hediye verilir.
- **Påsk** (Paskalya): İlkbaharda kutlanır; çocuklar **påskkärring** (paskalya cadısı) kostümü giyer.
- **Valborg** (30 Nisan): İlkbaharı karşılamak için büyük ateşler yakılır.
- **Nationaldagen** (6 Haziran): İsveç Milli Günü.

### Yemek kültürü
**Fika** sadece kahve içmek değil, sosyal bir gelenektir: kahve + tatlı (genellikle **kanelbulle** — tarçınlı çörek) ve sohbet. İş yerinde günde 1–2 kez fika molası verilir. Geleneksel yemekler: köttbullar (köfte), surströmming (fermente ringa), knäckebröd (çıtır ekmek).

### Doğa ve yaşam tarzı
**Allemansrätten** (herkesin hakkı): İsveç'te ormanlarda yürüyüş yapabilir, çadır kurabilir, meyve toplayabilirsiniz — özel mülke saygı koşuluyla. Doğa İsveç kimliğinin merkezindedir.

### Toplum değerleri
**Lagom** ("ne az ne çok, tam kararında") İsveç düşüncesinin temelidir. **Jämlikhet** (eşitlik) ve **trygghet** (güven) çok değer verilen kavramlardır.`,
    keyTerms: [
      { sv: "Midsommar", tr: "Yaz Ortası bayramı", example: "Vi firar midsommar i juni." },
      { sv: "Fika", tr: "Kahve molası (sosyal gelenek)", example: "Vi tar en fika klockan tre." },
      { sv: "Allemansrätten", tr: "Doğaya serbest erişim hakkı", example: "Allemansrätten ger oss rätt att vandra i skogen." },
      { sv: "Lucia", tr: "13 Aralık ışık bayramı", example: "Lucia firas den trettonde december." },
      { sv: "Nationaldagen", tr: "Milli Gün", example: "Sveriges nationaldag är den sjätte juni." },
    ],
    questions: [
      q("kultur", "1", "När firas midsommar i Sverige?", ["I mars", "I juni", "I september", "I december"], 1, "Midsommar haziran sonunda, en uzun günlerde kutlanır.", "Midsommar"),
      q("kultur", "2", "Vilken dag firas Sveriges nationaldag?", ["1 maj", "6 juni", "24 december", "30 april"], 1, "İsveç Milli Günü 6 Haziran'dır.", "Nationaldagen"),
      q("kultur", "3", "Vad är 'fika'?", ["En sportgren", "En kafferast med kaka och socialt umgänge", "En typ av bröd", "En religiös högtid"], 1, "Fika kahve + tatlı eşliğinde yapılan sosyal moladır.", "Fika"),
      q("kultur", "4", "Vad innebär allemansrätten?", ["Rätten att äga vapen", "Rätten att vistas fritt i naturen med ansvar", "Rätten att rösta", "Rätten till gratis sjukvård"], 1, "Allemansrätten doğada serbestçe dolaşma ve doğayı kullanma hakkıdır, ama sorumluluk gerektirir.", "Allemansrätten"),
      q("kultur", "5", "När firas Lucia?", ["6 januari", "13 december", "24 december", "1 november"], 1, "Lucia 13 Aralık'ta kutlanır; karanlık kış aylarında ışık getirir.", "Lucia"),
      q("kultur", "6", "Vad betyder 'lagom'?", ["För mycket", "Lagom — precis rätt, inte för mycket eller för lite", "För lite", "Mycket snabbt"], 1, "Lagom İsveççede 'tam kararında' demektir — çok az da çok fazla da değil.", "Lagom"),
      q("kultur", "7", "När firas Valborg i Sverige?", ["30 april", "6 juni", "24 december", "1 maj"], 0, "Valborg 30 Nisan'da kutlanır; baharın gelişini karşılamak için ateşler yakılır.", "Valborg"),
      q("kultur", "8", "Vad är en kanelbulle?", ["En typ av kött", "En kanelbulle — kanel och socker i ett bröd", "En dryck", "En sport"], 1, "Kanelbulle tarçınlı çörektir; fika geleneğinin vazgeçilmez parçasıdır.", "Kanelbulle"),
      q("kultur", "9", "Vad firar man den 24 december i Sverige?", ["Midsommar", "Jul (jul)", "Påsk", "Lucia"], 1, "24 Aralık'ta Jul (Noel) kutlanır; aileler bir araya gelir.", "Jul"),
      q("kultur", "10", "Vad innebär jämställdhet i svensk kultur?", ["Att alla har samma kläder", "Lika rättigheter och möjligheter för kvinnor och män", "Att alla talar samma språk", "Att alla bor i samma stad"], 1, "Jämställdhet (eşitlik) İsveç kültürünün temel değerlerinden biridir.", "Jämställdhet"),
    ],
  },

  // 3 — VÄLFÄRD
  {
    id: 3,
    slug: "valfard",
    titleSv: "Välfärdsstaten",
    titleTr: "Refah Devleti",
    icon: "HeartHandshake",
    readMinutes: 8,
    summaryTr: `## İsveç Refah Devleti (Välfärdsstat)

İsveç **välfärdsstat** (refah devleti) modeli ile tanınır. Temel fikir basittir: toplum, vatandaşlarına ihtiyaç anında destek olur. Hastalık, işsizlik, yaşlılık, çocuk bakımı gibi durumlarda devlet güvence sağlar. Bu sistem yüksek vergilerle finanse edilir.

### Vergi ve sistemin finansmanı
**Skatteverket** (Vergi Dairesi) vergileri toplar. İsveç'te vergiler dünyanın en yüksekleri arasındadır, ancak karşılığında geniş kamu hizmetleri sunulur. Vergi gelirleri okulları, hastaneleri, yolları ve sosyal yardımları finanse eder.

### Sosyal sigortalar — Försäkringskassan
**Försäkringskassan** (Sosyal Sigorta Kurumu) çoğu sosyal yardımı yönetir:
- **Sjukpenning**: Hastalık ödeneği. Hastalık nedeniyle çalışamayanlara verilir.
- **Föräldrapenning**: Ebeveyn ödeneği. İsveç dünyada en cömert ebeveyn izni sistemlerinden birine sahiptir — çocuk başına 480 gün, ebeveynler arasında paylaşılır.
- **Barnbidrag**: Çocuk yardımı. 16 yaşına kadar her çocuk için ailelere ödenir (yaklaşık 1.250 kr/ay).
- **Bostadsbidrag**: Düşük gelirli ailelere konut yardımı.

### İşsizlik ve iş bulma
**Arbetsförmedlingen** (İş Bulma Kurumu) iş arayanlara destek olur ve iş kursları sunar. İşsizlik sigortası **a-kassa** üyeliği ile alınır; üyelik gönüllüdür ama önemlidir.

### Sağlık sistemi
Sağlık hizmetleri büyük ölçüde **regionerna** (bölgeler) tarafından yürütülür. Hasta katkı payı düşüktür ve yıllık üst sınır (**högkostnadsskydd**) vardır — bu sınırı aştıktan sonra hizmetler ücretsizdir. 18 yaş altı sağlık ve diş hizmetleri çoğunlukla ücretsizdir. Acil durumda **112** aranır.

### Eğitim
- **Förskola** (anaokulu) çok düşük ücretle veya ücretsiz.
- **Grundskola** (1–9 sınıf) zorunlu ve ücretsiz.
- **Gymnasium** (lise) gönüllü, ücretsiz.
- **Universitet** İsveç vatandaşları ve AB vatandaşları için ücretsizdir.
- **SFI** (Svenska för invandrare): Yetişkin göçmenler için ücretsiz İsveççe kursu. Yeni vatandaşlık sınavından muafiyet için **SFI D** seviyesini geçmiş olmak önemlidir.

### Yaşlı bakımı
Belediyeler (**kommun**) yaşlı bakımından sorumludur: evde bakım (hemtjänst) veya yaşlı evi (äldreboende).

### Temel değer: Jämlikhet
Tüm bu sistem **jämlikhet** (eşitlik) ilkesine dayanır. Gelir farkı, cinsiyet farkı, kökene bakılmaksızın herkesin temel hizmetlere erişimi sağlanır. Bu, İsveç toplumunun en önemli değerlerinden biridir.`,
    keyTerms: [
      { sv: "Välfärdsstat", tr: "Refah devleti", example: "Sverige är känt som en välfärdsstat." },
      { sv: "Försäkringskassan", tr: "Sosyal Sigorta Kurumu", example: "Föräldrapenning betalas av Försäkringskassan." },
      { sv: "Skatteverket", tr: "Vergi Dairesi", example: "Skatteverket samlar in skatter." },
      { sv: "Barnbidrag", tr: "Çocuk yardımı", example: "Barnbidrag betalas tills barnet är 16 år." },
      { sv: "Arbetsförmedlingen", tr: "İş Bulma Kurumu", example: "Arbetsförmedlingen hjälper arbetslösa att hitta jobb." },
      { sv: "SFI", tr: "Göçmenler için İsveççe kursu", example: "SFI är gratis svenskutbildning för vuxna invandrare." },
      { sv: "Jämlikhet", tr: "Eşitlik", example: "Jämlikhet är en viktig värdering i Sverige." },
    ],
    questions: [
      q("valfard", "1", "Vilken myndighet betalar ut föräldrapenning?", ["Skatteverket", "Försäkringskassan", "Arbetsförmedlingen", "Migrationsverket"], 1, "Ebeveyn ödeneği (föräldrapenning) Försäkringskassan tarafından ödenir.", "Försäkringskassan"),
      q("valfard", "2", "Vad är barnbidrag?", ["En skatt på barn", "Pengar som betalas ut till familjer med barn", "En avgift för skolan", "Ett lån till studenter"], 1, "Barnbidrag, 16 yaşına kadar olan çocuklar için ailelere ödenen aylık çocuk yardımıdır.", "Barnbidrag"),
      q("valfard", "3", "Vilken myndighet ansvarar för att samla in skatter i Sverige?", ["Försäkringskassan", "Skatteverket", "Riksbanken", "Arbetsförmedlingen"], 1, "Vergileri toplayan kurum Skatteverket'tir.", "Skatteverket"),
      q("valfard", "4", "Vad är SFI?", ["En sportklubb", "Svenska för invandrare — gratis språkutbildning", "En typ av skatt", "En försäkring"], 1, "SFI, yetişkin göçmenler için ücretsiz İsveççe kursudur.", "SFI"),
      q("valfard", "5", "Vilket nödnummer ringer man vid akut situation i Sverige?", ["110", "112", "911", "999"], 1, "İsveç'te acil durumda 112 aranır.", "112"),
      q("valfard", "6", "Hur många dagars föräldrapenning får man per barn (cirka)?", ["120 dagar", "240 dagar", "480 dagar", "720 dagar"], 2, "Ebeveyn izni çocuk başına yaklaşık 480 gündür ve ebeveynler arasında paylaşılır.", "Föräldrapenning"),
      q("valfard", "7", "Vem ansvarar för äldreomsorg i Sverige?", ["Staten", "Kommunen", "Regionen", "EU"], 1, "Yaşlı bakımından kommun (belediye) sorumludur.", "Kommun"),
      q("valfard", "8", "Vad innebär 'välfärdsstat'?", ["Att alla är rika", "Ett samhälle där staten erbjuder trygghet och service till alla medborgare", "Ett land utan skatter", "Ett land med kung"], 1, "Välfärdsstat, devletin vatandaşlara temel güvence ve hizmetleri sağladığı sistemdir.", "Välfärdsstat"),
      q("valfard", "9", "Är universitetsutbildning gratis för svenska medborgare?", ["Ja", "Nej, det kostar mycket", "Bara för rika", "Bara för män"], 0, "Üniversite eğitimi İsveç ve AB vatandaşları için ücretsizdir.", "Universitet"),
      q("valfard", "10", "Vilken myndighet hjälper arbetslösa att hitta jobb?", ["Skatteverket", "Försäkringskassan", "Arbetsförmedlingen", "Riksbanken"], 2, "Arbetsförmedlingen iş arayanlara destek olur.", "Arbetsförmedlingen"),
    ],
  },

  // 4 — ARBETE
  {
    id: 4,
    slug: "arbete",
    titleSv: "Arbetsmarknad och ekonomi",
    titleTr: "İş Hayatı ve Ekonomi",
    icon: "Briefcase",
    readMinutes: 5,
    summaryTr: `## İş Hayatı ve Ekonomi

İsveç iş piyasası **kollektivavtal** (toplu iş sözleşmeleri) üzerine kuruludur. İşveren ve sendikalar maaş, çalışma koşulları ve izinleri görüşür. İsveç'te yasal asgari ücret yoktur — onun yerine her sektörde kollektivavtal asgari ücretleri belirler.

### Sendikalar (Fackförbund)
Çalışanların çoğu bir **fackförbund** (sendika) üyesidir. Sendikalar çalışanları temsil eder, sorun çıkarsa hukuki destek verir. Üyelik gönüllüdür.

### İşveren–çalışan ilişkisi
Yıllık izin yasal olarak en az **25 gün** ücretli izindir (semester). Hastalık ödeneği (sjuklön) ilk 14 gün işveren tarafından, sonrası Försäkringskassan tarafından ödenir.

### Vergi sistemi
Çalışanlar maaşlarından gelir vergisi öder. **A-skatt** çalışanlar için, **F-skatt** girişimciler ve kendi işini yapanlar için geçerlidir. **Personnummer** (kişisel numara) ve sonra **samordningsnummer** vergi sistemine kayıt için şarttır.

### Ekonomi
İsveç açık bir piyasa ekonomisidir; ihracat ekonominin büyük kısmını oluşturur. Ünlü İsveç şirketleri: IKEA, Volvo, H&M, Spotify, Ericsson. **Riksbanken** (Merkez Bankası) para politikasından sorumludur ve **krona**'yı yönetir.

### Eşitlik ve ayrımcılık karşıtlığı
İş yerinde ayrımcılık (cinsiyet, etnik köken, din, yaş, cinsel yönelim) yasaktır. **Diskrimineringsombudsmannen (DO)** ayrımcılıkla ilgili şikayetleri inceler.`,
    keyTerms: [
      { sv: "Kollektivavtal", tr: "Toplu iş sözleşmesi", example: "Lönerna bestäms genom kollektivavtal." },
      { sv: "Fackförbund", tr: "Sendika", example: "Många arbetare är medlemmar i ett fackförbund." },
      { sv: "Semester", tr: "Yıllık izin", example: "Alla anställda har rätt till minst 25 dagars semester." },
      { sv: "Personnummer", tr: "Kişisel kimlik numarası", example: "Du behöver ett personnummer för att jobba." },
      { sv: "Riksbanken", tr: "Merkez Bankası", example: "Riksbanken bestämmer styrräntan." },
    ],
    questions: [
      q("arbete", "1", "Hur fastställs minimilön i Sverige?", ["Genom lag", "Genom kollektivavtal mellan fack och arbetsgivare", "Genom EU", "Genom kommunen"], 1, "İsveç'te yasal asgari ücret yoktur; ücretler kollektivavtal ile belirlenir.", "Kollektivavtal"),
      q("arbete", "2", "Hur många dagars semester har en anställd minst rätt till per år?", ["10 dagar", "20 dagar", "25 dagar", "30 dagar"], 2, "Yasal olarak en az 25 gün ücretli yıllık izin vardır.", "Semester"),
      q("arbete", "3", "Vad är ett fackförbund?", ["En arbetsgivare", "En organisation som representerar arbetare", "En bank", "En myndighet"], 1, "Fackförbund, çalışanları temsil eden sendikadır.", "Fackförbund"),
      q("arbete", "4", "Vilken myndighet ansvarar för penningpolitiken i Sverige?", ["Skatteverket", "Riksbanken", "Arbetsförmedlingen", "Försäkringskassan"], 1, "Para politikasından Riksbanken (Merkez Bankası) sorumludur.", "Riksbanken"),
      q("arbete", "5", "Vad behöver du för att kunna arbeta lagligt i Sverige?", ["Ett körkort", "Ett personnummer eller samordningsnummer", "Ett pass", "Ett bankkort"], 1, "Yasal olarak çalışmak için personnummer veya samordningsnummer gerekir.", "Personnummer"),
      q("arbete", "6", "Vad är a-kassa?", ["En skatt", "Arbetslöshetsförsäkring — försäkring mot arbetslöshet", "En bank", "En skola"], 1, "A-kassa işsizlik sigortasıdır; üyelik gönüllüdür ama önemlidir.", "A-kassa"),
      q("arbete", "7", "Vem utreder diskriminering på arbetsplatsen?", ["Polisen", "Diskrimineringsombudsmannen (DO)", "Skatteverket", "Riksbanken"], 1, "İş yerinde ayrımcılık şikayetlerini DO inceler.", "DO"),
      q("arbete", "8", "Vad betyder A-skatt?", ["Skatt för företag", "Skatt för anställda som dras från lönen", "Skatt för pensionärer", "Skatt för studenter"], 1, "A-skatt çalışanların maaşından kesilen gelir vergisidir.", "A-skatt"),
      q("arbete", "9", "Vilket företag är svenskt och säljer möbler världen över?", ["Apple", "IKEA", "Samsung", "Toyota"], 1, "IKEA dünyaca ünlü İsveç mobilya şirketidir.", "IKEA"),
      q("arbete", "10", "Vad är sjuklön?", ["Pengar du betalar när du är sjuk", "Lön du får när du är sjuk och inte kan arbeta", "En skatt", "En försäkring för bilen"], 1, "Sjuklön hastalık nedeniyle çalışamadığında alınan ücrettir; ilk 14 gün işverenden.", "Sjuklön"),
    ],
  },

  // 5 — KLIMAT
  {
    id: 5,
    slug: "klimat",
    titleSv: "Klimat och miljö",
    titleTr: "İklim ve Çevre",
    icon: "Leaf",
    readMinutes: 4,
    summaryTr: `## İklim ve Çevre

İsveç iklim politikasında dünyanın en hırslı ülkelerinden biridir. Hedef: 2045 yılına kadar **klimatneutralt** (iklim açısından nötr) olmak — yani sera gazı salımını sıfıra indirmek.

### Yenilenebilir enerji
İsveç elektriğinin büyük çoğunluğu **vattenkraft** (hidroelektrik) ve **kärnkraft** (nükleer) kaynaklıdır. Rüzgâr ve güneş enerjisi de hızla artıyor. Fosil yakıt elektrik üretiminde çok az kullanılır.

### Geri dönüşüm (Återvinning)
İsveç dünyada en yüksek geri dönüşüm oranlarından birine sahiptir. Çöp ayrıştırması zorunludur: kağıt, cam, metal, plastik, yiyecek artıkları ayrı toplanır. **Pant**: cam ve plastik şişeleri marketlere geri verince para iade alırsınız.

### Doğa koruması
Doğayı koruma kültürü güçlüdür. **Naturreservat** (doğa rezervi) ve **nationalpark** (milli park) alanları doğayı korur. **Allemansrätten** doğa kullanım hakkı verir ama "lämna inga spår" (iz bırakma) ilkesi geçerlidir.

### Çevre yasaları
**Miljöbalken** İsveç'in ana çevre yasasıdır. Şirketlerin ve bireylerin doğaya zarar vermemesi için kurallar belirler. **Naturvårdsverket** (Doğa Koruma Kurumu) çevre politikasını yönetir.`,
    keyTerms: [
      { sv: "Klimatneutralt", tr: "İklim nötr", example: "Sverige ska bli klimatneutralt år 2045." },
      { sv: "Återvinning", tr: "Geri dönüşüm", example: "Återvinning av plast är viktigt." },
      { sv: "Vattenkraft", tr: "Hidroelektrik", example: "Mycket av Sveriges el kommer från vattenkraft." },
      { sv: "Pant", tr: "Şişe iadesi", example: "Du får tillbaka pant när du lämnar in en flaska." },
      { sv: "Naturreservat", tr: "Doğa rezervi", example: "Här finns ett naturreservat med många djurarter." },
    ],
    questions: [
      q("klimat", "1", "Vilket år ska Sverige vara klimatneutralt?", ["2030", "2040", "2045", "2050"], 2, "İsveç'in iklim nötrlük hedefi 2045 yılıdır.", "Klimatneutralt"),
      q("klimat", "2", "Vilken energikälla används mest för el i Sverige?", ["Kol", "Olja", "Vattenkraft och kärnkraft", "Gas"], 2, "İsveç elektriğinin büyük kısmı vattenkraft ve kärnkraft'tan gelir.", "Vattenkraft"),
      q("klimat", "3", "Vad är 'pant'?", ["En sorts skatt", "Pengar du får tillbaka när du lämnar flaskor till återvinning", "En miljöavgift", "En förvaringsbox"], 1, "Pant, şişe iade ettiğinizde geri aldığınız depozitodur.", "Pant"),
      q("klimat", "4", "Vad heter Sveriges huvudlag för miljöskydd?", ["Skollagen", "Miljöbalken", "Arbetslagen", "Grundlagen"], 1, "Çevre koruma ile ilgili temel yasa Miljöbalken'dir.", "Miljöbalken"),
      q("klimat", "5", "Vad är ett naturreservat?", ["En djurpark", "Ett skyddat naturområde", "En jordbruksmark", "En byggplats"], 1, "Naturreservat, doğanın korunduğu özel alandır.", "Naturreservat"),
      q("klimat", "6", "Vad ska man göra med plastförpackningar i Sverige?", ["Kasta i naturen", "Sortera och återvinna", "Bränna hemma", "Gräva ner"], 1, "Plast ambalajlar ayrıştırılıp geri dönüştürülmelidir (återvinning).", "Återvinning"),
      q("klimat", "7", "Vilken princip gäller i naturen: lämna inga spår?", ["Ta med allt hem", "Lämna inga spår — ta med sitt skräp", "Plantera träd överallt", "Jaga fritt"], 1, "Doğada 'iz bırakma' ilkesi geçerlidir — çöpünüzü geri götürün.", "Allemansrätten"),
      q("klimat", "8", "Vad är kärnkraft?", ["Energi från vatten", "Energi från kärnreaktioner", "Energi från vind", "Energi från kol"], 1, "Kärnkraft nükleer reaksiyonlardan elde edilen enerjidir; İsveç'te yaygındır.", "Kärnkraft"),
      q("klimat", "9", "Vilken myndighet arbetar med miljöfrågor i Sverige?", ["Skatteverket", "Naturvårdsverket", "Arbetsförmedlingen", "Riksbanken"], 1, "Naturvårdsverket çevre politikasını yöneten kurumdur.", "Naturvårdsverket"),
      q("klimat", "10", "Varför sorterar svenskarna sitt avfall?", ["För att spara pengar", "För att skydda miljön och återvinna material", "För att få böter", "För att det är olagligt att inte sortera"], 1, "Atık ayrıştırma çevreyi korumak ve malzemeleri geri dönüştürmek içindir.", "Återvinning"),
    ],
  },

  // 6 — DEMOKRATI (FULL)
  {
    id: 6,
    slug: "demokrati",
    titleSv: "Demokrati och statsskick",
    titleTr: "Demokrasi ve Yönetim",
    icon: "Vote",
    readMinutes: 8,
    summaryTr: `## Demokrasi ve Yönetim Sistemi

İsveç bir **demokratisk monarki**dir (demokratik monarşi). Bu, ülkenin bir kraliçesi (monark) olduğu ama asıl kararların halk tarafından seçilen temsilciler tarafından alındığı anlamına gelir. Kraliçe sembolik bir figürdür; siyasi kararlar almaz.

### Temel yasalar — Grundlagar
İsveç'in temel yasalarına **grundlagar** denir. Dört adet grundlag vardır ve bunlar devletin nasıl yönetileceğini belirler:
- **Regeringsformen** — yönetim biçimi
- **Successionsordningen** — taht veraseti
- **Tryckfrihetsförordningen** — basın özgürlüğü
- **Yttrandefrihetsgrundlagen** — ifade özgürlüğü

### Parlamento — Riksdag
**Riksdag** İsveç parlamentosudur. **349 ledamöter** (milletvekili) vardır ve bunlar **4 yılda bir** **val** (seçim) ile seçilir. Riksdag yasaları yapar, bütçeyi onaylar ve hükümeti denetler.

### Hükümet — Regeringen
**Regeringen** (hükümet) yürütme organıdır. Başbakan (**statsminister**) Riksdag tarafından seçilir. Bakanlar (**ministrar**) farklı alanlardan sorumludur: sağlık, eğitim, savunma vb.

### Yerel yönetim — iki seviye
- **Kommun** (belediye): okullar, yaşlı bakımı, planlama
- **Region** (bölge): sağlık hizmetleri, toplu taşıma

### Seçimler ve oy hakkı
Her İsveç vatandaşı **18 yaşından** itibaren seçimlerde oy kullanabilir. İsveç'te oy kullanmak bir hak olmakla birlikte aynı zamanda **medborgerlig plikt** (vatandaşlık görevi) olarak görülür — insanlar katılmaya teşvik edilir. Üç ayrı seçim aynı gün yapılır: Riksdag, region ve kommun seçimleri.

### Siyasi partiler
İsveç'te çok partili sistem vardır. Hiçbir parti genellikle tek başına çoğunluk sağlayamaz, bu yüzden **koalitionsregeringar** (koalisyon hükümetleri) kurulur. **Oppositionspartier** iktidardaki partilere karşı muhalefeti oluşturur.

### Önemli kavramlar
- **Demokrati** = halkın yönetime katılması
- **Folkstyre** = halk egemenliği
- **Utskott** = Riksdag komiteleri (farklı konuları inceler)
- **Talman** = Riksdag başkanı`,
    keyTerms: [
      { sv: "Riksdag", tr: "İsveç Parlamentosu", example: "Riksdag har 349 ledamöter." },
      { sv: "Grundlag", tr: "Temel yasa", example: "Grundlagarna skyddar yttrandefriheten." },
      { sv: "Val", tr: "Seçim", example: "Val hålls vart fjärde år." },
      { sv: "Statsminister", tr: "Başbakan", example: "Statsministern leder regeringen." },
      { sv: "Kommun", tr: "Belediye", example: "Kommunen ansvarar för skolan." },
      { sv: "Region", tr: "Bölge", example: "Regionen ansvarar för sjukvård." },
      { sv: "Demokrati", tr: "Demokrasi", example: "Sverige är en demokrati." },
      { sv: "Folkstyre", tr: "Halk egemenliği", example: "Folkstyre innebär att folket bestämmer." },
    ],
    questions: [
      q("demokrati", "1", "Hur många ledamöter har Riksdag?", ["149", "249", "349", "449"], 2, "Riksdag'da 349 milletvekili (ledamot) vardır. Bu sayı İsveç anayasasında belirlenmiştir.", "Riksdag"),
      q("demokrati", "2", "Vad kallas Sveriges grundläggande lagar?", ["Kommunlagar", "Grundlagar", "Regionlagar", "EU-lagar"], 1, "İsveç'in temel yasalarına grundlagar denir. Dört adet grundlag vardır.", "Grundlagar"),
      q("demokrati", "3", "Hur ofta hålls allmänna val i Sverige?", ["Varje år", "Varannat år", "Var tredje år", "Var fjärde år"], 3, "İsveç'te genel seçimler (allmänna val) 4 yılda bir yapılır.", "Val"),
      q("demokrati", "4", "Vem leder regeringen i Sverige?", ["Kungen", "Riksdagens talman", "Statsministern", "Kommunstyrelsens ordförande"], 2, "Hükümeti (regeringen) statsminister (başbakan) yönetir.", "Statsminister"),
      q("demokrati", "5", "Vilken myndighet ansvarar för sjukvård på regional nivå?", ["Kommunen", "Regionen", "Riksdag", "Regeringen"], 1, "Sağlık hizmetlerinden region (bölge) sorumludur. Kommun okul ve yaşlı bakımından sorumludur.", "Region"),
      q("demokrati", "6", "Från vilken ålder får man rösta i allmänna val i Sverige?", ["16 år", "18 år", "20 år", "21 år"], 1, "İsveç'te genel seçimlerde oy kullanma yaşı 18'dir.", "Rösta"),
      q("demokrati", "7", "Vad är en grundlag?", ["En lag om trafikregler", "En av Sveriges viktigaste lagar som reglerar hur landet styrs", "En lag om skatter", "En EU-förordning"], 1, "Grundlag, devletin nasıl yönetileceğini belirleyen en önemli yasalardır.", "Grundlag"),
      q("demokrati", "8", "Vad betyder demokrati?", ["Att en kung bestämmer allt", "Att folket har inflytande och deltar i styrningen", "Att militären styr landet", "Att EU bestämmer alla lagar"], 1, "Demokrasi, halkın yönetime katılması ve etkili olması demektir (folkstyre).", "Demokrati"),
      q("demokrati", "9", "Vilket organ beslutar om nya lagar i Sverige?", ["Kungen ensam", "Regeringen ensam", "Riksdag", "Kommunfullmäktige ensam"], 2, "Yeni yasaları Riksdag (parlamento) kararlaştırır.", "Riksdag"),
      q("demokrati", "10", "Vad ansvarar kommunen för?", ["Försvar och militär", "Skola och äldreomsorg", "Utrikespolitik", "Riksbanken"], 1, "Kommun (belediye) okul, yaşlı bakımı ve şehir planlamasından sorumludur.", "Kommun"),
    ],
  },

  // 7 — RÄTTIGHETER
  {
    id: 7,
    slug: "rattigheter",
    titleSv: "Rättigheter och jämlikhet",
    titleTr: "Haklar ve Eşitlik",
    icon: "Scale",
    readMinutes: 4,
    summaryTr: `## Haklar ve Eşitlik

İsveç'te insan hakları **grundlagar** (temel yasalar) ile korunur. Ayrıca **Europakonventionen** (Avrupa İnsan Hakları Sözleşmesi) İsveç hukukunun bir parçasıdır.

### Temel özgürlükler
- **Yttrandefrihet** — ifade özgürlüğü
- **Tryckfrihet** — basın özgürlüğü
- **Religionsfrihet** — din özgürlüğü
- **Mötesfrihet** — toplantı özgürlüğü
- **Föreningsfrihet** — örgütlenme özgürlüğü

### Eşitlik ve ayrımcılık karşıtlığı
**Diskrimineringslagen** ayrımcılığı yasaklar. Yedi koruma alanı vardır: cinsiyet, cinsiyet kimliği, etnik köken, din, engellilik, cinsel yönelim, yaş. **Diskrimineringsombudsmannen (DO)** ayrımcılık şikayetlerini inceler.

### Çocuk hakları
**Barnkonventionen** (BM Çocuk Hakları Sözleşmesi) 2020'den beri İsveç'te yasadır. Çocukların döv­ülmesi (**barnaga**) İsveç'te 1979'dan beri yasaktır — dünyada bunu ilk yasaklayan ülkedir.

### Cinsiyet eşitliği — Jämställdhet
İsveç **jämställdhet** (cinsiyet eşitliği) konusunda öncüdür. Eşit işe eşit ücret yasaldır. Ebeveyn izni baba ve anne arasında paylaşılır. Hane içi şiddet (**våld i nära relationer**) ciddi suçtur.

### LGBTQ+ hakları
Eşcinsel evlilik 2009'dan beri yasaldır. Cinsiyet kimliği, ifade özgürlüğü ve cinsel yönelim açıkça yasayla korunur.`,
    keyTerms: [
      { sv: "Yttrandefrihet", tr: "İfade özgürlüğü", example: "Yttrandefrihet är en grundlagsskyddad rättighet." },
      { sv: "Jämställdhet", tr: "Cinsiyet eşitliği", example: "Sverige arbetar aktivt för jämställdhet." },
      { sv: "Diskrimineringslagen", tr: "Ayrımcılık yasası", example: "Diskrimineringslagen förbjuder diskriminering på arbetsplatsen." },
      { sv: "Barnaga", tr: "Çocuğa fiziksel ceza (yasak)", example: "Barnaga är förbjudet i Sverige sedan 1979." },
      { sv: "Religionsfrihet", tr: "Din özgürlüğü", example: "Alla har religionsfrihet i Sverige." },
    ],
    questions: [
      q("rattigheter", "1", "När förbjöds barnaga (att slå barn) i Sverige?", ["1959", "1969", "1979", "1989"], 2, "İsveç dünyada çocuğa fiziksel cezayı ilk yasaklayan ülkedir — 1979'da.", "Barnaga"),
      q("rattigheter", "2", "Vad skyddar diskrimineringslagen?", ["Bara kvinnor", "Endast etnisk bakgrund", "Sju olika diskrimineringsgrunder", "Endast religion"], 2, "Ayrımcılık yasası yedi koruma alanı tanır: cinsiyet, cinsiyet kimliği, etnik köken, din, engellilik, cinsel yönelim, yaş.", "Diskrimineringslagen"),
      q("rattigheter", "3", "Vilket år blev samkönade äktenskap lagligt i Sverige?", ["1995", "2003", "2009", "2015"], 2, "Eşcinsel evlilik 2009'da yasallaştı.", "Samkönade äktenskap"),
      q("rattigheter", "4", "Vad innebär jämställdhet?", ["Att alla tjänar lika mycket", "Lika rättigheter och möjligheter mellan kvinnor och män", "Att alla har samma utbildning", "Att alla har samma religion"], 1, "Jämställdhet, kadın ve erkek arasında eşit haklar ve fırsatlar demektir.", "Jämställdhet"),
      q("rattigheter", "5", "Vilken myndighet utreder fall av diskriminering?", ["Polisen", "Skatteverket", "Diskrimineringsombudsmannen (DO)", "Försäkringskassan"], 2, "Ayrımcılık şikayetlerini DO (Diskrimineringsombudsmannen) inceler.", "DO"),
      q("rattigheter", "6", "Vad skyddar yttrandefriheten?", ["Rätten att säga vad man vill utan konsekvenser", "Rätten att uttrycka åsikter inom lagens ramar", "Rätten att hota andra", "Rätten att ljuga i domstol"], 1, "Yttrandefrihet yasalar çerçevesinde görüş bildirme hakkıdır.", "Yttrandefrihet"),
      q("rattigheter", "7", "Vad är Barnkonventionen?", ["En svensk lag om skolor", "FN:s konvention om barns rättigheter", "En EU-förordning", "En skattelag"], 1, "Barnkonventionen BM Çocuk Hakları Sözleşmesi'dir; 2020'den beri İsveç yasasıdır.", "Barnkonventionen"),
      q("rattigheter", "8", "Är det lagligt att diskriminera någon på grund av religion?", ["Ja", "Nej, det är förbjudet", "Bara på jobbet", "Bara i skolan"], 1, "Din nedeniyle ayrımcılık Diskrimineringslagen ile yasaktır.", "Diskrimineringslagen"),
      q("rattigheter", "9", "Vad innebär mötesfrihet?", ["Rätten att träffas och demonstrera fredligt", "Rätten att slåss", "Rätten att störa andra", "Rätten att inte gå ut"], 0, "Mötesfrihet barışçıl toplanma ve gösteri hakkıdır.", "Mötesfrihet"),
      q("rattigheter", "10", "Vad skyddar Europakonventionen?", ["Endast ekonomiska rättigheter", "Mänskliga rättigheter och friheter", "Endast barns rättigheter", "Endast djurs rättigheter"], 1, "Europakonventionen insan haklarını korur ve İsveç hukukunun parçasıdır.", "Europakonventionen"),
    ],
  },

  // 8 — RELIGION
  {
    id: 8,
    slug: "religion",
    titleSv: "Religion och trosfrihet",
    titleTr: "Din ve İnanç Özgürlüğü",
    icon: "BookOpen",
    readMinutes: 4,
    summaryTr: `## Din ve İnanç Özgürlüğü

İsveç **sekulär** (laik) bir ülkedir. Devlet ve din ayrıdır. **Religionsfrihet** (din özgürlüğü) grundlag ile korunur — herkes istediği dine inanma veya hiç inanmama hakkına sahiptir.

### Kilise ve devlet ayrımı
**Svenska kyrkan** (İsveç Kilisesi) 2000 yılına kadar devlet kilisesiydi. 2000'de kilise ve devlet resmi olarak ayrıldı. Bugün Svenska kyrkan en büyük dini cemaattir ama devlete bağlı değildir.

### Din çeşitliliği
İsveç'te yaşayan başlıca dini gruplar:
- **Svenska kyrkan** (Lutheran Protestan) — en büyük grup
- **Katolska kyrkan** (Katolik) 
- **Islam** — göç sonrası büyük topluluk
- **Judendom** (Yahudilik)
- **Buddhism, Hinduism** ve diğerleri

Birçok kişi de **icke-religiös** (dinsiz) veya **ateist**tir. İsveç dünyanın en seküler ülkelerinden biri olarak bilinir.

### İnanç ve günlük yaşam
- Okullarda din eğitimi vardır ama tek bir dini öğretmez; tüm dinler tarafsız biçimde anlatılır (**religionskunskap**).
- İş yerinde din nedeniyle ayrımcılık yasaktır.
- Dini kıyafet (başörtüsü, kipa, haç vb.) yasaldır.
- Dini bayramlar (Noel, Paskalya) resmi tatildir ama dini kökenleri günümüzde çoğu insan için ikinci planda kalmıştır.

### Sınırlar
Din özgürlüğü mutlak değildir — kanunlar herkese eşit uygulanır. Örneğin **tvångsäktenskap** (zorla evlilik), **hedersrelaterat våld** (namus şiddeti) ve çocuğa fiziksel ceza dini gerekçeyle bile yasaktır.`,
    keyTerms: [
      { sv: "Religionsfrihet", tr: "Din özgürlüğü", example: "Religionsfrihet är skyddad i grundlagen." },
      { sv: "Svenska kyrkan", tr: "İsveç Kilisesi", example: "Svenska kyrkan var statskyrka fram till år 2000." },
      { sv: "Sekulär", tr: "Laik", example: "Sverige är ett sekulärt samhälle." },
      { sv: "Religionskunskap", tr: "Din kültürü dersi", example: "Religionskunskap är ett ämne i grundskolan." },
      { sv: "Tvångsäktenskap", tr: "Zorla evlilik (yasak)", example: "Tvångsäktenskap är förbjudet i Sverige." },
    ],
    questions: [
      q("religion", "1", "Vilket år skildes Svenska kyrkan och staten åt?", ["1990", "1995", "2000", "2010"], 2, "Svenska kyrkan ve devlet 2000 yılında resmi olarak ayrıldı.", "Svenska kyrkan"),
      q("religion", "2", "Vad innebär religionsfrihet i Sverige?", ["Endast kristna får utöva sin religion", "Alla har rätt att utöva eller inte utöva en religion", "Endast Svenska kyrkan är tillåten", "Religion är förbjudet"], 1, "Religionsfrihet, herkesin istediği dine inanma veya hiç inanmama hakkıdır.", "Religionsfrihet"),
      q("religion", "3", "Är tvångsäktenskap lagligt i Sverige?", ["Ja, om föräldrarna vill", "Nej, det är förbjudet", "Endast med tillstånd", "Endast i vissa religioner"], 1, "Zorla evlilik İsveç'te yasaktır.", "Tvångsäktenskap"),
      q("religion", "4", "Hur undervisas religion i svenska skolor?", ["Endast kristendom lärs ut", "Religionskunskap — alla religioner lärs ut neutralt", "Religion lärs inte ut alls", "Endast islam lärs ut"], 1, "Okullarda 'religionskunskap' dersinde tüm dinler tarafsız biçimde anlatılır.", "Religionskunskap"),
      q("religion", "5", "Är det tillåtet att bära religiösa kläder på jobbet i Sverige?", ["Nej, det är förbjudet", "Ja, det är tillåtet och skyddat", "Endast för kristna", "Endast för män"], 1, "Dini kıyafet giymek yasal ve korunan bir haktır; ayrımcılık yasaktır.", "Religionsfrihet"),
      q("religion", "6", "Vad betyder sekulär stat?", ["Staten styr en religion", "Staten och religionen är åtskilda", "Alla måste vara kristna", "Religion är förbjudet"], 1, "Seküler devlet, din ve devletin ayrı olduğu anlamına gelir.", "Sekulär"),
      q("religion", "7", "Vilken religion var officiell i Sverige före reformationen?", ["Islam", "Judendom", "Katolska kyrkan", "Buddhism"], 2, "Reform öncesi resmi din Katolik Kilisesi'ydi.", "Reformationen"),
      q("religion", "8", "Vad är hedersrelaterat våld?", ["Våld som motiveras av heder och familjetryck — förbjudet i Sverige", "En sport", "En religiös högtid", "En typ av skatt"], 0, "Namus şiddeti (hedersrelaterat våld) İsveç'te yasaktır.", "Hedersrelaterat våld"),
      q("religion", "9", "Får barn i Sverige lära sig om olika religioner i skolan?", ["Nej", "Ja, i religionskunskap neutralt", "Endast kristendom", "Endast islam"], 1, "Okullarda tüm dinler tarafsız biçimde öğretilir.", "Religionskunskap"),
      q("religion", "10", "Vad innebär religionsfrihet?", ["Man måste ha en religion", "Man får tro eller inte tro fritt", "Man måste gå i kyrkan", "Man får bara tro på en religion"], 1, "Din özgürlüğü inanma veya inanmama hakkını içerir.", "Religionsfrihet"),
    ],
  },

  // 9 — MEDIA
  {
    id: 9,
    slug: "media",
    titleSv: "Media i Sverige",
    titleTr: "İsveç'te Medya",
    icon: "Newspaper",
    readMinutes: 4,
    summaryTr: `## İsveç'te Medya

Bağımsız ve özgür medya İsveç demokrasisinin temel taşıdır. **Tryckfrihetsförordningen** (Basın Özgürlüğü Yasası, 1766) dünyanın en eski basın özgürlüğü yasalarından biridir.

### Public service medya
İsveç'te kamu yararına yayın yapan üç bağımsız kurum vardır:
- **SVT** (Sveriges Television) — kamu televizyonu
- **SR** (Sveriges Radio) — kamu radyosu
- **UR** (Utbildningsradion) — eğitim yayını

Bunlar bağımsızdır ve devletten lisans ücreti (eskiden **TV-avgift**, şimdi vergiye dahil) ile finanse edilir. Yayınlar tarafsızlık ilkesine bağlıdır.

### Gazeteler
Büyük gazeteler: Dagens Nyheter (DN), Svenska Dagbladet (SvD), Aftonbladet, Expressen. Yerel gazeteler her şehirde önemlidir.

### Bilgi kaynağı ilkeleri
**Källkritik** (kaynak eleştirisi) İsveç okullarında öğretilir. Önemli sorular: Bu bilginin kaynağı kim? Ne zaman yayımlandı? Tarafsız mı? **Desinformation** (yanlış bilgi) ve **propaganda** ile mücadele güncel bir konudur.

### Internet ve özgürlük
İsveç dünyada internet özgürlüğü en yüksek ülkelerden biridir. Devlet vatandaşların online iletişimini sansürlemez. Ancak nefret söylemi ve çocuk istismarı gibi içerikler suçtur.

### Offentlighetsprincipen
**Offentlighetsprincipen** (kamusal şeffaflık ilkesi) çok önemli bir kavramdır: vatandaşların ve gazetecilerin kamu kurumlarının belgelerine erişme hakkı vardır. Bu, yolsuzluğu önlemenin temel aracıdır.`,
    keyTerms: [
      { sv: "Tryckfrihet", tr: "Basın özgürlüğü", example: "Tryckfriheten är skyddad i grundlagen sedan 1766." },
      { sv: "SVT", tr: "İsveç Kamu TV'si", example: "SVT är en oberoende public service-kanal." },
      { sv: "Källkritik", tr: "Kaynak eleştirisi", example: "Källkritik lärs ut i skolan." },
      { sv: "Offentlighetsprincipen", tr: "Kamusal şeffaflık ilkesi", example: "Offentlighetsprincipen ger journalister tillgång till offentliga handlingar." },
      { sv: "Desinformation", tr: "Yanlış bilgi", example: "Desinformation sprids ofta på sociala medier." },
    ],
    questions: [
      q("media", "1", "Vilket år infördes Sveriges första tryckfrihetsförordning?", ["1523", "1766", "1809", "1905"], 1, "İsveç basın özgürlüğü yasası 1766'da çıkarıldı — dünyanın en eskilerinden.", "Tryckfrihet"),
      q("media", "2", "Vad är SVT?", ["En privat TV-kanal", "Sveriges public service-television", "En tidning", "En radiostation"], 1, "SVT (Sveriges Television) İsveç kamu televizyonudur.", "SVT"),
      q("media", "3", "Vad innebär källkritik?", ["Att hata journalister", "Att kritiskt bedöma var information kommer ifrån", "Att skriva insändare", "Att läsa böcker"], 1, "Källkritik, bilginin kaynağını eleştirel olarak değerlendirmektir.", "Källkritik"),
      q("media", "4", "Vad är offentlighetsprincipen?", ["Att alla möten ska vara offentliga", "Allmänhetens rätt att ta del av allmänna handlingar", "Att TV är gratis", "Att alla får skriva i tidningen"], 1, "Offentlighetsprincipen, halkın kamu belgelerine erişme hakkıdır.", "Offentlighetsprincipen"),
      q("media", "5", "Är pressen i Sverige fri från statlig kontroll?", ["Ja, pressen är fri och oberoende", "Nej, staten kontrollerar all media", "Endast utländsk press är fri", "Bara TV är fri"], 0, "İsveç basını devlet kontrolünden bağımsızdır ve grundlag ile korunur.", "Pressfrihet"),
      q("media", "6", "Vad är SR?", ["Sveriges Radio — public service-radion", "En tidning", "En bank", "En skola"], 0, "SR (Sveriges Radio) İsveç kamu radyosudur.", "SR"),
      q("media", "7", "Varför är källkritik viktigt?", ["För att hitta fel i böcker", "För att bedöma om information är tillförlitlig", "För att skriva snabbare", "För att undvika skatt"], 1, "Kaynak eleştirisi bilginin güvenilir olup olmadığını değerlendirmektir.", "Källkritik"),
      q("media", "8", "Vad är desinformation?", ["Korrekt information", "Falsk eller vilseledande information", "Officiell statistik", "En typ av tidning"], 1, "Desinformation yanlış veya yanıltıcı bilgidir.", "Desinformation"),
      q("media", "9", "Vad betyder offentlighetsprincipen för journalister?", ["De får inte ställa frågor", "De kan begära tillgång till offentliga handlingar", "De måste betala för information", "De får bara skriva om kungafamiljen"], 1, "Gazeteciler kamu belgelerine erişim hakkına sahiptir.", "Offentlighetsprincipen"),
      q("media", "10", "Vilken lag skyddar tryckfriheten i Sverige?", ["Skollagen", "Tryckfrihetsförordningen", "Vägtrafiklagen", "Arbetslagen"], 1, "Basın özgürlüğü Tryckfrihetsförordningen ile korunur.", "Tryckfrihetsförordningen"),
    ],
  },

  // 10 — GEOGRAFI
  {
    id: 10,
    slug: "geografi",
    titleSv: "Geografi",
    titleTr: "Coğrafya",
    icon: "Map",
    readMinutes: 4,
    summaryTr: `## İsveç Coğrafyası

İsveç İskandinav Yarımadası'nın doğu yarısında yer alır. Yüzölçümü yaklaşık **450.000 km²** ile Avrupa'nın 5. büyük ülkesidir. Nüfus yaklaşık **10,5 milyon** — yüzölçümüne göre seyrek nüfusludur.

### Sınırlar ve komşular
- Batıda **Norge** (Norveç) — Kjölen Dağları boyunca uzun sınır
- Kuzeydoğuda **Finland** (Finlandiya)
- Güneyde **Öresundsbron** (Öresund köprüsü) ile **Danmark**'a bağlanır
- Doğuda **Östersjön** (Baltık Denizi)

### Üç ana bölge
- **Norrland** — kuzey, geniş ormanlar ve dağlar, seyrek nüfus
- **Svealand** — orta bölge, Stockholm bu bölgede
- **Götaland** — güney, en kalabalık bölge, tarım

### Önemli şehirler
- **Stockholm** — başkent, yaklaşık 1,7 milyon nüfus
- **Göteborg** — ikinci büyük şehir, batı sahili
- **Malmö** — üçüncü büyük, güneyde
- **Uppsala**, **Linköping**, **Umeå** — diğer önemli şehirler

### Doğa
İsveç'in yaklaşık **%70'i ormanlarla** kaplıdır. Yaklaşık **100.000 göl** vardır. En büyük göl **Vänern**, en büyük ada **Gotland**'dır. Kuzeyde **midnattssolen** (gece güneşi) yazın görülür; kışın da **polarnatt** (kutup gecesi).

### İklim
Güneyde ılıman, kuzeyde subarktik iklim. Kuzey çok soğuk kış, güney daha ılıman.

### Doğal kaynaklar
**Skog** (orman), **järnmalm** (demir cevheri), **vattenkraft** (hidroelektrik). İsveç dünyanın önemli kâğıt ve demir üreticilerindendir.`,
    keyTerms: [
      { sv: "Stockholm", tr: "Başkent", example: "Stockholm är Sveriges huvudstad." },
      { sv: "Östersjön", tr: "Baltık Denizi", example: "Östersjön ligger öster om Sverige." },
      { sv: "Norrland", tr: "Kuzey bölgesi", example: "Norrland är glesbefolkat." },
      { sv: "Öresundsbron", tr: "Öresund Köprüsü (Danimarka'ya)", example: "Öresundsbron förbinder Sverige och Danmark." },
      { sv: "Midnattssol", tr: "Gece güneşi", example: "I norra Sverige kan man se midnattssolen på sommaren." },
    ],
    questions: [
      q("geografi", "1", "Vad heter Sveriges huvudstad?", ["Göteborg", "Malmö", "Stockholm", "Uppsala"], 2, "İsveç'in başkenti Stockholm'dur.", "Stockholm"),
      q("geografi", "2", "Vilket land gränsar Sverige till i väster?", ["Finland", "Danmark", "Norge", "Estland"], 2, "Batıda Norge (Norveç) ile uzun bir sınırı vardır.", "Norge"),
      q("geografi", "3", "Vad heter den största sjön i Sverige?", ["Vättern", "Mälaren", "Vänern", "Storsjön"], 2, "En büyük göl Vänern'dir.", "Vänern"),
      q("geografi", "4", "Vad förbinder Öresundsbron?", ["Sverige och Norge", "Sverige och Finland", "Sverige och Danmark", "Sverige och Tyskland"], 2, "Öresundsbron İsveç ile Danimarka'yı birbirine bağlar.", "Öresundsbron"),
      q("geografi", "5", "Vilken är Sveriges näst största stad?", ["Malmö", "Uppsala", "Göteborg", "Linköping"], 2, "İkinci büyük şehir Göteborg'dur.", "Göteborg"),
      q("geografi", "6", "Vilket hav ligger öster om Sverige?", ["Atlanten", "Östersjön", "Medelhavet", "Stilla havet"], 1, "İsveç'in doğusunda Baltık Denizi (Östersjön) vardır.", "Östersjön"),
      q("geografi", "7", "Vad kallas norra delen av Sverige?", ["Götaland", "Svealand", "Norrland", "Skåne"], 2, "Kuzey bölgesine Norrland denir.", "Norrland"),
      q("geografi", "8", "Vad är midnattssol?", ["Solen syns inte alls", "Solen syns även på natten under sommaren i norr", "En typ av måne", "En storm"], 1, "Midnattssol yazın kuzeyde güneşin gece de görünmesidir.", "Midnattssol"),
      q("geografi", "9", "Ungefär hur stor del av Sverige är täckt av skog?", ["10%", "30%", "70%", "95%"], 2, "İsveç'in yaklaşık %70'i ormanlarla kaplıdır.", "Skog"),
      q("geografi", "10", "Vilken är Sveriges tredje största stad?", ["Göteborg", "Uppsala", "Malmö", "Umeå"], 2, "Üçüncü büyük şehir Malmö'dür.", "Malmö"),
    ],
  },

  // 11 — EU
  {
    id: 11,
    slug: "eu",
    titleSv: "EU och internationellt samarbete",
    titleTr: "AB ve Uluslararası İşbirliği",
    icon: "Globe2",
    readMinutes: 4,
    summaryTr: `## Avrupa Birliği ve Uluslararası İşbirliği

İsveç **1995**'te halkoylaması sonrasında **EU** (Europeiska unionen — Avrupa Birliği) üyesi oldu. AB üyeliği İsveç hukukunu, ekonomisini ve politikalarını derinden etkiler.

### AB üyeliğinin etkileri
- AB yasaları (förordningar) doğrudan İsveç'te de geçerlidir
- **EU-medborgare** (AB vatandaşları) İsveç'te serbestçe yaşayıp çalışabilir
- İsveç vatandaşları AB ülkelerinde aynı haklara sahiptir
- **Inre marknaden** (iç pazar): mal, hizmet, sermaye ve kişiler serbest dolaşır

### Euro ve Schengen
- İsveç **eurozonu** üyesi DEĞİLDİR. **Krona** kullanır. 2003 halkoylamasında halk euro'ya hayır dedi.
- İsveç **Schengen** alanına üyedir — pasaport olmadan AB içi seyahat mümkündür.

### AB kurumları (kısa)
- **Europaparlamentet** — Avrupa Parlamentosu (İsveç'in 21 üyesi var)
- **Europeiska kommissionen** — Komisyon (yasaları önerir)
- **Europeiska rådet** — Konsey (üye devlet başkanları)

### Diğer uluslararası üyelikler
- **FN** (Birleşmiş Milletler) — 1946'dan beri
- **NATO** — 2024'ten beri üye (uzun tarafsızlık geleneği sonrası)
- **Nordiska rådet** — Kuzey Avrupa işbirliği (İskandinav ülkeleri)
- **OECD**, **WTO** ve diğer ekonomik örgütler

### Yardım ve dış politika
İsveç **biståndspolitik** (kalkınma yardımı) ile bilinir. GSYH'sinin yaklaşık %1'ini uluslararası yardıma ayırır — dünyada en yüksek oranlardan biri.`,
    keyTerms: [
      { sv: "EU", tr: "Avrupa Birliği", example: "Sverige är medlem i EU sedan 1995." },
      { sv: "Schengen", tr: "Schengen Bölgesi", example: "Sverige är med i Schengenområdet." },
      { sv: "Krona", tr: "İsveç parası", example: "Sverige använder krona, inte euro." },
      { sv: "FN", tr: "BM (Birleşmiş Milletler)", example: "Sverige är medlem i FN sedan 1946." },
      { sv: "NATO", tr: "NATO", example: "Sverige gick med i NATO år 2024." },
    ],
    questions: [
      q("eu", "1", "När gick Sverige med i EU?", ["1989", "1992", "1995", "2001"], 2, "İsveç 1995'te AB üyesi oldu.", "EU"),
      q("eu", "2", "Använder Sverige euro?", ["Ja", "Nej, Sverige använder krona", "Bara i vissa städer", "Bara på Internet"], 1, "Hayır, İsveç krona kullanır — 2003 halkoylamasında halk euro'ya hayır dedi.", "Krona"),
      q("eu", "3", "Vad är Schengen?", ["En valuta", "Ett område med fri rörlighet utan pass mellan länderna", "En EU-skatt", "En militärallians"], 1, "Schengen, pasaportsuz seyahat alanıdır; İsveç üyedir.", "Schengen"),
      q("eu", "4", "Varför ansökte Sverige om NATO-medlemskap efter 2022?", ["För att lämna EU", "För att stärka säkerheten efter Rysslands invasion av Ukraina", "För att byta valuta", "För att avskaffa försvaret"], 1, "2022'de Rusya'nın Ukrayna'yı işgali sonrası İsveç güvenlik politikasını değiştirdi ve NATO'ya başvurdu.", "NATO"),
      q("eu", "5", "Vad är inre marknaden i EU?", ["En marknad i Stockholm", "Fri rörlighet för varor, tjänster, kapital och personer mellan EU-länder", "En matvarukedja", "En tullavgift"], 1, "İç pazar, AB ülkeleri arasında mal, hizmet, sermaye ve kişilerin serbest dolaşımıdır.", "Inre marknaden"),
      q("eu", "6", "Vilket år sa svenskarna nej till euron i en folkomröstning?", ["1995", "2000", "2003", "2010"], 2, "2003 halkoylamasında İsveç halkı euro'ya hayır dedi.", "Euro"),
      q("eu", "7", "Vad är Nordiska rådet?", ["En militärallians", "Samarbete mellan nordiska länder", "En bank", "En tidning"], 1, "Nordiska rådet İskandinav ülkeleri arasındaki işbirliği örgütüdür.", "Nordiska rådet"),
      q("eu", "8", "Kan EU-medborgare arbeta i Sverige utan arbetstillstånd?", ["Nej", "Ja, de har rätt till fri rörlighet", "Bara i Stockholm", "Bara i sommar"], 1, "AB vatandaşları İsveç'te serbestçe çalışabilir.", "EU-medborgare"),
      q("eu", "9", "Vad är biståndspolitik?", ["Politik för skatter", "Sveriges politik för att ge ekonomiskt stöd till fattiga länder", "Politik för körkort", "Politik för skolor"], 1, "Biståndspolitik kalkınma yardımı politikasıdır; İsveç GSYH'sinin ~%1'ini ayırır.", "Biståndspolitik"),
      q("eu", "10", "Vilket internationellt organ grundades 1945 och Sverige är medlem i?", ["NATO", "FN (Förenta Nationerna)", "EU", "WTO"], 1, "BM (FN) 1945'te kuruldu; İsveç 1946'dan beri üyedir.", "FN"),
    ],
  },

  // 12 — VARDAG
  {
    id: 12,
    slug: "vardag",
    titleSv: "Vardagsliv i Sverige",
    titleTr: "İsveç'te Günlük Yaşam",
    icon: "Home",
    readMinutes: 5,
    summaryTr: `## İsveç'te Günlük Yaşam

### Konut
İnsanlar **lägenhet** (apartman dairesi) veya **villa** (müstakil ev) tipinde yaşar. Kiralık daireler iki şekildedir: **förstahandskontrakt** (doğrudan kira, genelde **kö** — sıra ile alınır) veya **andrahandskontrakt** (alt kira, daha pahalı ve geçici). Stockholm gibi büyük şehirlerde kira kuyruğu yıllarca sürebilir.

### Personnummer
**Personnummer** İsveç'in en önemli numarasıdır. Banka açmak, doktora gitmek, iş bulmak, internet aboneliği almak için gerekir. Skatteverket tarafından verilir.

### Sağlık ve doktor
- **Vårdcentral** — aile sağlığı merkezi, ilk başvuru yeri
- **1177** — sağlık danışma telefonu ve web sitesi
- **112** — acil durum numarası
Reçeteli ilaçlar **apotek**ten alınır. Yıllık ilaç masrafı için **högkostnadsskydd** vardır.

### Banka ve ödeme
**BankID** dijital kimlik aracıdır — banka, vergi, sağlık hizmetlerine giriş için kullanılır. **Swish** anlık para gönderme uygulamasıdır; çok yaygındır. Nakit kullanımı çok azdır.

### Ulaşım
**SL** (Stockholm) ve diğer şehirlerdeki bölgesel ulaşım şirketleri toplu taşımayı yönetir. Trenler: **SJ**. **Körkort** (ehliyet) almak için **teoriprov** ve **körprov** geçilmelidir.

### İletişim ve dil
İsveç'te çoğu kişi İsveççe konuşur; İngilizce çok yaygındır. Resmi belgelerde **du-tilltal** (sen ile hitap) standarttır — herkes birbirine "du" der.

### Toplum hayatı
İnsanlar saatlerine çok sadıktır — randevulara dakik gelmek beklenir. Komşu ilişkileri genelde mesafelidir ama saygılıdır. **Bostadsrättsförening** (kat malikleri) toplantıları binayı yönetir.`,
    keyTerms: [
      { sv: "Personnummer", tr: "Kişisel kimlik no", example: "Du behöver personnummer för att öppna bankkonto." },
      { sv: "BankID", tr: "Dijital kimlik", example: "BankID används för att logga in på myndigheter." },
      { sv: "Swish", tr: "Anlık ödeme uygulaması", example: "Jag betalar med Swish." },
      { sv: "Vårdcentral", tr: "Aile sağlığı merkezi", example: "Vid feber går du till vårdcentralen." },
      { sv: "1177", tr: "Sağlık danışma hattı", example: "Ring 1177 för sjukvårdsrådgivning." },
    ],
    questions: [
      q("vardag", "1", "Vilket nummer ringer du för sjukvårdsrådgivning?", ["112", "113", "1177", "999"], 2, "Sağlık danışma için 1177 aranır. Acil durum 112'dir.", "1177"),
      q("vardag", "2", "Vad är BankID?", ["En bank", "En digital legitimation som används för att logga in på myndigheter och banker", "En lånetjänst", "En försäkring"], 1, "BankID, dijital kimlik aracıdır; bankalar ve devlet servislerinde kullanılır.", "BankID"),
      q("vardag", "3", "Vad behöver du för att öppna ett bankkonto i Sverige?", ["Endast pass", "Personnummer och legitimation", "Endast adress", "Endast telefonnummer"], 1, "Banka hesabı için personnummer ve geçerli kimlik gerekir.", "Personnummer"),
      q("vardag", "4", "Var går du först vid icke-akut sjukdom?", ["Akutsjukhuset", "Vårdcentralen", "Apoteket", "Polisen"], 1, "Acil olmayan durumda ilk başvuru vårdcentral'dır.", "Vårdcentral"),
      q("vardag", "5", "Vad är Swish?", ["En tågbiljett", "En app för att skicka pengar mellan privatpersoner", "En matkedja", "En myndighet"], 1, "Swish, kişiler arası anlık para transferi yapan uygulamadır.", "Swish"),
      q("vardag", "6", "Vad är förstahandskontrakt?", ["Ett kontrakt med en vän", "Ett hyreskontrakt direkt med hyresvärden", "Ett jobbkontrakt", "Ett skolavtal"], 1, "Förstahandskontrakt doğrudan ev sahibiyle yapılan kira sözleşmesidir.", "Förstahandskontrakt"),
      q("vardag", "7", "Vad betyder det att svenskar är punktliga?", ["De kommer alltid sent", "De förväntas komma i tid till möten", "De jobbar aldrig", "De sover mycket"], 1, "İsveçliler dakiklik beklenir — randevulara zamanında gelmek önemlidir.", "Punktlighet"),
      q("vardag", "8", "Var köper man receptbelagda läkemedel?", ["I mataffären", "På apoteket", "På biblioteket", "På polisstationen"], 1, "Reçeteli ilaçlar eczaneden (apotek) alınır.", "Apotek"),
      q("vardag", "9", "Vad är högkostnadsskydd för läkemedel?", ["En skatt", "Ett tak — efter en viss summa betalar staten mer", "En försäkring för bilen", "En avgift för sjukhus"], 1, "Högkostnadsskydd ilaç masrafları için yıllık üst sınır korumasıdır.", "Högkostnadsskydd"),
      q("vardag", "10", "Vad använder man för att logga in på myndigheters webbplatser?", ["Facebook", "BankID", "E-post bara", "Passnummer"], 1, "Devlet sitelerine BankID ile giriş yapılır.", "BankID"),
    ],
  },

  // 13 — LAGAR
  {
    id: 13,
    slug: "lagar",
    titleSv: "Lagar och rättssystem",
    titleTr: "Yasalar ve Adalet Sistemi",
    icon: "Gavel",
    readMinutes: 5,
    summaryTr: `## Yasalar ve Adalet Sistemi

İsveç bir **rättsstat**tır (hukuk devleti). Kimse yasalardan üstün değildir; yasalar herkese eşit uygulanır.

### Yasama, yürütme, yargı ayrılığı
- **Riksdag** yasaları yapar
- **Regeringen** yürütür
- **Domstolar** yargılar (mahkemeler bağımsızdır)

### Mahkeme sistemi
İki ana mahkeme kolu vardır:
- **Allmänna domstolar** (genel mahkemeler): ceza ve özel hukuk davaları
  - **Tingsrätt** (ilk derece) → **Hovrätt** (istinaf) → **Högsta domstolen** (Yüksek Mahkeme)
- **Förvaltningsdomstolar** (idari mahkemeler): vatandaşla devlet kurumları arası anlaşmazlık
  - **Förvaltningsrätt** → **Kammarrätt** → **Högsta förvaltningsdomstolen**

### Polis ve savcılık
**Polisen** suç önler ve soruşturur. **Åklagaren** (savcı) kamu adına suç duyurusunda bulunur. Suç işlendiğinde adımlar: **anmälan** (şikayet) → **förundersökning** (soruşturma) → **åtal** (iddianame) → **rättegång** (duruşma) → **dom** (karar).

### Sanığın hakları
- **Oskyldighetspresumtion**: aksi ispatlanana kadar masum
- **Försvarsadvokat** (savunma avukatı) hakkı
- Yargılama açık (offentlig) olmak zorunda

### Cezalar
- **Böter** (para cezası)
- **Villkorlig dom** (ertelenmiş ceza)
- **Skyddstillsyn** (denetimli serbestlik)
- **Fängelse** (hapis) — maksimum genelde 10 yıl, en ağır suçlar için **livstids fängelse**
- İsveç'te **dödsstraff** (idam cezası) YOKTUR — 1921'de barış zamanı, 1973'te savaş zamanı için de kaldırıldı.

### Önemli ilkeler
- Kanun önünde herkes eşittir
- Çocuklara fiziksel ceza yasaktır (barnaga, 1979'dan beri)
- İşkence yasaktır
- Hane içi şiddet ciddi suçtur

### Yardım
**Brottsofferjouren** suç mağdurlarına ücretsiz destek verir.`,
    keyTerms: [
      { sv: "Rättsstat", tr: "Hukuk devleti", example: "Sverige är en rättsstat där alla är lika inför lagen." },
      { sv: "Tingsrätt", tr: "İlk derece mahkemesi", example: "Tingsrätten är första instans i brottmål." },
      { sv: "Åklagare", tr: "Savcı", example: "Åklagaren väcker åtal mot den misstänkte." },
      { sv: "Fängelse", tr: "Hapis cezası", example: "Han dömdes till två års fängelse." },
      { sv: "Dödsstraff", tr: "İdam cezası (yasak)", example: "Dödsstraff är förbjudet i Sverige." },
    ],
    questions: [
      q("lagar", "1", "Finns det dödsstraff i Sverige?", ["Ja, för mord", "Ja, för terrorism", "Nej, det är avskaffat", "Endast under krig"], 2, "İsveç'te idam cezası tamamen kaldırılmıştır.", "Dödsstraff"),
      q("lagar", "2", "Vilken domstol är första instans i brottmål?", ["Hovrätt", "Tingsrätt", "Högsta domstolen", "Förvaltningsrätt"], 1, "Ceza davalarında ilk derece tingsrätt'tir.", "Tingsrätt"),
      q("lagar", "3", "Vem väcker åtal mot en misstänkt?", ["Polisen", "Åklagaren", "Domaren", "Försvarsadvokaten"], 1, "İddianameyi savcı (åklagare) hazırlar.", "Åklagare"),
      q("lagar", "4", "Vad innebär oskyldighetspresumtionen?", ["Alla är skyldiga tills motsatsen bevisas", "Alla är oskyldiga tills skuld bevisats", "Endast advokater är oskyldiga", "Domaren bestämmer skuld direkt"], 1, "Masumiyet karinesi: aksi ispatlanana kadar herkes masum kabul edilir.", "Oskyldighetspresumtion"),
      q("lagar", "5", "Vilket organ stiftar lagar i Sverige?", ["Domstolarna", "Polisen", "Riksdag", "Regeringen ensam"], 2, "Yasaları Riksdag çıkarır.", "Riksdag"),
      q("lagar", "6", "Vad är en tingsrätt?", ["En polisstation", "En domstol i första instans", "En skola", "En bank"], 1, "Tingsrätt ilk derece mahkemesidir.", "Tingsrätt"),
      q("lagar", "7", "Vad innebär rättsstat?", ["Att kungen bestämmer allt", "Att alla, även makthavare, är under lagen", "Att det inte finns några lagar", "Att polisen bestämmer allt"], 1, "Rättsstat (hukuk devleti): herkes, yetkililer dahil, yasanın altındadır.", "Rättsstat"),
      q("lagar", "8", "Vad gör en försvarsadvokat?", ["Åtalar den misstänkte", "Försvarar den misstänkte i rättegången", "Dömer den misstänkte", "Fängslar den misstänkte"], 1, "Försvarsadvokat sanığı duruşmada savunur.", "Försvarsadvokat"),
      q("lagar", "9", "Vad är en förvaltningsdomstol?", ["En domstol för brott", "En domstol som prövar tvister mellan medborgare och myndigheter", "En skola", "En bank"], 1, "Förvaltningsdomstol vatandaş-devlet kurumu anlaşmazlıklarını görür.", "Förvaltningsdomstol"),
      q("lagar", "10", "Vad är brottsofferjouren?", ["En polisstation", "En organisation som stödjer brottsoffer gratis", "En fängelse", "En skattemyndighet"], 1, "Brottsofferjouren suç mağdurlarına ücretsiz destek verir.", "Brottsofferjouren"),
    ],
  },
];

/** Temel sorular + question-bank birleşimi */
export const CHAPTERS: Chapter[] = CHAPTERS_BASE.map((chapter) => ({
  ...chapter,
  questions: [
    ...chapter.questions,
    ...(QUESTION_BANK[chapter.slug] ?? []),
    ...(QUESTION_BANK_2[chapter.slug] ?? []),
    ...(QUESTION_BANK_3[chapter.slug] ?? []),
  ],
}));

export function getChapter(slug: string): Chapter | undefined {
  return CHAPTERS.find((c) => c.slug === slug);
}

export function getChapterNeighbors(slug: string) {
  const index = CHAPTERS.findIndex((c) => c.slug === slug);
  if (index < 0) return { prev: null, next: null };
  return {
    prev: index > 0 ? CHAPTERS[index - 1] : null,
    next: index < CHAPTERS.length - 1 ? CHAPTERS[index + 1] : null,
  };
}

export const ALL_QUESTIONS: Question[] = CHAPTERS.flatMap((c) => c.questions);

export function getQuestion(id: string): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id);
}

// Mock exams — 10 unique 60-question sets from the full question pool
export interface MockExam {
  id: string;
  name: string;
  questionIds: string[];
  available: boolean;
}

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let state = (seed * 9301 + 49297) >>> 0;
  const next = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildMockExamPool(size = 60, examIndex = 0, usedGlobally = new Set<string>()): string[] {
  const allIds = ALL_QUESTIONS.map((q) => q.id);
  const fresh = allIds.filter((id) => !usedGlobally.has(id));
  const pool = fresh.length >= size ? fresh : allIds;
  const shuffled = shuffleWithSeed(pool, examIndex * 97 + 13);
  const picked: string[] = [];
  const pickedSet = new Set<string>();

  for (const id of shuffled) {
    if (picked.length >= size) break;
    if (!pickedSet.has(id)) {
      pickedSet.add(id);
      picked.push(id);
    }
  }

  if (picked.length < size) {
    for (const id of shuffleWithSeed(allIds, examIndex * 31 + 7)) {
      if (picked.length >= size) break;
      if (!pickedSet.has(id)) {
        pickedSet.add(id);
        picked.push(id);
      }
    }
  }

  return picked.slice(0, size);
}

function buildAllMockExams(count: number, size = 60): MockExam[] {
  const usedGlobally = new Set<string>();
  return Array.from({ length: count }, (_, i) => {
    const questionIds = buildMockExamPool(size, i, usedGlobally);
    questionIds.forEach((id) => usedGlobally.add(id));
    return {
      id: `mock-${i + 1}`,
      name: `Deneme Sınavı ${i + 1}`,
      questionIds,
      available: true,
    };
  });
}

export const MOCK_EXAMS: MockExam[] = buildAllMockExams(10);

export function getMockExam(id: string): MockExam | undefined {
  return MOCK_EXAMS.find((m) => m.id === id);
}

// Free trial: exactly 15 unique questions from free chapters (demokrati + historia)
function buildFreeTrialQuestions(): Question[] {
  const demokrati = CHAPTERS.find((c) => c.slug === "demokrati")!.questions;
  const historia = CHAPTERS.find((c) => c.slug === "historia")!.questions;
  const seen = new Set<string>();
  const out: Question[] = [];

  const take = (list: Question[], limit: number) => {
    for (const q of list) {
      if (out.length >= FREE_TRIAL_SIZE || limit <= 0) return;
      if (seen.has(q.id)) continue;
      seen.add(q.id);
      out.push(q);
      limit--;
    }
  };

  // Prefer core chapter questions (first 10 per slug), then bank questions if needed
  take(demokrati.slice(0, 10), 8);
  take(historia.slice(0, 10), FREE_TRIAL_SIZE - out.length);

  if (out.length < FREE_TRIAL_SIZE) {
    for (const q of [...demokrati.slice(10), ...historia.slice(10)]) {
      if (out.length >= FREE_TRIAL_SIZE) break;
      if (!seen.has(q.id)) {
        seen.add(q.id);
        out.push(q);
      }
    }
  }

  return out.slice(0, FREE_TRIAL_SIZE);
}

export const FREE_TRIAL_QUESTIONS: Question[] = buildFreeTrialQuestions();
