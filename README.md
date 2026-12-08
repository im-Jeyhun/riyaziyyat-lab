# Riyaziyyat Lab

Azərbaycan dilində, mobil uyğun, framework-siz HTML/CSS/JavaScript tədris tətbiqi. Backend, database, API key və paket quraşdırması tələb olunmur.

## İşə salmaq
ZIP-i aç. `index.html` faylını brauzerdə aç və ya VS Code Live Server istifadə et. Alternativ: `python -m http.server 8000` və `http://localhost:8000`. İnternet bağlantısı olmadan da əsas funksiyalar işləyir. HTTP(S) üzərindən service worker ilk ziyarətdən sonra əsas tətbiqi keşləyir; materiallar açıldıqca keşlənir. Brauzerdə fayl rejimində localStorage imkanları brauzerdən asılıdır.

## GitHub Pages — pulsuz yayım
1. GitHub-da yeni **public** repository yarat (məsələn, `riyaziyyat-lab`).
2. ZIP-i aç və bütün faylları repository-nin kökünə yerləşdir (index.html birbaşa kökdə olsun, `.nojekyll` daxil).
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → main / (root) → Save.
4. Pages bölməsində verilən linki paylaş. Rəsmi sənəd: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

**Məxfilik:** müəllim və tələbələrin göründüyü lövhə şəkilləri, mətnlər və mühazirələr daxildir. Public repository və Pages hamıya açıqdır; yayımdan əvvəl icazə al və ya həmin materialları çıxar/anonimləşdir. Sadəcə material qeydini silmək faylın özünü silmir: `materials/` qovluğundan da sil. İcazəsiz mənbələri public etmə. Redaktə paneli giriş/parol sistemi deyil və dəyişikliklər yalnız həmin brauzerdədir.

## Məzmunu artırmaq
- Tətbiqdə ⚙ Redaktə → Dərslər / Məsələlər / Testlər / Materiallar → + Yeni. Hər mövcud elementi də dəyişmək və silmək olar.
- Məzmun `content.js`-dədir, dizayn və funksionallıqdan ayrıdır. Dərsin `id`-si sabit saxlanmalıdır (irəliləyiş və əlaqələr üçün).
- Materialı 1 MB-a qədər PDF/şəkil olaraq paneldən əlavə etmək və ya faylı `materials/` qovluğuna qoyub nisbi ünvanını (məsələn `materials/muhazire-31.pdf`) yazmaq olar. Daha böyük fayllar üçün qovluq üsulu. Brauzer yaddaşına limit tətbiq oluna bilər; müntəzəm ehtiyat nüsxə götür.
- Dərsin `refs` sahəsinə materialın ID-sini əlavə et (paneldə materialın yanında göstərilir); sual və testdə uyğun dərsi seç. Nəzəri kollokvium siyahıları `content.js`-də `theory` massivindədir.
- Bütün istifadəçilərə dəyişikliklərin çatması: `content.js ixrac et` → layihənin kökündəki `content.js` faylını əvəz et → yeni material fayllarını da commit/push et. Redaktə etdiyin brauzerdə köhnə yerli qaralamanı təmizləmək üçün əvvəl ehtiyat nüsxə al, sonra yenilənmiş saytın `İlkin məzmunu bərpa et` düyməsini istifadə et.
- JSON idxal/ixrac tam məzmun ehtiyat nüsxəsidir; brauzerə yeni mənbə faylı əlavə etmək onun mövzularını avtomatik təhlil etmir. Dərsləri əl ilə yazmaq və ya yeni materiallarla birlikdə AI-yə `content.js` göndərib məzmunu genişləndirmək olar.

## Struktur
```
index.html      səhifə
styles.css      dizayn, mobil və tünd rejim
app.js          dərslər, məsələlər, test, qrafik, kitabxana, redaktor
content.js      məzmun bazası
materials/      31 şəkil, 6 PDF (3 Word sənədi PDF-ə çevrilib)
manifest.json   ana ekrana əlavə etmə dəstəyi
sw.js           şəbəkə olduqda yenilə; offline keş
```

## Məhdudiyyətlər
- İlkin versiyada 26 dərs, 49 həlli verilmiş məsələ, 26 test, 37 mənbə var. İki kollokvium nəzəri siyahısı və 35 suallıq kollokviumun 16–35-ci praktiki hissəsi daxil edilib. Rus dilində tapşırıqların təkrarları digər məsələ qruplarında da var. Arxivdəki bütün fotolar kitabxanada saxlanılıb, lakin hər fotodakı bütün məsələlər ayrıca transkripsiya edilməyib.
- İzah və testlər materiallardakı mövzulara əsaslanan tədris əlavələridir; orijinal mühazirələrin tam surəti deyil. Ümumi həllər uyğun təyin oblastlarında nəzərdə tutulur.
- Lokal yaddaşda irəliləyiş və dəyişikliklər cihaz/brauzer üzrə ayrıdır, server sinxronizasiyası yoxdur. Backup funksiyası mövcuddur. Pulsuz statik hostinq kifayətdir.
- Brauzer testi: desktop/mobil render, dərs, məsələ həllinin açılması, test, qrafik, material dialogu, redaktə və ixrac yoxlanıb. Bu mühitdə URL naviqasiyası məhdud olduğu üçün inline brauzer testi və yaddaş simulyasiyası istifadə edilib; real hostinqdə PWA/offline və cihaz üzrə yaddaş davranışı ayrıca yoxlanmalıdır.

## v2.0 — sıfırdan başlayanlar üçün
42 dərs, 81 məsələ, 58 test, 37 istinad. 16 yeni dərs müəllim materiallarına hazırlıq üçün ayrıca əlavə olunub (8 riyazi baza, 4 funksiya, 4 limit). Əvvəlki 26 dərsin girişləri sadələşdirilib, orijinal istinad və kollokviumlar saxlanıb. Dərs içində kiçik testlər, funksiya maşını, qrafik, limit sürgüsü və vizual nümunələr mövcuddur.
Mövcud GitHub repository-də yalnız `index.html`, `styles.css`, `app.js`, `content.js`, `sw.js` fayllarını əvəz etmək kifayətdir. Material qovluğu və digər fayllar dəyişməyib. Köhnə şəxsi irəliləyiş ID-lər sabit qaldığı üçün saxlanılır. v1 yerli qaralamaları yeni ID-lərlə birləşdirilir; köhnə yerli redaktələr üstün tutulur və silinmiş standart elementlər bərpa oluna bilər. Yeni sadələşdirilmiş mətnləri tam görmək üçün yerli qaralamanın ehtiyat nüsxəsini alıb redaktorda ilkin məzmunu bərpa et. Bu hələ də statik tətbiqdir: admin autentifikasiyası və mərkəzi sinxronizasiya yoxdur.

## v3 — Müəllim rejimi
Mövcud faylları əvəz edin, lecture-source qovluğunu da yükləyin. Menyudan Müəllim · 1.1 seçin. lecture.js məzmun bazasıdır; lecture-ui.js təqdimat məntiqidir. Orijinal səhifələr kitabın çap səhifələridir (PDF-də +1). Özünü yoxlama sualları mənbəyə əsasən hazırlanıb, orijinal kitab sualları deyil. Analitik formalar kitabın nümunələri ilə məhdudlaşdırılıb. Kitabın paylaşılmasına icazəni yoxlayın.

## v4.0 — geniş mühazirə
17 mövzu, hər mövzu üçün geniş mənbə əsaslı izah, mərhələli həll və müstəqil çalışmalar. Rusdilli mənbənin müvafiq hissəsinin kəsimi və bütöv səhifəsi; yanaşı müqayisə rejimi. Tərcümə məna əsaslıdır, əlavə izah/həll və çalışmalar ayrıca göstərilir. Dərs məzmunu `lecture-expanded.js` faylındadır. GitHub Pages üçün ZIP içindəki faylları repository-nin ana qovluğuna çıxarın, mövcud materials qovluğunu silməyin. Kitab görüntülərinin ictimai paylaşımı üçün icazə məsələsini yoxlayın.
