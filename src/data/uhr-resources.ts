/** Resmi UHR kaynakları — Sverige i fokus (Medborgarskapsprovet) */

export const UHR_MATERIAL_PAGE = "https://www.uhr.se/medborgarskapsprovet/utbildningsmaterial/";
export const UHR_BASE = "https://www.uhr.se/globalassets/_uhr.se/medborgarskapsprovet/utbildningsmaterial";
export const UHR_PDF_URL = `${UHR_BASE}/sverige-i-fokus.pdf`;

export interface AudioTrack {
  id: string;
  titleSv: string;
  titleTr: string;
  file: string;
}

export function audioUrl(file: string): string {
  return `${UHR_BASE}/${file}`;
}

/** Bölüm slug → UHR resmi İsveççe MP3 parçaları */
export const CHAPTER_AUDIO: Record<string, AudioTrack[]> = {
  historia: [
    { id: "11", titleSv: "Sveriges moderna historia", titleTr: "İsveç'in modern tarihi", file: "11_sveriges-moderna-historia.mp3" },
  ],
  geografi: [
    { id: "02", titleSv: "Landet Sverige", titleTr: "Sverige ülkesi", file: "02_landet-sverige.mp3" },
  ],
  klimat: [
    { id: "02", titleSv: "Landet Sverige — klimat och miljö", titleTr: "İklim ve çevre (Landet Sverige bölümü)", file: "02_landet-sverige.mp3" },
  ],
  demokrati: [
    { id: "03", titleSv: "Sveriges demokratiska system", titleTr: "İsveç demokratik sistemi", file: "03_sveriges-demokratiska-system.mp3" },
    { id: "04", titleSv: "Så här styrs Sverige", titleTr: "İsveç nasıl yönetilir", file: "04_sa-har-styrs-sverige.mp3" },
    { id: "05", titleSv: "Politiska val och partier", titleTr: "Seçimler ve partiler", file: "05_politiska-val-och-partier.mp3" },
  ],
  lagar: [
    { id: "06", titleSv: "Lag och rätt", titleTr: "Yasa ve adalet", file: "06_lag-och-ratt.mp3" },
  ],
  media: [
    { id: "07", titleSv: "Mediernas roll", titleTr: "Medyanın rolü", file: "07_mediernas-roll.mp3" },
  ],
  rattigheter: [
    { id: "08", titleSv: "Mänskliga rättigheter", titleTr: "İnsan hakları", file: "08_manskliga-rattigheter.mp3" },
  ],
  arbete: [
    { id: "09", titleSv: "Arbetsmarknad och privatekonomi", titleTr: "İş piyasası ve kişisel ekonomi", file: "09_arbetsmarknad-och-privatekonomi.mp3" },
  ],
  valfard: [
    { id: "10", titleSv: "Välfärdssamhället", titleTr: "Refah toplumu", file: "10_valfardssamhallet.mp3" },
  ],
  eu: [
    { id: "12", titleSv: "Sverige och omvärlden", titleTr: "İsveç ve dünya / AB", file: "12_sverige-och-omvarlden.mp3" },
  ],
  religion: [
    { id: "13", titleSv: "En sekulär stat och ett mångreligiöst land", titleTr: "Laik devlet ve çok dinli ülke", file: "13_en-sekular-stat-och-ett-mangreligiost-land.mp3" },
  ],
  kultur: [
    { id: "14", titleSv: "Traditioner och högtider", titleTr: "Gelenekler ve bayramlar", file: "14_traditioner-och-hogtider.mp3" },
  ],
  vardag: [
    { id: "01", titleSv: "Inledning — vardagsliv i Sverige", titleTr: "Giriş — İsveç'te günlük yaşam", file: "01_inledning.mp3" },
    { id: "10", titleSv: "Välfärdssamhället — vardagstjänster", titleTr: "Refah ve günlük hizmetler", file: "10_valfardssamhallet.mp3" },
  ],
};

export function getChapterAudio(slug: string): AudioTrack[] {
  return CHAPTER_AUDIO[slug] ?? [];
}
