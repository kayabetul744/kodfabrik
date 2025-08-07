// PHP Course Data - 100 Interactive Questions
const phpCourseData = {
    // Bölüm 1: Temel Kavramlar (Doğru/Yanlış - 25 Soru)
    chapter1: {
        title: "Bölüm 1: Temel Kavramlar",
        type: "true-false",
        questions: [
            {
                id: 1,
                question: "PHP bir sunucu tarafı (server-side) programlama dilidir.",
                answer: true,
                explanation: "Doğru! PHP sunucuda çalışan bir betik dilidir ve istemci tarafına HTML gönderir."
            },
            {
                id: 2,
                question: "PHP'de değişken tanımlarken mutlaka veri tipini belirtmek gerekir.",
                answer: false,
                explanation: "Yanlış! PHP zayıf tiplemeli bir dildir. Değişkenin tipi atanan değere göre otomatik belirlenir."
            },
            {
                id: 3,
                question: "PHP'de echo komutu ekrana çıktı vermek için kullanılır.",
                answer: true,
                explanation: "Doğru! echo ve print PHP'de çıktı vermek için kullanılan temel yapılardır."
            },
            {
                id: 4,
                question: "PHP'de değişken isimleri $ işareti ile başlamalıdır.",
                answer: true,
                explanation: "Doğru! PHP'de tüm değişkenler $ işareti ile başlar: $degisken şeklinde."
            },
            {
                id: 5,
                question: "PHP'de string değerler hem tek tırnak (') hem de çift tırnak (\") ile tanımlanabilir.",
                answer: true,
                explanation: "Doğru! PHP'de 'merhaba' ve \"merhaba\" aynı anlama gelir ancçak çift tırnak içinde değişkenler çözümlenir."
            },
            {
                id: 6,
                question: "PHP'de noktalı virgül (;) kullanımı isteğe bağlıdır.",
                answer: false,
                explanation: "Yanlış! PHP'de her ifade sonunda noktalı virgül kullanmak zorunludur (son ifade hariç)."
            },
            {
                id: 7,
                question: "PHP'de // işareti yorum satırı yazmak için kullanılır.",
                answer: true,
                explanation: "Doğru! // tek satır yorum için, /* */ ise çok satırlı yorumlar için kullanılır."
            },
            {
                id: 8,
                question: "PHP'de bir değişkenin değerini değiştirmek mümkün değildir.",
                answer: false,
                explanation: "Yanlış! PHP'de değişkenlerin değerleri istediğiniz zaman değiştirilebilir."
            },
            {
                id: 9,
                question: "PHP'de (int) ifadesi değişkenleri tamsayıya çevirmek için kullanılır.",
                answer: true,
                explanation: "Doğru! (int)$degisken şeklinde kullanılır veya intval() fonksiyonu da kullanılabilir."
            },
            {
                id: 10,
                question: "PHP'de büyük/küçük harf farkı yoktur.",
                answer: false,
                explanation: "Yanlış! PHP'de değişken isimleri büyük/küçük harfe duyarlıdır. $Ad ve $ad farklı değişkenlerdir."
            },
            {
                id: 11,
                question: "PHP'de $_POST dizisi form verilerini almak için kullanılır.",
                answer: true,
                explanation: "Doğru! POST metoduyla gönderilen form verileri $_POST dizisinde saklanır."
            },
            {
                id: 12,
                question: "PHP'de strlen() fonksiyonu bir string'in uzunluğunu verir.",
                answer: true,
                explanation: "Doğru! strlen('merhaba') sonucu 7 verir çünkü 'merhaba' kelimesi 7 harflidir."
            },
            {
                id: 13,
                question: "PHP'de == operatörü değer atama için kullanılır.",
                answer: false,
                explanation: "Yanlış! == karşılaştırma operatörüdür. Değer atama için = kullanılır."
            },
            {
                id: 14,
                question: "PHP'de true ve false boolean değerleridir.",
                answer: true,
                explanation: "Doğru! true ve false PHP'nin boolean (mantıksal) değerleridir."
            },
            {
                id: 15,
                question: "PHP'de string değerler değiştirilebilir (mutable) dir.",
                answer: false,
                explanation: "Yanlış! PHP'de string değerler değiştirilemez (immutable) dir. Yeni string oluşturabilirsiniz."
            },
            {
                id: 16,
                question: "PHP'de gettype() fonksiyonu bir değişkenin tipini gösterir.",
                answer: true,
                explanation: "Doğru! gettype($degisken) şeklinde kullanılır ve değişken tipini döndürür."
            },
            {
                id: 17,
                question: "PHP'de NULL değeri 'hiçbir şey' anlamına gelir.",
                answer: true,
                explanation: "Doğru! NULL, PHP'de 'değer yok' anlamına gelen özel bir değerdir."
            },
            {
                id: 18,
                question: "PHP'de float tipi sadece pozitif sayıları tutabilir.",
                answer: false,
                explanation: "Yanlış! Float tipi hem pozitif hem negatif ondalıklı sayıları tutabilir."
            },
            {
                id: 19,
                question: "PHP'de ** operatörü üs alma işlemi yapar.",
                answer: true,
                explanation: "Doğru! 2**3 ifadesi 2'nin 3. kuvvetini (8) hesaplar."
            },
            {
                id: 20,
                question: "PHP'de / operatörü tam bölme işlemi yapar.",
                answer: false,
                explanation: "Yanlış! / operatörü normal bölme yapar. Tam bölme için intdiv() fonksiyonu kullanılır."
            },
            {
                id: 21,
                question: "PHP'de % operatörü mod (kalan) bulma işlemi yapar.",
                answer: true,
                explanation: "Doğru! 7%3 sonucu 1'dir çünkü 7'yi 3'e böldüğümüzde kalan 1'dir."
            },
            {
                id: 22,
                question: "PHP'de bir değişkene aynı anda birden fazla değer atanabilir.",
                answer: true,
                explanation: "Doğru! list($a, $b) = [1, 2]; şeklinde çoklu atama yapılabilir."
            },
            {
                id: 23,
                question: "PHP'de escape karakterleri \\n, \\t gibi özel karakterleri temsil eder.",
                answer: true,
                explanation: "Doğru! \\n yeni satır, \\t tab karakterini temsil eder."
            },
            {
                id: 24,
                question: "PHP'de global değişkenler fonksiyon içinde otomatik olarak erişilebilir.",
                answer: false,
                explanation: "Yanlış! Global değişkenlere fonksiyon içinde erişmek için global anahtar kelimesi gerekir."
            },
            {
                id: 25,
                question: "PHP'de çift tırnak içinde değişkenler doğrudan yazdırılabilir.",
                answer: true,
                explanation: "Doğru! \"Merhaba $isim\" şeklinde string içinde değişken kullanılabilir."
            }
        ]
    },

    // Bölüm 2: Kod Blokları (Sürükle & Bırak - 25 Soru)
    chapter2: {
        title: "Bölüm 2: Kod Blokları",
        type: "drag-drop",
        questions: [
            {
                id: 26,
                question: "Kullanıcıdan yaş bilgisi alıp ekrana yazdıran programı oluşturun:",
                blocks: [
                    "$yas = $_POST['yas'];",
                    "echo 'Yaşınız: ' . $yas;",
                    "<!-- Yaş bilgisi alma formu -->"
                ],
                correctOrder: [2, 0, 1],
                explanation: "Önce HTML formu, sonra POST verisini alma, son olarak echo ile ekrana yazdırma yapılır."
            },
            {
                id: 27,
                question: "İki sayıyı toplayan programı doğru sıraya dizin:",
                blocks: [
                    "$sonuc = $sayi1 + $sayi2;",
                    "$sayi1 = 10;",
                    "echo 'Toplam: ' . $sonuc;",
                    "$sayi2 = 5;"
                ],
                correctOrder: [1, 3, 0, 2],
                explanation: "Önce değişkenler tanımlanır, sonra işlem yapılır, en son sonuç yazdırılır."
            },
            {
                id: 28,
                question: "String birleştirme işlemini doğru sıraya koyun:",
                blocks: [
                    "$ad = 'Ahmet';",
                    "$tam_isim = $ad . ' ' . $soyad;",
                    "$soyad = 'Yılmaz';",
                    "echo $tam_isim;"
                ],
                correctOrder: [0, 2, 1, 3],
                explanation: "Önce değişkenler tanımlanır, sonra birleştirilir, en son yazdırılır."
            },
            {
                id: 29,
                question: "Sayıyı karesi ile çarpan programı oluşturun:",
                blocks: [
                    "echo 'Sonuç: ' . $sonuc;",
                    "$sayi = 4;",
                    "$sonuc = $sayi * $sayi;"
                ],
                correctOrder: [1, 2, 0],
                explanation: "Önce sayı tanımlanır, sonra kare hesaplanır, en son yazdırılır."
            },
            {
                id: 30,
                question: "Kullanıcıdan iki sayı alıp çarpan programı düzenleyin:",
                blocks: [
                    "$carpim = $sayi1 * $sayi2;",
                    "$sayi1 = $_GET['sayi1'];",
                    "$sayi2 = $_GET['sayi2'];",
                    "echo 'Çarpım: ' . $carpim;"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "Önce iki sayı alınır, sonra çarpma işlemi yapılır, en son yazdırılır."
            },
            {
                id: 31,
                question: "Bir sayının çift mi tek mi olduğunu kontrol eden kod:",
                blocks: [
                    "if ($sayi % 2 == 0) {",
                    "    echo 'Çift sayı';",
                    "$sayi = 6;",
                    "} else {",
                    "    echo 'Tek sayı';",
                    "}"
                ],
                correctOrder: [2, 0, 1, 3, 4, 5],
                explanation: "Önce sayı tanımlanır, sonra mod kontrolü yapılır, koşula göre çıktı verilir."
            },
            {
                id: 32,
                question: "1'den 5'e kadar sayıları yazdıran döngü:",
                blocks: [
                    "for ($i = 1; $i <= 5; $i++) {",
                    "    echo $i . '<br>';",
                    "}"
                ],
                correctOrder: [0, 1, 2],
                explanation: "For döngüsü önce yazılır, sonra döngü gövdesi yazılır."
            },
            {
                id: 33,
                question: "Dizi oluşturup elemanları yazdıran program:",
                blocks: [
                    "foreach ($meyveler as $meyve) {",
                    "$meyveler = ['elma', 'armut', 'muz'];",
                    "    echo $meyve . '<br>';",
                    "}"
                ],
                correctOrder: [1, 0, 2, 3],
                explanation: "Önce dizi tanımlanır, sonra foreach ile elemanlar yazdırılır."
            },
            {
                id: 34,
                question: "Basit hesap makinesi programı:",
                blocks: [
                    "$sonuc = $sayi1 + $sayi2;",
                    "$sayi1 = (float)$_POST['sayi1'];",
                    "$sayi2 = (float)$_POST['sayi2'];",
                    "echo 'Toplam: ' . $sonuc;"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "Önce sayılar alınır ve float'a çevrilir, sonra toplama yapılır."
            },
            {
                id: 35,
                question: "Yaş kontrolü yapan program:",
                blocks: [
                    "} else {",
                    "$yas = (int)$_POST['yas'];",
                    "if ($yas >= 18) {",
                    "    echo 'Reşitsiniz';",
                    "    echo 'Reşit değilsiniz';",
                    "}"
                ],
                correctOrder: [1, 2, 3, 0, 4, 5],
                explanation: "Önce yaş alınır, sonra if-else kontrolü yapılır."
            },
            {
                id: 36,
                question: "String'i büyük harfe çeviren program:",
                blocks: [
                    "$buyuk_metin = strtoupper($metin);",
                    "$metin = 'merhaba dünya';",
                    "echo $buyuk_metin;"
                ],
                correctOrder: [1, 0, 2],
                explanation: "Önce string tanımlanır, sonra strtoupper() ile büyük harfe çevrilir."
            },
            {
                id: 37,
                question: "Fonksiyon tanımlama ve çağırma:",
                blocks: [
                    "function selamla() {",
                    "selamla();",
                    "    echo 'Merhaba!';",
                    "}"
                ],
                correctOrder: [0, 2, 3, 1],
                explanation: "Önce fonksiyon tanımlanır, sonra çağrılır."
            },
            {
                id: 38,
                question: "While döngüsü ile sayaç:",
                blocks: [
                    "$sayac = 0;",
                    "    $sayac++;",
                    "while ($sayac < 3) {",
                    "    echo $sayac . '<br>';",
                    "}"
                ],
                correctOrder: [0, 2, 3, 1, 4],
                explanation: "Önce sayaç tanımlanır, while koşulu yazılır, döngü gövdesinde işlemler yapılır."
            },
            {
                id: 39,
                question: "Associative array oluşturup değer yazdırma:",
                blocks: [
                    "$kisi = ['ad' => 'Ali', 'yas' => 25];",
                    "echo $kisi['ad'];"
                ],
                correctOrder: [0, 1],
                explanation: "Önce dizi tanımlanır, sonra anahtar ile değer alınır."
            },
            {
                id: 40,
                question: "Try-catch hata yakalama:",
                blocks: [
                    "try {",
                    "    $sayi = (int)$_GET['sayi'];",
                    "} catch (Exception $e) {",
                    "    echo 'Geçersiz sayı!';",
                    "}"
                ],
                correctOrder: [0, 1, 2, 3, 4],
                explanation: "Try bloğunda riskli kod, catch bloğunda hata durumu ele alınır."
            },
            {
                id: 41,
                question: "Diziye eleman ekleme:",
                blocks: [
                    "$numbers = [];",
                    "array_push($numbers, 10);",
                    "print_r($numbers);"
                ],
                correctOrder: [0, 1, 2],
                explanation: "Önce boş dizi oluşturulur, array_push ile eleman eklenir, yazdırılır."
            },
            {
                id: 42,
                question: "String'i diziye çevirme:",
                blocks: [
                    "$kelime = 'php';",
                    "$harfler = str_split($kelime);",
                    "print_r($harfler);"
                ],
                correctOrder: [0, 1, 2],
                explanation: "String tanımlanır, str_split() ile diziye çevrilir, yazdırılır."
            },
            {
                id: 43,
                question: "Çoklu değişken atama:",
                blocks: [
                    "list($a, $b, $c) = [1, 2, 3];",
                    "echo \"$a $b $c\";"
                ],
                correctOrder: [0, 1],
                explanation: "Çoklu atama yapılır, sonra değerler yazdırılır."
            },
            {
                id: 44,
                question: "Boolean değerler ile koşul:",
                blocks: [
                    "$aktif = true;",
                    "if ($aktif) {",
                    "    echo 'Sistem aktif';",
                    "}"
                ],
                correctOrder: [0, 1, 2, 3],
                explanation: "Boolean değişken tanımlanır, if ile kontrol edilir."
            },
            {
                id: 45,
                question: "Random sayı üretme:",
                blocks: [
                    "$sayi = rand(1, 10);",
                    "echo $sayi;"
                ],
                correctOrder: [0, 1],
                explanation: "rand() fonksiyonu ile rastgele sayı üretilir, yazdırılır."
            },
            {
                id: 46,
                question: "String parçalama işlemi:",
                blocks: [
                    "$kelime = 'programlama';",
                    "$parca = substr($kelime, 0, 7);",
                    "echo $parca;"
                ],
                correctOrder: [0, 1, 2],
                explanation: "String tanımlanır, substr() ile parça alınır, yazdırılır."
            },
            {
                id: 47,
                question: "Array_map kullanımı:",
                blocks: [
                    "$sayilar = [1, 2, 3, 4];",
                    "$kareler = array_map(function($x) { return $x**2; }, $sayilar);",
                    "print_r($kareler);"
                ],
                correctOrder: [0, 1, 2],
                explanation: "Önce dizi tanımlanır, array_map ile yeni dizi oluşturulur."
            },
            {
                id: 48,
                question: "Foreach ile dizi döngüsü:",
                blocks: [
                    "$meyveler = ['elma', 'muz'];",
                    "foreach ($meyveler as $index => $meyve) {",
                    "    echo \"$index: $meyve<br>\";",
                    "}"
                ],
                correctOrder: [0, 1, 2, 3],
                explanation: "Dizi tanımlanır, foreach ile index ve değer alınır."
            },
            {
                id: 49,
                question: "implode ile string birleştirme:",
                blocks: [
                    "$kelimeler = ['PHP', 'eğlenceli', 'bir', 'dil'];",
                    "$cumle = implode(' ', $kelimeler);",
                    "echo $cumle;"
                ],
                correctOrder: [0, 1, 2],
                explanation: "Dizi tanımlanır, implode ile birleştirilir, yazdırılır."
            },
            {
                id: 50,
                question: "Kullanıcı girişi ile hesaplama:",
                blocks: [
                    "$not1 = (float)$_POST['not1'];",
                    "$not2 = (float)$_POST['not2'];",
                    "$ortalama = ($not1 + $not2) / 2;",
                    "echo 'Ortalama: ' . $ortalama;"
                ],
                correctOrder: [0, 1, 2, 3],
                explanation: "İki not alınır, ortalama hesaplanır, sonuç yazdırılır."
            }
        ]
    },

    // Bölüm 3: Seçenekler (Çoktan Seçmeli - 25 Soru)
    chapter3: {
        title: "Bölüm 3: Seçenekler",
        type: "multiple-choice",
        questions: [
            {
                id: 51,
                question: "Aşağıdakilerden hangisi PHP'de geçerli bir değişken ismidir?",
                choices: [
                    "$2sayi",
                    "$_sayi",
                    "$sa-yi",
                    "$function"
                ],
                correct: 1,
                explanation: "$_sayi geçerlidir. Değişken isimleri $ ile başlamalı, alt çizgi içerebilir ama sayı ile başlayamaz ve anahtar kelime olamaz."
            },
            {
                id: 52,
                question: "gettype(3.14) komutunun çıktısı nedir?",
                choices: [
                    "integer",
                    "double",
                    "string",
                    "float"
                ],
                correct: 1,
                explanation: "PHP'de ondalıklı sayılar 'double' tipindedir (float ile aynıdır)."
            },
            {
                id: 53,
                question: "strlen('PHP') komutunun sonucu nedir?",
                choices: [
                    "2",
                    "3", 
                    "4",
                    "Hata verir"
                ],
                correct: 1,
                explanation: "PHP kelimesi P-H-P olmak üzere 3 harflidir."
            },
            {
                id: 54,
                question: "Aşağıdakilerden hangisi PHP'de yorum satırı yazmak için kullanılır?",
                choices: [
                    "// Bu bir yorum",
                    "/* Bu bir yorum */",
                    "# Bu bir yorum",
                    "Hepsi"
                ],
                correct: 3,
                explanation: "PHP'de //, /* */ ve # yorum yazmak için kullanılabilir."
            },
            {
                id: 55,
                question: "$x = 10; $y = 3; echo (int)($x / $y); komutunun çıktısı nedir?",
                choices: [
                    "3.33",
                    "3",
                    "4",
                    "1"
                ],
                correct: 1,
                explanation: "Bölme işlemi sonucu 3.33 çıkar, (int) ile tamsayıya çevrilince 3 olur."
            },
            {
                id: 56,
                question: "PHP'de string birleştirme için hangi operatör kullanılır?",
                choices: [
                    "&",
                    "+",
                    ".",
                    "*"
                ],
                correct: 2,
                explanation: ". operatörü string birleştirme için kullanılır. 'a' . 'b' = 'ab'"
            },
            {
                id: 57,
                question: "range(1, 5) fonksiyonu hangi sayıları üretir?",
                choices: [
                    "1, 2, 3, 4, 5",
                    "0, 1, 2, 3, 4",
                    "0, 1, 2, 3, 4, 5",
                    "1, 2, 3, 4"
                ],
                correct: 0,
                explanation: "range(1, 5) 1'den başlayıp 5'e kadar (5 dahil) sayılar üretir: 1,2,3,4,5"
            },
            {
                id: 58,
                question: "PHP'de dizi oluşturmak için hangi sembol kullanılır?",
                choices: [
                    "{}",
                    "()",
                    "[]",
                    "<>"
                ],
                correct: 2,
                correct: 2,
                explanation: "PHP'de diziler köşeli parantez [] veya array() ile oluşturulur."
            },
            {
                id: 59,
                question: "(string)42 komutunun sonucu nedir?",
                choices: [
                    "42",
                    "'42'",
                    "42.0",
                    "Hata verir"
                ],
                correct: 1,
                explanation: "(string)42 sayı 42'yi string '42'ye çevirir."
            },
            {
                id: 60,
                question: "PHP'de associative array (ilişkili dizi) oluşturmak için hangi sembol kullanılır?",
                choices: [
                    "[]",
                    "()",
                    "array()",
                    "Hepsi"
                ],
                correct: 3,
                explanation: "PHP'de associative array'ler [], array() veya ['anahtar' => 'değer'] şeklinde oluşturulabilir."
            },
            {
                id: 61,
                question: "strtoupper('php') komutunun sonucu nedir?",
                choices: [
                    "php",
                    "PHP",
                    "Php",
                    "pHP"
                ],
                correct: 1,
                explanation: "strtoupper() fonksiyonu string'in tüm harflerini büyük harfe çevirir."
            },
            {
                id: 62,
                question: "PHP'de dosya dahil etmek için hangi anahtar kelime kullanılır?",
                choices: [
                    "include",
                    "require",
                    "import",
                    "use"
                ],
                correct: 0,
                explanation: "PHP'de dosya dahil etmek için include veya require kullanılır."
            },
            {
                id: 63,
                question: "count([1,2,3]) komutunun sonucu nedir?",
                choices: [
                    "2",
                    "3",
                    "4",
                    "6"
                ],
                correct: 1,
                explanation: "count() fonksiyonu dizideki eleman sayısını verir."
            },
            {
                id: 64,
                question: "PHP'de fonksiyon tanımlamak için hangi anahtar kelime kullanılır?",
                choices: [
                    "function",
                    "def",
                    "func",
                    "define"
                ],
                correct: 0,
                explanation: "PHP'de fonksiyonlar 'function' anahtar kelimesi ile tanımlanır."
            },
            {
                id: 65,
                question: "bool(0) komutunun sonucu nedir?",
                choices: [
                    "true",
                    "false",
                    "0",
                    "null"
                ],
                correct: 1,
                explanation: "0 sayısı PHP'de false boolean değerine karşılık gelir."
            },
            {
                id: 66,
                question: "PHP'de 'and' operatörünün karşılığı nedir?",
                choices: [
                    "ve",
                    "&&",
                    "and",
                    "Hepsi"
                ],
                correct: 3,
                explanation: "PHP'de && ve 'and' mantıksal 've' operatörleridir."
            },
            {
                id: 67,
                question: "Aşağıdakilerden hangisi PHP'de doğru if-else yapısıdır?",
                choices: [
                    "if ($x > 5) { echo 'büyük'; } elseif ($x == 5) { echo 'eşit'; } else { echo 'küçük'; }",
                    "if ($x > 5) then echo 'büyük' elseif ($x == 5) echo 'eşit' else echo 'küçük'",
                    "if $x > 5 echo 'büyük' elseif $x == 5 echo 'eşit' else echo 'küçük'",
                    "if ($x > 5) echo 'büyük' elseif ($x == 5) echo 'eşit' else echo 'küçük'"
                ],
                correct: 0,
                explanation: "PHP'de if-else yapısı süslü parantezler {} ile yazılır."
            },
            {
                id: 68,
                question: "strpos('abc', 'b') komutunun sonucu nedir?",
                choices: [
                    "0",
                    "1",
                    "2",
                    "false"
                ],
                correct: 1,
                explanation: "strpos() fonksiyonu aranan karakterin pozisyonunu verir. 'b' karakteri 1. pozisyondadır."
            },
            {
                id: 69,
                question: "PHP'de NULL değeri neyi ifade eder?",
                choices: [
                    "Sıfır",
                    "Boş string",
                    "Hiçbir değer",
                    "False"
                ],
                correct: 2,
                explanation: "NULL, PHP'de 'hiçbir değer' anlamına gelen özel bir değerdir."
            },
            {
                id: 70,
                question: "array_slice([2,4,6,8], 1, 2) komutunun sonucu nedir?",
                choices: [
                    "[4,6]",
                    "[2,4]",
                    "[6,8]",
                    "[4,6,8]"
                ],
                correct: 0,
                explanation: "array_slice() 1. indexten başlayıp 2 eleman alır: 4 ve 6"
            },
            {
                id: 71,
                question: "PHP'de try-catch bloğu neyi yapar?",
                choices: [
                    "Döngü oluşturur",
                    "Hata yakalar",
                    "Fonksiyon tanımlar",
                    "Değişken oluşturur"
                ],
                correct: 1,
                explanation: "try-catch bloğu hata (exception) yakalama için kullanılır."
            },
            {
                id: 72,
                question: "array_push([1,2,3], 4) işleminden sonra dizi nasıl olur?",
                choices: [
                    "[1, 2, 3]",
                    "[1, 2, 3, 4]",
                    "[4, 1, 2, 3]",
                    "Hata verir"
                ],
                correct: 1,
                explanation: "array_push() fonksiyonu dizinin sonuna eleman ekler."
            },
            {
                id: 73,
                question: "PHP'de global değişken tanımlamak için hangi anahtar kelime kullanılır?",
                choices: [
                    "global",
                    "public",
                    "var",
                    "let"
                ],
                correct: 0,
                explanation: "PHP'de 'global' anahtar kelimesi fonksiyon içinde global değişken tanımlamak için kullanılır."
            },
            {
                id: 74,
                question: "explode(' ', 'hello world') komutunun sonucu nedir?",
                choices: [
                    "['hello', 'world']",
                    "['h', 'e', 'l', 'l', 'o', ' ', 'w', 'o', 'r', 'l', 'd']",
                    "'hello' 'world'",
                    "hello world"
                ],
                correct: 0,
                explanation: "explode() fonksiyonu string'i belirtilen ayraca göre böler ve dizi döndürür."
            },
            {
                id: 75,
                question: "PHP'de anonymous function nedir?",
                choices: [
                    "Bir değişken tipi",
                    "Bir döngü türü",
                    "İsimsiz fonksiyon",
                    "Bir modül"
                ],
                correct: 2,
                explanation: "Anonymous function, PHP'de isimsiz fonksiyon tanımlamak için kullanılır."
            }
        ]
    },

    // Bölüm 4: Sıralama (Kod Sıralama - 25 Soru)
    chapter4: {
        title: "Bölüm 4: Sıralama",
        type: "ordering",
        questions: [
            {
                id: 76,
                question: "PHP öğrenme sürecini doğru sıraya dizin:",
                items: [
                    "İleri seviye konular (OOP, Frameworkler)",
                    "Temel sözdizimi (değişkenler, operatörler)",
                    "Kontrol yapıları (if-else, döngüler)",
                    "Veri yapıları (diziler, nesneler)"
                ],
                correctOrder: [1, 2, 3, 0],
                explanation: "PHP öğreniminde önce temel sözdizimi, sonra kontrol yapıları, veri yapıları ve en son ileri konular öğrenilir."
            },
            {
                id: 77,
                question: "Bir PHP programının çalışma sırasını doğru şekilde sıralayın:",
                items: [
                    "Kodun çalıştırılması",
                    "Sunucu tarafında yorumlanması",
                    "Kodun yazılması",
                    "HTML çıktısının tarayıcıya gönderilmesi"
                ],
                correctOrder: [2, 1, 0, 3],
                explanation: "Önce kod yazılır, sunucu yorumlar, çalıştırır ve HTML çıktısı tarayıcıya gönderilir."
            },
            {
                id: 78,
                question: "Değişken tanımlama sürecini sıralayın:",
                items: [
                    "Değeri kullanma",
                    "Değişken ismini belirleme ($ ile başlayarak)",
                    "Değer atama",
                    "Veri tipinin otomatik belirlenmesi"
                ],
                correctOrder: [1, 2, 3, 0],
                explanation: "Önce isim belirlenir ($ ile), değer atanır, tip otomatik belirlenir, sonra kullanılır."
            },
            {
                id: 79,
                question: "Function (fonksiyon) kullanımı sürecini sıralayın:",
                items: [
                    "Fonksiyonu çağırma",
                    "function anahtar kelimesi ile tanımlama",
                    "Parametreleri belirleme",
                    "Return değeri alma"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "Önce fonksiyon tanımlanır, parametreler belirlenir, çağrılır, sonuç alınır."
            },
            {
                id: 80,
                question: "Hata ayıklama (debugging) sürecini sıralayın:",
                items: [
                    "Hatayı düzeltme",
                    "Hatayı bulma",
                    "Hata mesajını okuma",
                    "Kodu test etme"
                ],
                correctOrder: [2, 1, 0, 3],
                explanation: "Hata mesajı okunur, hata bulunur, düzeltilir ve kod test edilir."
            },
            {
                id: 81,
                question: "Dizi işlemlerini doğru sıraya koyun:",
                items: [
                    "Diziye eleman ekleme (array_push)",
                    "Boş dizi oluşturma",
                    "Dizi elemanlarını yazdırma (print_r)",
                    "Dizi uzunluğunu kontrol etme (count)"
                ],
                correctOrder: [1, 0, 3, 2],
                explanation: "Önce dizi oluşturulur, eleman eklenir, uzunluk kontrol edilir, yazdırılır."
            },
            {
                id: 82,
                question: "For döngüsü yapısını sıralayın:",
                items: [
                    "Döngü gövdesi (blok)",
                    "for anahtar kelimesi",
                    "Başlangıç, koşul ve artış ifadeleri",
                    "Noktalı virgül (;)"
                ],
                correctOrder: [1, 2, 3, 0],
                explanation: "for -> başlangıç/koşul/artış -> ; -> döngü gövdesi sıralaması doğrudur."
            },
            {
                id: 83,
                question: "String işlemlerini mantıklı sıraya dizin:",
                items: [
                    "String'i büyük harfe çevirme (strtoupper)",
                    "String tanımlama",
                    "String uzunluğunu bulma (strlen)",
                    "String'i yazdırma (echo)"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "Önce string tanımlanır, uzunluk bulunur, büyük harfe çevrilir, yazdırılır."
            },
            {
                id: 84,
                question: "Kullanıcıdan veri alma sürecini sıralayın:",
                items: [
                    "Veriyi uygun tipe çevirme",
                    "Form gönderimi (POST/GET)",
                    "Kullanıcıya form gösterme",
                    "Veriyi işleme"
                ],
                correctOrder: [2, 1, 0, 3],
                explanation: "Önce form gösterilir, veri gönderilir, uygun tipe çevrilir, işlenir."
            },
            {
                id: 85,
                question: "Conditional (koşullu) yapıları karmaşıklık sırasına göre dizin:",
                items: [
                    "if-elseif-else",
                    "Basit if",
                    "Nested if (iç içe)",
                    "if-else"
                ],
                correctOrder: [1, 3, 0, 2],
                explanation: "Basit if -> if-else -> if-elseif-else -> nested if karmaşıklık sırasıdır."
            },
            {
                id: 86,
                question: "PHP veri tiplerini basitlikten karmaşıklığa sıralayın:",
                items: [
                    "Object",
                    "Integer",
                    "Array", 
                    "String"
                ],
                correctOrder: [1, 3, 2, 0],
                explanation: "Integer -> String -> Array -> Object karmaşıklık sırasıdır."
            },
            {
                id: 87,
                question: "Proje geliştirme aşamalarını sıralayın:",
                items: [
                    "Test etme",
                    "Planlama",
                    "Kodlama",
                    "Dokümantasyon"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "Planlama -> Kodlama -> Test -> Dokümantasyon doğru sıralamadır."
            },
            {
                id: 88,
                question: "Exception handling (hata yakalama) bileşenlerini sıralayın:",
                items: [
                    "finally bloğu",
                    "try bloğu",
                    "catch bloğu",
                    "throw ifadesi"
                ],
                correctOrder: [3, 1, 2, 0],
                explanation: "throw -> try -> catch -> finally doğru sıralamadır."
            },
            {
                id: 89,
                question: "PHP kurulum ve başlangıç sürecini sıralayın:",
                items: [
                    "İlk programı yazma",
                    "PHP ve web sunucusu kurulumu",
                    "IDE/editör seçimi",
                    "PHP versiyonunu kontrol etme (php -v)"
                ],
                correctOrder: [1, 3, 2, 0],
                explanation: "Kurulum -> Versiyon kontrol -> IDE seçimi -> İlk program doğru sıralamadır."
            },
            {
                id: 90,
                question: "Dosya işlemlerini doğru sıraya koyun:",
                items: [
                    "Dosyayı kapatma (fclose)",
                    "Dosyayı açma (fopen)",
                    "Dosyadan okuma/yazma",
                    "Dosya varlığını kontrol etme (file_exists)"
                ],
                correctOrder: [3, 1, 2, 0],
                explanation: "Varlık kontrol -> Açma -> Okuma/Yazma -> Kapatma doğru sıralamadır."
            },
            {
                id: 91,
                question: "Object-Oriented Programming kavramlarını öğrenme sırasına dizin:",
                items: [
                    "Inheritance (Kalıtım)",
                    "Class (Sınıf)",
                    "Polymorphism (Çok biçimlilik)",
                    "Object (Nesne)"
                ],
                correctOrder: [1, 3, 0, 2],
                explanation: "Class -> Object -> Inheritance -> Polymorphism öğrenme sırasıdır."
            },
            {
                id: 92,
                question: "Veritabanı işlemleri sürecini sıralayın:",
                items: [
                    "Sorgu çalıştırma",
                    "Veritabanı bağlantısı kurma",
                    "Sonuçları işleme",
                    "Bağlantıyı kapatma"
                ],
                correctOrder: [1, 0, 2, 3],
                explanation: "Bağlantı -> Sorgu -> Sonuç işleme -> Kapatma doğru sıralamadır."
            },
            {
                id: 93,
                question: "API kullanım sürecini sıralayın:",
                items: [
                    "Response'u işleme",
                    "API endpoint belirleme",
                    "HTTP request gönderme (cURL)",
                    "Authentication"
                ],
                correctOrder: [1, 3, 2, 0],
                explanation: "Endpoint -> Auth -> Request -> Response işleme doğru sıralamadır."
            },
            {
                id: 94,
                question: "MVC pattern sürecini sıralayın:",
                items: [
                    "Controller",
                    "Model",
                    "View",
                    "Kullanıcı isteği"
                ],
                correctOrder: [3, 0, 1, 2],
                explanation: "İstek -> Controller -> Model -> View doğru MVC sıralamasıdır."
            },
            {
                id: 95,
                question: "Composer kullanım sürecini sıralayın:",
                items: [
                    "Paketleri yükleme (composer install)",
                    "composer.json dosyası oluşturma",
                    "Paket gereksinimlerini belirleme",
                    "Autoload ayarları"
                ],
                correctOrder: [2, 1, 3, 0],
                explanation: "Gereksinimler -> composer.json -> Autoload -> Install doğru sıralamadır."
            },
            {
                id: 96,
                question: "Laravel request lifecycle'ını sıralayın:",
                items: [
                    "Kernel işleme",
                    "Response döndürme",
                    "Route tanımlama",
                    "Middleware işleme"
                ],
                correctOrder: [0, 3, 2, 1],
                explanation: "Kernel -> Middleware -> Route -> Response Laravel lifecycle'ıdır."
            },
            {
                id: 97,
                question: "Git versiyon kontrol sürecini sıralayın:",
                items: [
                    "git push",
                    "git add",
                    "git commit",
                    "Dosyaları düzenleme"
                ],
                correctOrder: [3, 1, 2, 0],
                explanation: "Düzenleme -> add -> commit -> push Git workflow'udur."
            },
            {
                id: 98,
                question: "PHP paketi oluşturma sürecini sıralayın:",
                items: [
                    "Packagist'e yükleme",
                    "composer.json oluşturma", 
                    "Namespace ayarları",
                    "Kod yazma"
                ],
                correctOrder: [3, 2, 1, 0],
                explanation: "Kod yazma -> Namespace -> composer.json -> Packagist doğru sıralamadır."
            },
            {
                id: 99,
                question: "Unit testing sürecini sıralayın:",
                items: [
                    "Test sonuçlarını değerlendirme",
                    "Test case'leri yazma (PHPUnit)",
                    "Test edilen fonksiyonu yazma",
                    "Testleri çalıştırma"
                ],
                correctOrder: [2, 1, 3, 0],
                explanation: "Fonksiyon yazma -> Test yazma -> Test çalıştırma -> Değerlendirme doğru sıralamadır."
            },
            {
                id: 100,
                question: "PHP kariyeri geliştirme sürecini sıralayın:",
                items: [
                    "Framework öğrenme (Laravel, Symfony)",
                    "Temel PHP bilgisi",
                    "Uzmanlaşma alanı seçme (Backend, Full-stack)",
                    "Toplulukta aktif olma"
                ],
                correctOrder: [1, 0, 2, 3],
                explanation: "Temel PHP -> Framework -> Uzmanlaşma -> Topluluk katılımı doğru gelişim sırasıdır."
            }
        ]
    }
};