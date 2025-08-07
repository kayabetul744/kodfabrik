// Python Course Data - 100 Interactive Questions
const pythonCourseData = {
    // Bölüm 1: Temel Kavramlar (Doğru/Yanlış - 25 Soru)
    chapter1: {
        title: "Bölüm 1: Temel Kavramlar",
        type: "true-false",
        questions: [
            {
                id: 1,
                question: "Python bir yorumlanan (interpreted) programlama dilidir.",
                answer: true,
                explanation: "Doğru! Python yorumlanan bir dildir. Kod satır satır çalıştırılır ve derlemeye gerek yoktur."
            },
            {
                id: 2,
                question: "Python'da değişken tanımlarken mutlaka veri tipini belirtmek gerekir.",
                answer: false,
                explanation: "Yanlış! Python dinamik tiplemeli bir dildir. Değişkenin tipi otomatik olarak belirlenir."
            },
            {
                id: 3,
                question: "Python'da print() fonksiyonu ekrana çıktı vermek için kullanılır.",
                answer: true,
                explanation: "Doğru! print() fonksiyonu konsola metin yazdırmak için Python'ın temel fonksiyonudur."
            },
            {
                id: 4,
                question: "Python'da değişken isimleri sayı ile başlayabilir.",
                answer: false,
                explanation: "Yanlış! Değişken isimleri harf veya alt çizgi (_) ile başlamalıdır, sayı ile başlayamaz."
            },
            {
                id: 5,
                question: "Python'da string değerler hem tek tırnak (') hem de çift tırnak (\") ile tanımlanabilir.",
                answer: true,
                explanation: "Doğru! Python'da 'merhaba' ve \"merhaba\" aynı anlama gelir."
            },
            {
                id: 6,
                question: "Python'da indentasyon (girinti) sadece kodun daha güzel görünmesi için kullanılır.",
                answer: false,
                explanation: "Yanlış! Python'da indentasyon kod bloklarını belirlemek için zorunludur."
            },
            {
                id: 7,
                question: "Python'da # işareti yorum satırı yazmak için kullanılır.",
                answer: true,
                explanation: "Doğru! # işareti ile başlayan satırlar yorum olarak kabul edilir ve çalıştırılmaz."
            },
            {
                id: 8,
                question: "Python'da bir değişkenin değerini değiştirmek mümkün değildir.",
                answer: false,
                explanation: "Yanlış! Python'da değişkenlerin değerleri istediğiniz zaman değiştirilebilir."
            },
            {
                id: 9,
                question: "Python'da int() fonksiyonu metin değerleri sayıya çevirir.",
                answer: true,
                explanation: "Doğru! int('5') işlemi '5' string değerini 5 sayı değerine çevirir."
            },
            {
                id: 10,
                question: "Python'da büyük/küçük harf farkı yoktur.",
                answer: false,
                explanation: "Yanlış! Python büyük/küçük harfe duyarlıdır. 'Name' ve 'name' farklı değişkenlerdir."
            },
            {
                id: 11,
                question: "Python'da input() fonksiyonu kullanıcıdan veri almak için kullanılır.",
                answer: true,
                explanation: "Doğru! input() fonksiyonu kullanıcının klavyeden girdiği veriyi alır."
            },
            {
                id: 12,
                question: "Python'da len() fonksiyonu bir string'in uzunluğunu verir.",
                answer: true,
                explanation: "Doğru! len('merhaba') sonucu 7 verir çünkü 'merhaba' kelimesi 7 harflidir."
            },
            {
                id: 13,
                question: "Python'da == operatörü değer atama için kullanılır.",
                answer: false,
                explanation: "Yanlış! == karşılaştırma operatörüdür. Değer atama için = kullanılır."
            },
            {
                id: 14,
                question: "Python'da True ve False boolean değerleridir.",
                answer: true,
                explanation: "Doğru! True ve False Python'ın boolean (mantıksal) değerleridir."
            },
            {
                id: 15,
                question: "Python'da string değerler değiştirilebilir (mutable) dir.",
                answer: false,
                explanation: "Yanlış! Python'da string değerler değiştirilemez (immutable) dir. Yeni string oluşturabilirsiniz."
            },
            {
                id: 16,
                question: "Python'da type() fonksiyonu bir değişkenin tipini gösterir.",
                answer: true,
                explanation: "Doğru! type(42) size <class 'int'> sonucunu verir."
            },
            {
                id: 17,
                question: "Python'da None değeri 'hiçbir şey' anlamına gelir.",
                answer: true,
                explanation: "Doğru! None, Python'da 'değer yok' anlamına gelen özel bir değerdir."
            },
            {
                id: 18,
                question: "Python'da float tipi sadece pozitif sayıları tutabilir.",
                answer: false,
                explanation: "Yanlış! Float tipi hem pozitif hem negatif ondalıklı sayıları tutabilir."
            },
            {
                id: 19,
                question: "Python'da ** operatörü üs alma işlemi yapar.",
                answer: true,
                explanation: "Doğru! 2**3 ifadesi 2'nin 3. kuvvetini (8) hesaplar."
            },
            {
                id: 20,
                question: "Python'da // operatörü tam bölme işlemi yapar.",
                answer: true,
                explanation: "Doğru! 7//2 sonucu 3.5 değil, 3'tür. Ondalık kısmı atar."
            },
            {
                id: 21,
                question: "Python'da % operatörü mod (kalan) bulma işlemi yapar.",
                answer: true,
                explanation: "Doğru! 7%3 sonucu 1'dir çünkü 7'yi 3'e böldüğümüzde kalan 1'dir."
            },
            {
                id: 22,
                question: "Python'da bir değişkene aynı anda birden fazla değer atanabilir.",
                answer: true,
                explanation: "Doğru! a, b = 1, 2 şeklinde çoklu atama yapılabilir."
            },
            {
                id: 23,
                question: "Python'da escape karakterleri \\n, \\t gibi özel karakterleri temsil eder.",
                answer: true,
                explanation: "Doğru! \\n yeni satır, \\t tab karakterini temsil eder."
            },
            {
                id: 24,
                question: "Python'da global değişkenler fonksiyon içinde otomatik olarak değiştirilebilir.",
                answer: false,
                explanation: "Yanlış! Global değişkeni değiştirmek için 'global' anahtar kelimesi gerekir."
            },
            {
                id: 25,
                question: "Python'da f-string formatı f'{değişken}' şeklinde kullanılır.",
                answer: true,
                explanation: "Doğru! f'Merhaba {isim}' şeklinde string formatlama yapılabilir."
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
                    "yas = input('Yaşınızı girin: ')",
                    "print('Yaşınız:', yas)",
                    "# Yaş bilgisi alma programı"
                ],
                correctOrder: [2, 0, 1],
                explanation: "Önce yorum, sonra input ile veri alma, son olarak print ile ekrana yazdırma yapılır."
            },
            {
                id: 27,
                question: "İki sayıyı toplayan programı doğru sıraya dizin:",
                blocks: [
                    "sonuc = sayi1 + sayi2",
                    "sayi1 = 10",
                    "print('Toplam:', sonuc)",
                    "sayi2 = 5"
                ],
                correctOrder: [1, 3, 0, 2],
                explanation: "Önce değişkenler tanımlanır, sonra işlem yapılır, en son sonuç yazdırılır."
            },
            {
                id: 28,
                question: "String birleştirme işlemini doğru sıraya koyun:",
                blocks: [
                    "ad = 'Ahmet'",
                    "tam_isim = ad + ' ' + soyad",
                    "soyad = 'Yılmaz'",
                    "print(tam_isim)"
                ],
                correctOrder: [0, 2, 1, 3],
                explanation: "Önce değişkenler tanımlanır, sonra birleştirilir, en son yazdırılır."
            },
            {
                id: 29,
                question: "Sayıyı karesi ile çarpan programı oluşturun:",
                blocks: [
                    "print('Sonuç:', sonuc)",
                    "sayi = 4",
                    "sonuc = sayi * sayi"
                ],
                correctOrder: [1, 2, 0],
                explanation: "Önce sayı tanımlanır, sonra kare hesaplanır, en son yazdırılır."
            },
            {
                id: 30,
                question: "Kullanıcıdan iki sayı alıp çarpan programı düzenleyin:",
                blocks: [
                    "carpim = int(sayi1) * int(sayi2)",
                    "sayi1 = input('Birinci sayı: ')",
                    "sayi2 = input('İkinci sayı: ')",
                    "print('Çarpım:', carpim)"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "Önce iki sayı alınır, sonra int'e çevrilip çarpılır, en son yazdırılır."
            },
            {
                id: 31,
                question: "Bir sayının çift mi tek mi olduğunu kontrol eden kod:",
                blocks: [
                    "if sayi % 2 == 0:",
                    "    print('Çift sayı')",
                    "sayi = 6",
                    "else:",
                    "    print('Tek sayı')"
                ],
                correctOrder: [2, 0, 1, 3, 4],
                explanation: "Önce sayı tanımlanır, sonra mod kontrolü yapılır, koşula göre çıktı verilir."
            },
            {
                id: 32,
                question: "1'den 5'e kadar sayıları yazdıran döngü:",
                blocks: [
                    "for i in range(1, 6):",
                    "    print(i)"
                ],
                correctOrder: [0, 1],
                explanation: "For döngüsü önce yazılır, sonra döngü gövdesi girintili olarak yazılır."
            },
            {
                id: 33,
                question: "Liste oluşturup elemanları yazdıran program:",
                blocks: [
                    "for meyve in meyveler:",
                    "meyveler = ['elma', 'armut', 'muz']",
                    "    print(meyve)"
                ],
                correctOrder: [1, 0, 2],
                explanation: "Önce liste tanımlanır, sonra döngü ile elemanlar yazdırılır."
            },
            {
                id: 34,
                question: "Basit hesap makinesi programı:",
                blocks: [
                    "sonuc = sayi1 + sayi2",
                    "sayi1 = float(input('Birinci sayı: '))",
                    "sayi2 = float(input('İkinci sayı: '))",
                    "print('Toplam:', sonuc)"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "Önce sayılar alınır ve float'a çevrilir, sonra toplama yapılır."
            },
            {
                id: 35,
                question: "Yaş kontrolü yapan program:",
                blocks: [
                    "else:",
                    "yas = int(input('Yaşınız: '))",
                    "if yas >= 18:",
                    "    print('Reşitsiniz')",
                    "    print('Reşit değilsiniz')"
                ],
                correctOrder: [1, 2, 3, 0, 4],
                explanation: "Önce yaş alınır, sonra if-else kontrolü yapılır."
            },
            {
                id: 36,
                question: "String'i büyük harfe çeviren program:",
                blocks: [
                    "buyuk_metin = metin.upper()",
                    "metin = 'merhaba dünya'",
                    "print(buyuk_metin)"
                ],
                correctOrder: [1, 0, 2],
                explanation: "Önce string tanımlanır, sonra upper() ile büyük harfe çevrilir."
            },
            {
                id: 37,
                question: "Fonksiyon tanımlama ve çağırma:",
                blocks: [
                    "def selamla():",
                    "selamla()",
                    "    print('Merhaba!')"
                ],
                correctOrder: [0, 2, 1],
                explanation: "Önce fonksiyon tanımlanır, sonra çağrılır."
            },
            {
                id: 38,
                question: "While döngüsü ile sayaç:",
                blocks: [
                    "sayac = 0",
                    "    sayac += 1",
                    "while sayac < 3:",
                    "    print(sayac)"
                ],
                correctOrder: [0, 2, 3, 1],
                explanation: "Önce sayaç tanımlanır, while koşulu yazılır, döngü gövdesinde işlemler yapılır."
            },
            {
                id: 39,
                question: "Dictionary oluşturup değer yazdırma:",
                blocks: [
                    "kisi = {'ad': 'Ali', 'yas': 25}",
                    "print(kisi['ad'])"
                ],
                correctOrder: [0, 1],
                explanation: "Önce dictionary tanımlanır, sonra anahtar ile değer alınır."
            },
            {
                id: 40,
                question: "Try-except hata yakalama:",
                blocks: [
                    "try:",
                    "    sayi = int(input('Sayı: '))",
                    "except:",
                    "    print('Geçersiz sayı!')"
                ],
                correctOrder: [0, 1, 2, 3],
                explanation: "Try bloğunda riskli kod, except bloğunda hata durumu ele alınır."
            },
            {
                id: 41,
                question: "Liste elemanı ekleme:",
                blocks: [
                    "numbers = []",
                    "numbers.append(10)",
                    "print(numbers)"
                ],
                correctOrder: [0, 1, 2],
                explanation: "Önce boş liste oluşturulur, append ile eleman eklenir, yazdırılır."
            },
            {
                id: 42,
                question: "String'i listeye çevirme:",
                blocks: [
                    "kelime = 'python'",
                    "harfler = list(kelime)",
                    "print(harfler)"
                ],
                correctOrder: [0, 1, 2],
                explanation: "String tanımlanır, list() ile listeye çevrilir, yazdırılır."
            },
            {
                id: 43,
                question: "Çoklu değişken atama:",
                blocks: [
                    "a, b, c = 1, 2, 3",
                    "print(a, b, c)"
                ],
                correctOrder: [0, 1],
                explanation: "Çoklu atama yapılır, sonra değerler yazdırılır."
            },
            {
                id: 44,
                question: "Boolean değerler ile koşul:",
                blocks: [
                    "aktif = True",
                    "if aktif:",
                    "    print('Sistem aktif')"
                ],
                correctOrder: [0, 1, 2],
                explanation: "Boolean değişken tanımlanır, if ile kontrol edilir."
            },
            {
                id: 45,
                question: "Random sayı üretme:",
                blocks: [
                    "import random",
                    "sayi = random.randint(1, 10)",
                    "print(sayi)"
                ],
                correctOrder: [0, 1, 2],
                explanation: "Önce modül import edilir, random sayı üretilir, yazdırılır."
            },
            {
                id: 46,
                question: "String slicing işlemi:",
                blocks: [
                    "kelime = 'programlama'",
                    "parca = kelime[0:7]",
                    "print(parca)"
                ],
                correctOrder: [0, 1, 2],
                explanation: "String tanımlanır, slicing ile parça alınır, yazdırılır."
            },
            {
                id: 47,
                question: "Liste comprehension kullanımı:",
                blocks: [
                    "sayilar = [1, 2, 3, 4]",
                    "kareler = [x**2 for x in sayilar]",
                    "print(kareler)"
                ],
                correctOrder: [0, 1, 2],
                explanation: "Önce liste tanımlanır, comprehension ile yeni liste oluşturulur."
            },
            {
                id: 48,
                question: "Enumerate kullanımı:",
                blocks: [
                    "meyveler = ['elma', 'muz']",
                    "for i, meyve in enumerate(meyveler):",
                    "    print(i, meyve)"
                ],
                correctOrder: [0, 1, 2],
                explanation: "Liste tanımlanır, enumerate ile index ve değer alınır."
            },
            {
                id: 49,
                question: "Join ile string birleştirme:",
                blocks: [
                    "kelimeler = ['Python', 'eğlenceli', 'bir', 'dil']",
                    "cumle = ' '.join(kelimeler)",
                    "print(cumle)"
                ],
                correctOrder: [0, 1, 2],
                explanation: "Liste tanımlanır, join ile birleştirilir, yazdırılır."
            },
            {
                id: 50,
                question: "Kullanıcı girişi ile hesaplama:",
                blocks: [
                    "not1 = float(input('1. not: '))",
                    "not2 = float(input('2. not: '))",
                    "ortalama = (not1 + not2) / 2",
                    "print('Ortalama:', ortalama)"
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
                question: "Aşağıdakilerden hangisi Python'da geçerli bir değişken ismidir?",
                choices: [
                    "2sayi",
                    "_sayi",
                    "sa-yi",
                    "class"
                ],
                correct: 1,
                explanation: "_sayi geçerlidir. Değişken isimleri alt çizgi ile başlayabilir, sayı ile başlayamaz, tire içeremez ve anahtar kelime olamaz."
            },
            {
                id: 52,
                question: "print(type(3.14)) komutunun çıktısı nedir?",
                choices: [
                    "<class 'int'>",
                    "<class 'float'>",
                    "<class 'str'>",
                    "<class 'double'>"
                ],
                correct: 1,
                explanation: "3.14 ondalıklı bir sayıdır, bu yüzden float tipindedir."
            },
            {
                id: 53,
                question: "len('Python') komutunun sonucu nedir?",
                choices: [
                    "5",
                    "6", 
                    "7",
                    "Hata verir"
                ],
                correct: 1,
                explanation: "Python kelimesi P-y-t-h-o-n olmak üzere 6 harflidir."
            },
            {
                id: 54,
                question: "Aşağıdakilerden hangisi Python'da yorum satırı yazmak için kullanılır?",
                choices: [
                    "// Bu bir yorum",
                    "/* Bu bir yorum */",
                    "# Bu bir yorum",
                    "<!-- Bu bir yorum -->"
                ],
                correct: 2,
                explanation: "Python'da # işareti ile yorum satırı yazılır."
            },
            {
                id: 55,
                question: "x = 10; y = 3; print(x // y) komutunun çıktısı nedir?",
                choices: [
                    "3.33",
                    "3",
                    "4",
                    "1"
                ],
                correct: 1,
                explanation: "// operatörü tam bölme yapar. 10//3 = 3'tür (ondalık kısmı atar)."
            },
            {
                id: 56,
                question: "Python'da string birleştirme için hangi operatör kullanılır?",
                choices: [
                    "&",
                    "+",
                    ".",
                    "*"
                ],
                correct: 1,
                explanation: "+ operatörü string birleştirme için kullanılır. 'a' + 'b' = 'ab'"
            },
            {
                id: 57,
                question: "range(5) fonksiyonu hangi sayıları üretir?",
                choices: [
                    "1, 2, 3, 4, 5",
                    "0, 1, 2, 3, 4",
                    "0, 1, 2, 3, 4, 5",
                    "1, 2, 3, 4"
                ],
                correct: 1,
                explanation: "range(5) 0'dan başlayıp 5'e kadar (5 dahil değil) sayılar üretir: 0,1,2,3,4"
            },
            {
                id: 58,
                question: "Python'da liste oluşturmak için hangi sembol kullanılır?",
                choices: [
                    "{}",
                    "()",
                    "[]",
                    "<>"
                ],
                correct: 2,
                explanation: "Python'da listeler köşeli parantez [] ile oluşturulur."
            },
            {
                id: 59,
                question: "str(42) komutunun sonucu nedir?",
                choices: [
                    "42",
                    "'42'",
                    "42.0",
                    "Hata verir"
                ],
                correct: 1,
                explanation: "str(42) sayı 42'yi string '42'ye çevirir."
            },
            {
                id: 60,
                question: "Python'da dictionary (sözlük) oluşturmak için hangi sembol kullanılır?",
                choices: [
                    "[]",
                    "()",
                    "{}",
                    "<>"
                ],
                correct: 2,
                explanation: "Python'da dictionary'ler süslü parantez {} ile oluşturulur."
            },
            {
                id: 61,
                question: "'Python'.upper() komutunun sonucu nedir?",
                choices: [
                    "python",
                    "PYTHON",
                    "Python",
                    "PyThOn"
                ],
                correct: 1,
                explanation: "upper() metodu string'in tüm harflerini büyük harfe çevirir."
            },
            {
                id: 62,
                question: "Python'da modül import etmek için hangi anahtar kelime kullanılır?",
                choices: [
                    "include",
                    "require",
                    "import",
                    "use"
                ],
                correct: 2,
                explanation: "Python'da modüller 'import' anahtar kelimesi ile dahil edilir."
            },
            {
                id: 63,
                question: "list([1,2,3]) * 2 komutunun sonucu nedir?",
                choices: [
                    "[2, 4, 6]",
                    "[1, 2, 3, 1, 2, 3]",
                    "[1, 2, 3, 2]",
                    "Hata verir"
                ],
                correct: 1,
                explanation: "Liste * sayı işlemi listeyi o kadar tekrarlar: [1,2,3] * 2 = [1,2,3,1,2,3]"
            },
            {
                id: 64,
                question: "Python'da fonksiyon tanımlamak için hangi anahtar kelime kullanılır?",
                choices: [
                    "function",
                    "def",
                    "func",
                    "define"
                ],
                correct: 1,
                explanation: "Python'da fonksiyonlar 'def' anahtar kelimesi ile tanımlanır."
            },
            {
                id: 65,
                question: "bool(0) komutunun sonucu nedir?",
                choices: [
                    "True",
                    "False",
                    "0",
                    "None"
                ],
                correct: 1,
                explanation: "0 sayısı Python'da False boolean değerine karşılık gelir."
            },
            {
                id: 66,
                question: "Python'da 'and' operatörünün karşılığı nedir?",
                choices: [
                    "ve",
                    "&&",
                    "and",
                    "Hepsi"
                ],
                correct: 2,
                explanation: "Python'da mantıksal 've' operatörü 'and' kelimesidir."
            },
            {
                id: 67,
                question: "Aşağıdakilerden hangisi Python'da doğru if-elif-else yapısıdır?",
                choices: [
                    "if x > 5: print('büyük') elif x == 5: print('eşit') else: print('küçük')",
                    "if (x > 5) { print('büyük') } elif (x == 5) { print('eşit') } else { print('küçük') }",
                    "if x > 5 then print('büyük') elif x == 5 then print('eşit') else print('küçük')",
                    "if x > 5 print('büyük') elif x == 5 print('eşit') else print('küçük')"
                ],
                correct: 0,
                explanation: "Python'da if-elif-else yapısı iki nokta üst üste (:) ile yazılır ve bloklar girinti ile belirlenir."
            },
            {
                id: 68,
                question: "'abc'.find('b') komutunun sonucu nedir?",
                choices: [
                    "0",
                    "1",
                    "2",
                    "-1"
                ],
                correct: 1,
                explanation: "find() metodu aranan karakterin index'ini verir. 'b' karakteri 1. index'tedir."
            },
            {
                id: 69,
                question: "Python'da None değeri neyi ifade eder?",
                choices: [
                    "Sıfır",
                    "Boş string",
                    "Hiçbir değer",
                    "False"
                ],
                correct: 2,
                explanation: "None, Python'da 'hiçbir değer' anlamına gelen özel bir değerdir."
            },
            {
                id: 70,
                question: "list(range(2, 8, 2)) komutunun sonucu nedir?",
                choices: [
                    "[2, 4, 6]",
                    "[2, 4, 6, 8]",
                    "[2, 3, 4, 5, 6, 7]",
                    "[0, 2, 4, 6]"
                ],
                correct: 0,
                explanation: "range(2, 8, 2) 2'den başlayıp 8'e kadar 2'şer artırarak gider: 2, 4, 6"
            },
            {
                id: 71,
                question: "Python'da try-except bloğu neyi yapar?",
                choices: [
                    "Döngü oluşturur",
                    "Hata yakalar",
                    "Fonksiyon tanımlar",
                    "Değişken oluşturur"
                ],
                correct: 1,
                explanation: "try-except bloğu hata (exception) yakalama için kullanılır."
            },
            {
                id: 72,
                question: "[1,2,3].append(4) işleminden sonra liste nasıl olur?",
                choices: [
                    "[1, 2, 3]",
                    "[1, 2, 3, 4]",
                    "[4, 1, 2, 3]",
                    "Hata verir"
                ],
                correct: 1,
                explanation: "append() metodu listenin sonuna eleman ekler."
            },
            {
                id: 73,
                question: "Python'da global değişken tanımlamak için hangi anahtar kelime kullanılır?",
                choices: [
                    "global",
                    "public",
                    "var",
                    "let"
                ],
                correct: 0,
                explanation: "Python'da 'global' anahtar kelimesi fonksiyon içinde global değişken tanımlamak için kullanılır."
            },
            {
                id: 74,
                question: "'hello world'.split() komutunun sonucu nedir?",
                choices: [
                    "['hello', 'world']",
                    "['h', 'e', 'l', 'l', 'o', ' ', 'w', 'o', 'r', 'l', 'd']",
                    "'hello' 'world'",
                    "hello world"
                ],
                correct: 0,
                explanation: "split() metodu string'i boşluklardan böler ve liste döndürür."
            },
            {
                id: 75,
                question: "Python'da lambda nedir?",
                choices: [
                    "Bir değişken tipi",
                    "Bir döngü türü",
                    "Anonim fonksiyon",
                    "Bir modül"
                ],
                correct: 2,
                explanation: "Lambda, Python'da tek satırda anonim fonksiyon tanımlamak için kullanılır."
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
                question: "Python öğrenme sürecini doğru sıraya dizin:",
                items: [
                    "İleri seviye konular (OOP, modüller)",
                    "Temel sözdizimi (değişkenler, operatörler)",
                    "Kontrol yapıları (if-else, döngüler)",
                    "Veri yapıları (liste, dictionary)"
                ],
                correctOrder: [1, 2, 3, 0],
                explanation: "Python öğreniminde önce temel sözdizimi, sonra kontrol yapıları, veri yapıları ve en son ileri konular öğrenilir."
            },
            {
                id: 77,
                question: "Bir Python programının çalışma sırasını doğru şekilde sıralayın:",
                items: [
                    "Kodun çalıştırılması",
                    "Sözdizimi kontrolü",
                    "Kodun yazılması",
                    "Yorumlama (interpretation)"
                ],
                correctOrder: [2, 1, 3, 0],
                explanation: "Önce kod yazılır, sözdizimi kontrol edilir, yorumlanır ve çalıştırılır."
            },
            {
                id: 78,
                question: "Değişken tanımlama sürecini sıralayın:",
                items: [
                    "Değeri kullanma",
                    "Değişken ismini belirleme",
                    "Değer atama",
                    "Veri tipinin otomatik belirlenmesi"
                ],
                correctOrder: [1, 2, 3, 0],
                explanation: "Önce isim belirlenir, değer atanır, tip otomatik belirlenir, sonra kullanılır."
            },
            {
                id: 79,
                question: "Function (fonksiyon) kullanımı sürecini sıralayın:",
                items: [
                    "Fonksiyonu çağırma",
                    "Fonksiyonu tanımlama (def)",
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
                question: "Liste işlemlerini doğru sıraya koyun:",
                items: [
                    "Listeye eleman ekleme (append)",
                    "Boş liste oluşturma",
                    "Liste elemanlarını yazdırma",
                    "Liste uzunluğunu kontrol etme"
                ],
                correctOrder: [1, 0, 3, 2],
                explanation: "Önce liste oluşturulur, eleman eklenir, uzunluk kontrol edilir, yazdırılır."
            },
            {
                id: 82,
                question: "For döngüsü yapısını sıralayın:",
                items: [
                    "Döngü gövdesi (blok)",
                    "for anahtar kelimesi",
                    "in anahtar kelimesi",
                    "İterasyon nesnesi (range, liste vb.)"
                ],
                correctOrder: [1, 2, 3, 0],
                explanation: "for -> in -> iterasyon nesnesi -> döngü gövdesi sıralaması doğrudur."
            },
            {
                id: 83,
                question: "String işlemlerini mantıklı sıraya dizin:",
                items: [
                    "String'i büyük harfe çevirme",
                    "String tanımlama",
                    "String uzunluğunu bulma",
                    "String'i yazdırma"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "Önce string tanımlanır, uzunluk bulunur, büyük harfe çevrilir, yazdırılır."
            },
            {
                id: 84,
                question: "Kullanıcıdan veri alma sürecini sıralayın:",
                items: [
                    "Veriyi uygun tipe çevirme",
                    "input() ile veri alma",
                    "Kullanıcıya mesaj gösterme",
                    "Veriyi işleme"
                ],
                correctOrder: [2, 1, 0, 3],
                explanation: "Önce mesaj gösterilir, input alınır, uygun tipe çevrilir, işlenir."
            },
            {
                id: 85,
                question: "Conditional (koşullu) yapıları karmaşıklık sırasına göre dizin:",
                items: [
                    "if-elif-else",
                    "Basit if",
                    "Nested if (iç içe)",
                    "if-else"
                ],
                correctOrder: [1, 3, 0, 2],
                explanation: "Basit if -> if-else -> if-elif-else -> nested if karmaşıklık sırasıdır."
            },
            {
                id: 86,
                question: "Python veri tiplerini basitlikten karmaşıklığa sıralayın:",
                items: [
                    "Dictionary",
                    "Integer",
                    "List", 
                    "String"
                ],
                correctOrder: [1, 3, 2, 0],
                explanation: "Integer -> String -> List -> Dictionary karmaşıklık sırasıdır."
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
                    "except bloğu",
                    "else bloğu"
                ],
                correctOrder: [1, 2, 3, 0],
                explanation: "try -> except -> else -> finally doğru sıralamadır."
            },
            {
                id: 89,
                question: "Python kurulum ve başlangıç sürecini sıralayın:",
                items: [
                    "İlk programı yazma",
                    "Python kurulumu",
                    "IDE/editör seçimi",
                    "Python versiyonunu kontrol etme"
                ],
                correctOrder: [1, 3, 2, 0],
                explanation: "Kurulum -> Versiyon kontrol -> IDE seçimi -> İlk program doğru sıralamadır."
            },
            {
                id: 90,
                question: "Dosya işlemlerini doğru sıraya koyun:",
                items: [
                    "Dosyayı kapatma",
                    "Dosyayı açma",
                    "Dosyadan okuma/yazma",
                    "Dosya varlığını kontrol etme"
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
                question: "Web scraping sürecini sıralayın:",
                items: [
                    "Veriyi işleme",
                    "HTTP isteği gönderme",
                    "HTML parse etme",
                    "Veriyi kaydetme"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "HTTP istek -> HTML parse -> Veri işleme -> Kaydetme doğru sıralamadır."
            },
            {
                id: 93,
                question: "API kullanım sürecini sıralayın:",
                items: [
                    "Response'u işleme",
                    "API endpoint belirleme",
                    "HTTP request gönderme",
                    "Authentication"
                ],
                correctOrder: [1, 3, 2, 0],
                explanation: "Endpoint -> Auth -> Request -> Response işleme doğru sıralamadır."
            },
            {
                id: 94,
                question: "Veri analizi sürecini sıralayın:",
                items: [
                    "Sonuçları görselleştirme",
                    "Veriyi temizleme",
                    "Veriyi yükleme",
                    "Analiz yapma"
                ],
                correctOrder: [2, 1, 3, 0],
                explanation: "Yükleme -> Temizleme -> Analiz -> Görselleştirme doğru sıralamadır."
            },
            {
                id: 95,
                question: "Machine Learning pipeline'ını sıralayın:",
                items: [
                    "Model eğitimi",
                    "Feature engineering",
                    "Veri toplama",
                    "Model değerlendirme"
                ],
                correctOrder: [2, 1, 0, 3],
                explanation: "Veri toplama -> Feature engineering -> Model eğitimi -> Değerlendirme doğru sıralamadır."
            },
            {
                id: 96,
                question: "Algoritma geliştirme sürecini sıralayın:",
                items: [
                    "Algoritmanın kodlanması",
                    "Problemi anlama",
                    "Çözüm optimizasyonu",
                    "Algoritma tasarımı"
                ],
                correctOrder: [1, 3, 0, 2],
                explanation: "Problem anlama -> Tasarım -> Kodlama -> Optimizasyon doğru sıralamadır."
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
                question: "Python paketi oluşturma sürecini sıralayın:",
                items: [
                    "PyPI'a yükleme",
                    "__init__.py oluşturma", 
                    "setup.py yazma",
                    "Paket klasörü oluşturma"
                ],
                correctOrder: [3, 1, 2, 0],
                explanation: "Klasör -> __init__.py -> setup.py -> PyPI yükleme doğru sıralamadır."
            },
            {
                id: 99,
                question: "Unit testing sürecini sıralayın:",
                items: [
                    "Test sonuçlarını değerlendirme",
                    "Test case'leri yazma",
                    "Test edilen fonksiyonu yazma",
                    "Testleri çalıştırma"
                ],
                correctOrder: [2, 1, 3, 0],
                explanation: "Fonksiyon yazma -> Test yazma -> Test çalıştırma -> Değerlendirme doğru sıralamadır."
            },
            {
                id: 100,
                question: "Python kariyeri geliştirme sürecini sıralayın:",
                items: [
                    "İleri seviye projeler",
                    "Temel programlama",
                    "Uzmanlaşma alanı seçme",
                    "Toplulukta aktif olma"
                ],
                correctOrder: [1, 0, 2, 3],
                explanation: "Temel -> İleri projeler -> Uzmanlaşma -> Topluluk katılımı doğru gelişim sırasıdır."
            }
        ]
    }
};