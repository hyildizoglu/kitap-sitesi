# Proje Adı : Kitaplığım

# Proje Bağlantıları 

-  **Site linki** : https://hyildizoglu.github.io/kitap-sitesi/
- **Github repo linki** : https://github.com/hyildizoglu/kitap-sitesi

# Proje Sahibi

Hayriyenur Yıldızoğlu -231401031

# Projenin yapılış amacı

- - Okuduğum kitapların listesini tutmak ve bunları istediğim zaman görüntüleyebilmek, ayrıca favori kitaplarımı da bir listeye ekleyip istediğim zaman listeden bakabilmek için, işimi kolaylaştırsın diye yaptım.
- Onun haricinde bana da kitap önerileri sunan ve kitaplardaki beğendiğim cümleleri not alabileceğim sayfalar da ekledim. Günlük hayatta kullanabileceğim bir site yaptım.

## Projedeki sayfaların açıklamaları

- **Ana Sayfa (index.html):** Siteye girince açılan ilk sayfa, içinde sitenin ne işe yaradığını açıklayan yazı , üye olmak/giriş yapmak icin butonlar ve sitenin özelliklerinin yazdığı ( kitap asistanı, Favoriler ve Alıntılar) kartlar bulunuyor.
- **Okuduklarım (kitaplarim.html):** Sitenin en önemli sayfası, kitap asistanı sayesinde yazdığımız kitabın adı ile internette arama yapıp bize sonuçlar getiriyor. Bu sonuçlarda kitap adı, kitap resmi ve yazarı yazıyor. Aradığımızı seçtikten sonra düzeltme yapmak için bir form açılıyor; kitabın adında, yazarında, tarihinde, konusunda ve özetinde değişiklik yapabiliriz. Sonra kaydet deyip okuduklarım sayfasına ekliyoruz.
- **Favoriler (favoriler.html):**  Okuduklarım sayfasında favoriler olarak ekleyebileceğimiz buton var ona ekledikten sonra ayrı bir sayfada sevdiğimiz kitapları tutabiliyoruz.
- **Keşfet (kesfet.html):** 7 tür ekledim , bu türlerden birisini seçip yüzlerce kitabı görebiliyorum. Eğer beğendiğim olursa karttaki butona basarak okuduklarım sayfasına yönlendiriyor. Orda da kitabın okuduklarım sayfasında belirttiğim özellikleri değiştirip ekleyebiliyoruz.
- **Alıntılar (alintilar.html):** Okuduğum kitapta hoşuma giden cümleleri alıntı şeklinde not edebileceğim bir sayfa , kitabın adı ve istersek sayfa numarası ile tutuluyor.
- **Kayıt Ol (kayit.html):** E-posta, kullanıcı adı ve şifre ile üye olunuyor , yanlış veya eksik veri kullanılırsa hata yazısı çıkar ve aynı kullanıcı adı ikinci kez kullanılamıyor.
- **Giriş Yap (giris.html):** kullanıcı adı ve şifre ile giriş yapılıyor.
- Bütün sayfalarda üst menu de telefonda acılan ☰ menu ve gece/gunduz teması bulunuyor.

## Hangi şart nerede?

### HTML
- **Ortak menü (index.html, 13. satır):** Bütün sayfalarda aynı menü var bunun sayesinde sayfalar arasında geçiş var.
- **Anlamlı etiketler (index.html, 12, 27, 28, 40 ve 57. satırlar):** Sayfanın bölümlerini header, main, section, article ve footer etiketleriyle ayırdım.
- **Viewport (index.html, 6. satır):** Sitenin telefon ekranına uygun boyutta açılmasını sağlıyor.
- **Form ve doğrulama özellikleri (kayit.html, 35-49. satırlar):** Kayıt formunda required, minlength ve type="email" gibi özellikler kullandım.
- **Resimlerin alt yazısı (js/kitaplarim.js, 18. satır):** Her kapak resmine kitabın adını içeren bir açıklama ekleniyor.

### CSS
- **Değişkenler (css/style.css, 1. satır):** Sitenin renklerini :root içinde tuttum, bir rengi tek yerden değiştirebiliyorum.
- **Flexbox (css/style.css, 44. satır):** Menüdeki logo, düğmeler ve linkler yan yana dursun diye kullandım.
- **Grid (css/style.css, 121. satır):** Ana sayfadaki tanıtım kartlarını üç sütun halinde dizmek için kullandım.
- **Tablet görünümü (css/style.css, 465. satır):** Ekran 900 pikselden küçük olunca kartlar iki sütuna iniyor.
- **Telefon görünümü (css/style.css, 472. satır):** Ekran 600 pikselden küçük olunca kartlar tek sütun oluyor.
- **Mobil menü (css/style.css, 477-494. satırlar ve js/main.js, 5. satır):** Telefonda menü gizleniyor, ☰ düğmesine basınca açılıp kapanıyor.
- **Hover ve focus (css/style.css, 69-70. satırlar):** Menü linkinin üzerine gelince veya klavyeyle seçince rengi değişiyor.
- **Geçiş (css/style.css, 66. satır):** Menü linklerinin rengi birden değil, yavaşça değişiyor.
- **Animasyon (css/style.css, 381. satır):** Keşfet sayfasında kapak resmi gelene kadar yerindeki kutunun rengi yavaşça değişiyor.

### JavaScript
- **click olayı (js/main.js, 5. satır):** Menü düğmesine basılınca menüyü açıp kapatıyor.
- **submit olayı (js/asistan.js, 49. satır):** Arama formu gönderilince kitap aramasını başlatıyor.
- **input olayı (js/kitaplarim.js, 127. satır):** Arama kutusuna her harf yazıldığında liste yenileniyor.
- **Diziden eleman oluşturma (js/kesfet.js, 130-137. satırlar):** Kitap türleri bir dizide duruyor, her tür için createElement ile bir düğme oluşturuluyor.
- **Arama ve filtreleme (js/kitaplarim.js, 95-102. satırlar):** filter ile yalnızca aranan kelimeye uyan kitaplar gösteriliyor.
- **classList (js/main.js, 6. satır):** Menüye "acik" sınıfını ekleyip çıkararak menüyü açıp kapatıyorum.
- **fetch ve async/await (js/asistan.js, 7-9. satırlar):** Kitap bilgilerini internetten getiriyor.
- **Yükleniyor yazısı (js/asistan.js, 52. satır):** Sonuçlar gelene kadar ekranda "Aranıyor..." yazıyor.
- **Hata yazısı (js/asistan.js, 66-68. satırlar):** İnternet yoksa veya bir sorun çıkarsa kullanıcıya haber veriyor.
- **localStorage (js/kitaplarim.js, 6 ve 24. satırlar):** Kitaplar tarayıcıya kaydediliyor, sayfa yenilenince kaybolmuyor.
- **Form kontrolü (js/uyelik.js, 38-81. satırlar):** preventDefault ile formun hemen gönderilmesini durdurup bilgileri kontrol ediyorum, hata varsa kutunun altında yazıyor.
- **Başarı mesajı (js/uyelik.js, 85. satır):** Kayıt başarılı olunca "Kayıt tamam" yazısı çıkıyor.

### Güvenlik
- **textContent kullanımı (js/alintilar.js, 30. satır):** Kullanıcının yazdığı metin sayfaya düz yazı olarak ekleniyor, içine kod yazılsa bile çalışmıyor.
- **API anahtarı:** Kullandığım servisler anahtar istemediği için depoda gizli bir bilgi bulunmuyor.

# Kullandığım Api'ler 

- **Open Library (https://openlibrary.org):** Kitapları  aramak, Keşfet sayfasında kitap önerileri almak  ve kapak resimlerini getirmek amacıyla  kullandım.
- **Türkçe Vikipedi (https://tr.wikipedia.org):** Seçtiğim kitabın özetini getirmek için kullandım.

İkisi de ücretsiz ve API anahtarı istemiyor. Bazen eksik veya yanlış bilgi gelebilir diye her türlü kaydetmeden önce düzeltme ekranı geliyor.

# Yapay Zeka Kullanımı

- Projeyi planladım , yapmak istediklerimi oluşturdum. Yapay zekayı kullanarak projeyi hangi sırayla yapmam lazım onun planını yani yol haritasını oluşturdum.

- Logo yapımında yapay zekayı kullandım hazır bir logo almamak için hem yapay zekadan yardım aldım hemde nasıl yapılacağını öğrenmiş oldum.
 
- README dosyasında nasıl doğru kullanımlarla ( kalın harf , madde işareti, başlık, resim nasıl eklenir 
 gibi ) yazacağımı yardım aldım.

- Apileri nasıl entegre edeceğimi ondan öğrendim o gösterdi bende yaptım.

- Githubta nasıl projeyi canlıya alırım diye yardım istedim yol gösterdi bende yaptım.

- Yanlış yazdığım kodlar varsa , yada yazıpta yapamadığım css temaları , renkler yapay zekadan yardım aldım. En çok zorlandığım ve yardımla öğrendiğim yerler:

- **API'den bilgi alma (js/asistan.js, 7. satır):** Yazılan kitap adını Open Library'ye gönderip gelen sonuçları almayı öğrendim. İnternetten cevap hemen gelmediği için async/await kullanmak gerekiyormuş.
- **Hata durumları (js/asistan.js, 54-68. satırlar):** İnternet kesilirse site bozulmasın diye try/catch kullandım. Bir sorun olunca kullanıcıya mesaj gösteriliyor.
- **Kitap özetini getirme (js/asistan.js, 80. satır):** Özet, Türkçe Vikipedi'den ayrı bir istekle geliyor. Özet bulunamazsa kutu boş kalıyor ve elle yazılabiliyor.
- **Kapak resmini kaydetme (js/asistan.js, 105. satır):** Kapaklar her seferinde internetten geldiği için geç yükleniyordu. Kitap eklenirken resmi indirip tarayıcıda saklayarak bunu çözdük.
- **Daha fazla göster düğmesi (js/kesfet.js, 75. satır):** Keşfet'te az kitap çıkıyordu. Düğmeye basınca sıradaki 12 kitap getirilip listenin altına ekleniyor.
- **Hızlı tür değiştirme (js/kesfet.js, 85-88. satırlar):** Bir tür yüklenirken başka türe basılırsa eski sonuçlar gösterilmiyor. Bunun için her isteğe bir numara verdik.
- **Favoriler sayfası (js/kitaplarim.js, 95-97. satırlar):** Okuduklarım ve Favoriler aynı JavaScript dosyasını kullanıyor. Favoriler sayfasında yalnızca yıldızlı kitaplar seçiliyor.
- **Şifreyi karıştırma (js/uyelik.js, 22. satır):** Şifre açık şekilde saklanmasın diye SHA-256 ile karışık bir yazıya çevriliyor. Girişte yazılan şifre de aynı şekilde çevrilip karşılaştırılıyor.
- **Karanlık mod (css/style.css, 11. satır ve js/main.js, 27. satır):** Renkler değişkenlerde olduğu için tek bir sınıfla bütün site koyu renge geçiyor. Seçim kaydedildiği için sayfa yenilenince değişmiyor.
- **Telefon görünümü (css/style.css, 472. satır):** Küçük ekranda menü ☰ düğmesinin arkasına gizleniyor, kartlar da tek sütun oluyor.

## Ekran görüntüleri

![Ana sayfa](img/ekran-anasayfa.png)

![Okuduklarım sayfası](img/ekran-okuduklarim.png)

![Favoriler sayfası](img/ekran-favoriler.png)

![Keşfet sayfası](img/ekran-kesfet.png)

![Alıntılar sayfası](img/ekran-alintilar.png)

<img src="img/ekran-telefon.jpeg" alt="Telefonda açık menü" width="300">