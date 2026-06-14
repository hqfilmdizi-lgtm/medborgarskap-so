
-- Helper: check admin via profile email allowlist (matches existing requireAdmin middleware logic)
CREATE OR REPLACE FUNCTION public.is_admin_user(uid uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = uid
      AND lower(email) = 'hqfilmdizi@gmail.com'
  );
$$;

CREATE TABLE public.guides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  description text NOT NULL,
  keywords text NOT NULL DEFAULT '',
  read_minutes integer NOT NULL DEFAULT 5,
  sections jsonb NOT NULL DEFAULT '[]'::jsonb,
  related_slugs text[] NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  generated_by_ai boolean NOT NULL DEFAULT false,
  ai_prompt_topic text,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX guides_status_idx ON public.guides(status);
CREATE INDEX guides_published_at_idx ON public.guides(published_at DESC);

GRANT SELECT ON public.guides TO anon, authenticated;
GRANT ALL ON public.guides TO service_role;

ALTER TABLE public.guides ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published guides"
  ON public.guides FOR SELECT
  USING (status = 'published');

CREATE POLICY "Admins can read all guides"
  ON public.guides FOR SELECT
  TO authenticated
  USING (public.is_admin_user(auth.uid()));

CREATE POLICY "Admins can insert guides"
  ON public.guides FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin_user(auth.uid()));

CREATE POLICY "Admins can update guides"
  ON public.guides FOR UPDATE
  TO authenticated
  USING (public.is_admin_user(auth.uid()))
  WITH CHECK (public.is_admin_user(auth.uid()));

CREATE POLICY "Admins can delete guides"
  ON public.guides FOR DELETE
  TO authenticated
  USING (public.is_admin_user(auth.uid()));

CREATE TRIGGER update_guides_updated_at
  BEFORE UPDATE ON public.guides
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed 5 existing static guides as published
INSERT INTO public.guides (slug, title, description, keywords, read_minutes, sections, related_slugs, status, generated_by_ai, published_at) VALUES
('2026-kurallari',
 'İsveç Vatandaşlık Sınavı 2026: Yeni Kurallar (6 Haziran)',
 '6 Haziran 2026''dan itibaren samhällskunskap sınavı kimler için zorunlu, sınav formatı, ücret ve resmi kaynaklar.',
 'isveç vatandaşlık sınavı 2026, medborgarskap yeni kurallar, samhällskunskap zorunlu, 6 haziran 2026',
 6,
 '[{"type":"p","text":"İsveç vatandaşlık sürecinde en büyük değişiklik 6 Haziran 2026 tarihinde yürürlüğe girdi: çoğu başvuru sahibi artık samhällskunskap (toplum bilgisi) sınavına girmek zorunda. Bu rehber, yeni kuralları Türkçe ve sade bir dille özetler."},{"type":"h2","text":"Ne değişti?"},{"type":"p","text":"Daha önce vatandaşlık başvurusunda yalnızca dil şartı (SFI veya eşdeğeri) öne çıkıyordu. Yeni düzenleme ile toplum bilgisi sınavı — medborgarskapsprovet — çoğu başvuru sahibi için ek bir zorunluluk haline geldi."},{"type":"ul","items":["Sınav adı: Medborgarskapsprovet (samhällskunskap)","Dil: İsveççe — sorular ve şıklar İsveççe yazılır","Format: Yaklaşık 60 çoktan seçmeli soru, 4 şık, toplam 90 dakika","Ortam: Kâğıt üzerinde, gözetimli sınav merkezinde","Resmi kaynak: UHR — Sverige i fokus eğitim materyali"]},{"type":"h2","text":"Kimler için geçerli?"},{"type":"p","text":"Genel kural: 16–66 yaş arası, vatandaşlık başvurusu yapan ve muafiyet hakkı bulunmayan kişiler sınava tabidir. Yaş, eğitim geçmişi ve daha önce alınan notlar muafiyet belirler — ayrıntılar için kimler muaf rehberimize bakın."},{"type":"h2","text":"Sınav ücreti"},{"type":"p","text":"Ağustos 2026''daki pilot sınav Stockholm''de ücretsiz planlanmıştır. Sonraki dönemlerde UHR tarafından yaklaşık 2.000 SEK ücret alınacağı duyurulmuştur. Güncel ücret ve kayıt tarihleri için her zaman uhr.se kaynağını kontrol edin."},{"type":"h2","text":"Nasıl hazırlanmalısınız?"},{"type":"ol","items":["UHR''nin Sverige i fokus kitabını ve MP3 ses dosyalarını inceleyin","Konuları Türkçe özetlerle anlayın, soruları İsveççe çözün","Bölüm bölüm quiz ve tam deneme sınavlarıyla pratik yapın","Yanlış yaptığınız konuları tekrar edin"]},{"type":"callout","text":"MedborgarskapTR resmi bir kurum değildir; UHR ve Migrationsverket ile bağlantılı değildir. Bu bir hazırlık platformudur."}]'::jsonb,
 ARRAY['kimler-muaf','sinav-tarihleri','sverige-i-fokus'],
 'published', false, '2026-06-12T00:00:00Z'),

('kimler-muaf',
 'İsveç Vatandaşlık Sınavından Kimler Muaf?',
 'Samhällskunskap sınavına kimler girmek zorunda, SFI D ve gymnasium muafiyeti, yaş istisnaları.',
 'medborgarskap muaf, samhällskunskap kimler giriyor, sfi d muafiyet, isveç vatandaşlık sınavı muaf',
 5,
 '[{"type":"p","text":"Her vatandaşlık başvuru sahibi sınava girmek zorunda değil. Muafiyet kuralları yaş, eğitim geçmişi ve daha önce tamamlanan İsveç eğitimine bağlıdır."},{"type":"h2","text":"Sınava girmesi beklenenler"},{"type":"ul","items":["16–66 yaş arası vatandaşlık başvuru sahipleri (genel kural)","Samhällskunskap muafiyeti olmayan başvuru sahipleri","Migrationsverket''ten anvisningsbrev (yönlendirme) alanlar"]},{"type":"h2","text":"Yaygın muafiyet durumları"},{"type":"p","text":"Aşağıdaki durumlar sık görülen muafiyet örnekleridir. Kesin karar Migrationsverket ve UHR kayıtlarına göre verilir — başvuru öncesi resmi kaynakları doğrulayın."},{"type":"ul","items":["SFI (Svenska för invandrare) D seviyesini başarıyla tamamlamış olmak","İsveç gymnasium (lise) eğitimini tamamlamış ve yeterli not almış olmak","Belirli yaş grupları (ör. 67 yaş üstü) — güncel yaş sınırları resmi metinde yer alır","Sağlık veya özel durumlar (UHR/Migrationsverket değerlendirmesi gerekir)"]},{"type":"h2","text":"Dil şartı ile karıştırmayın"},{"type":"p","text":"Samhällskunskap sınavı, İsveççe dil yeterliliği sınavından farklıdır. Dil şartınızı karşılamış olsanız bile toplum bilgisi sınavına girmeniz gerekebilir. İki şartı ayrı ayrı kontrol edin."},{"type":"h2","text":"Ne yapmalısınız?"},{"type":"ol","items":["Migrationsverket başvuru sürecinizi takip edin","Anvisningsbrev gelirse UHR üzerinden kayıt olun","Muaf olduğunuzu düşünüyorsanız resmi belgelerinizi hazır bulundurun","Emin değilseniz Migrationsverket veya UHR ile iletişime geçin"]},{"type":"callout","text":"Bu sayfa genel bilgi verir. Kişisel muafiyet durumunuz için migrationsverket.se ve uhr.se resmi kaynaklarına başvurun."}]'::jsonb,
 ARRAY['2026-kurallari','sinav-tarihleri'],
 'published', false, '2026-06-12T00:00:00Z'),

('sverige-i-fokus',
 'Sverige i Fokus Nasıl Çalışılır? (Türkçe Rehber)',
 'UHR''nin resmi Sverige i fokus materyalini Türkçe özet + İsveççe soru yöntemiyle nasıl verimli çalışılır.',
 'sverige i fokus türkçe, medborgarskap çalışma rehberi, samhällskunskap nasıl çalışılır, uhr sınav hazırlık',
 7,
 '[{"type":"p","text":"Sverige i fokus, UHR''nin medborgarskapsprovet için yayımladığı resmi eğitim kitabıdır. Sınav soruları bu içeriğe dayanır. Kitap İsveççe yazılmıştır; Türkçe konuşanlar için doğru çalışma yöntemi kritik önem taşır."},{"type":"h2","text":"Kitabın yapısı"},{"type":"p","text":"İçerik 13 ana temaya ayrılır: demokrasi, tarih, kültür, refah sistemi, iş hayatı, iklim, haklar, din, medya, coğrafya, AB, günlük yaşam ve yasalar. Her bölüm kısa metinler, görseller ve özet sorular içerir."},{"type":"h2","text":"Önerilen çalışma sırası"},{"type":"ol","items":["Bölümü Türkçe özetle okuyun — kavramları anlayın","Aynı bölümün UHR MP3 ses kaydını dinleyin — İsveççe telaffuzu öğrenin","İsveççe çoktan seçmeli soruları çözün — sınav diline alışın","Yanlışları Türkçe açıklamalarla tekrar edin","Bölüm sonunda 10 soruluk hızlı test yapın"]},{"type":"h2","text":"MP3 ses dosyalarını kullanın"},{"type":"p","text":"UHR, Sverige i fokus metinlerinin İsveççe ses kayıtlarını sunar. Sınavda duyduğunuz dil ile aynıdır. Yolda, işte veya evde tekrar dinlemek hafızayı güçlendirir."},{"type":"h2","text":"Kaç hafta yeterli?"},{"type":"p","text":"Günde 30–45 dakika düzenli çalışmayla çoğu aday 2–4 haftada hazır hisseder. Önceden İsveç toplumu ve tarihine aşina olanlar daha kısa sürede tamamlayabilir. Deneme sınavları gerçek seviyenizi gösterir."},{"type":"h2","text":"MedborgarskapTR ile eşleştirme"},{"type":"ul","items":["13 bölüm Sverige i fokus temalarıyla uyumlu","Türkçe özet + İsveççe soru formatı","UHR ses bağlantıları bölüm sayfalarında","746+ soru ve 10 tam deneme sınavı"]}]'::jsonb,
 ARRAY['en-cok-cikan-konular','2026-kurallari'],
 'published', false, '2026-06-12T00:00:00Z'),

('sinav-tarihleri',
 'İsveç Vatandaşlık Sınavı 2026 Tarihleri ve Kayıt',
 '2026 medborgarskapsprovet sınav tarihleri, Stockholm Ağustos pilot sınavı, UHR kayıt süreci.',
 'isveç vatandaşlık sınavı tarihleri 2026, medborgarskap prov augusti, uhr kayıt, stockholm pilot sınav',
 4,
 '[{"type":"p","text":"Sınav tarihleri ve kayıt pencereleri UHR tarafından duyurulur. Aşağıdaki bilgiler planlanan takvime dayanır; kesin tarihler için uhr.se/medborgarskapsprovet adresini düzenli kontrol edin."},{"type":"h2","text":"2026 öne çıkan tarihler"},{"type":"ul","items":["6 Haziran 2026: Yeni vatandaşlık kuralları yürürlükte","Ağustos 2026: Stockholm''de pilot sınav (ücretsiz olarak planlandı)","Sonraki dönemler: UHR takvimine göre yeni tarihler eklenecek"]},{"type":"h2","text":"Kayıt süreci"},{"type":"ol","items":["Vatandaşlık başvurunuzu Migrationsverket''e yapın veya sürdürün","Anvisningsbrev (sınav yönlendirmesi) postayla gelir","UHR web sitesinden sınav tarihi ve merkez seçerek kayıt olun","Sınav günü kimlik belgenizle merkeze gidin"]},{"type":"h2","text":"Sınav günü ipuçları"},{"type":"ul","items":["En az 15 dakika erken gidin","Geçerli kimlik (pasaport veya ID-kort) yanınızda olsun","Kalem ve silgi getirin — sınav kâğıt üzerindedir","90 dakika süreyi soru başına ~1,5 dakika olarak planlayın"]},{"type":"callout","text":"MedborgarskapTR sınav kaydı yapmaz. Kayıt yalnızca UHR üzerinden, anvisningsbrev sonrası mümkündür."}]'::jsonb,
 ARRAY['2026-kurallari','kimler-muaf'],
 'published', false, '2026-06-12T00:00:00Z'),

('en-cok-cikan-konular',
 'Samhällskunskap Sınavında En Çok Çıkan 20 Konu',
 'Medborgarskapsprovet''te sık sorulan demokrasi, tarih, refah, haklar ve günlük yaşam konuları.',
 'samhällskunskap konuları, medborgarskap sınav konuları, isveç vatandaşlık sınavı soruları, en çok çıkan konular',
 8,
 '[{"type":"p","text":"UHR, sınavın Sverige i fokus kitabına dayandığını açıkça belirtir. Aşağıdaki 20 konu, geçmiş benzer sınavlar ve resmi müfredat temellerinde en sık karşılaşılan başlıklardır."},{"type":"h2","text":"Demokrasi ve siyaset"},{"type":"ol","items":["Riksdag (İsveç parlamentosu) ve seçim sistemi","Riksdagsval — milletvekili seçimleri nasıl yapılır","Kommunalval — belediye seçimleri","Siyasi partiler ve çoğunluk / muhalefet kavramı","Grundlagar — İsveç anayasaları (yttrandefrihet, kingen)"]},{"type":"h2","text":"Tarih"},{"type":"ol","items":["Viking dönemi ve Orta Çağ","Gustav Vasa ve İsveç''in birleşmesi","1900''lü yıllar: refah devletinin oluşumu","II. Dünya Savaşı''nda İsveç''ün tarafsızlığı","1995 AB üyeliği"]},{"type":"h2","text":"Refah, haklar ve günlük yaşam"},{"type":"ol","items":["Föräldraförsäkring — ebeveyn izni sistemi","Arbetslöshetsförsäkring — işsizlik sigortası","Jämställdhet — toplumsal cinsiyet eşitliği","Allemansrätten — herkesin hakkı (doğa erişimi)","Lagarna i vardagen — günlük hayattaki temel yasalar"]},{"type":"h2","text":"Nasıl çalışmalısınız?"},{"type":"p","text":"Her konuyu önce Türkçe özetle kavrayın, ardından İsveççe sorularla test edin. MedborgarskapTR''de 13 bölüm bu temaları kapsar; demokrasi ve tarih bölümleri ücretsizdir."},{"type":"callout","text":"Soru dağılımı sınavdan sınava değişebilir. Tüm 13 bölümü çalışmak en güvenli hazırlık stratejisidir."}]'::jsonb,
 ARRAY['sverige-i-fokus','2026-kurallari'],
 'published', false, '2026-06-12T00:00:00Z');
