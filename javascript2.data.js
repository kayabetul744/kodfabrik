// JavaScript Course Data - 100 Interactive Questions
const javascriptCourseData = {
    // Bölüm 1: Temel Kavramlar (Doğru/Yanlış - 25 Soru)
    chapter1: {
        title: "Bölüm 1: Temel Kavramlar",
        type: "true-false",
        questions: [
            {
                id: 1,
                question: "JavaScript bir yorumlanan (interpreted) programlama dilidir.",
                answer: true,
                explanation: "Doğru! JavaScript yorumlanan bir dildir. Kod tarayıcı tarafından satır satır çalıştırılır."
            },
            {
                id: 2,
                question: "JavaScript'te değişken tanımlarken mutlaka veri tipini belirtmek gerekir.",
                answer: false,
                explanation: "Yanlış! JavaScript dinamik tiplemeli bir dildir. Değişkenin tipi otomatik olarak belirlenir."
            },
            {
                id: 3,
                question: "console.log() fonksiyonu konsola çıktı vermek için kullanılır.",
                answer: true,
                explanation: "Doğru! console.log() fonksiyonu tarayıcı konsoluna metin yazdırmak için JavaScript'in temel fonksiyonudur."
            },
            {
                id: 4,
                question: "JavaScript'te değişken isimleri sayı ile başlayabilir.",
                answer: false,
                explanation: "Yanlış! Değişken isimleri harf, alt çizgi (_) veya dolar işareti ($) ile başlamalıdır, sayı ile başlayamaz."
            },
            {
                id: 5,
                question: "JavaScript'te string değerler hem tek tırnak (') hem de çift tırnak (\") ile tanımlanabilir.",
                answer: true,
                explanation: "Doğru! JavaScript'te 'merhaba' ve \"merhaba\" aynı anlama gelir."
            },
            {
                id: 6,
                question: "JavaScript'te süslü parantezler {} sadece kod bloklarını süslemek için kullanılır.",
                answer: false,
                explanation: "Yanlış! Süslü parantezler {} kod bloklarını belirlemek, objeler oluşturmak için zorunludur."
            },
            {
                id: 7,
                question: "JavaScript'te // işareti yorum satırı yazmak için kullanılır.",
                answer: true,
                explanation: "Doğru! // işareti ile başlayan satırlar yorum olarak kabul edilir ve çalıştırılmaz."
            },
            {
                id: 8,
                question: "JavaScript'te bir değişkenin değerini değiştirmek mümkün değildir.",
                answer: false,
                explanation: "Yanlış! JavaScript'te değişkenlerin değerleri istediğiniz zaman değiştirilebilir."
            },
            {
                id: 9,
                question: "parseInt() fonksiyonu metin değerleri sayıya çevirir.",
                answer: true,
                explanation: "Doğru! parseInt('5') işlemi '5' string değerini 5 sayı değerine çevirir."
            },
            {
                id: 10,
                question: "JavaScript'te büyük/küçük harf farkı yoktur.",
                answer: false,
                explanation: "Yanlış! JavaScript büyük/küçük harfe duyarlıdır. 'Name' ve 'name' farklı değişkenlerdir."
            },
            {
                id: 11,
                question: "prompt() fonksiyonu kullanıcıdan veri almak için kullanılır.",
                answer: true,
                explanation: "Doğru! prompt() fonksiyonu kullanıcının girdiği veriyi alır (tarayıcılarda)."
            },
            {
                id: 12,
                question: "JavaScript'te .length özelliği bir string'in uzunluğunu verir.",
                answer: true,
                explanation: "Doğru! 'merhaba'.length sonucu 7 verir çünkü 'merhaba' kelimesi 7 harflidir."
            },
            {
                id: 13,
                question: "JavaScript'te == operatörü değer atama için kullanılır.",
                answer: false,
                explanation: "Yanlış! == karşılaştırma operatörüdür. Değer atama için = kullanılır."
            },
            {
                id: 14,
                question: "JavaScript'te true ve false boolean değerleridir.",
                answer: true,
                explanation: "Doğru! true ve false JavaScript'in boolean (mantıksal) değerleridir."
            },
            {
                id: 15,
                question: "JavaScript'te string değerler değiştirilebilir (mutable) dir.",
                answer: false,
                explanation: "Yanlış! JavaScript'te string değerler değiştirilemez (immutable) dir. Yeni string oluşturabilirsiniz."
            },
            {
                id: 16,
                question: "typeof operatörü bir değişkenin tipini gösterir.",
                answer: true,
                explanation: "Doğru! typeof 42 size 'number' sonucunu verir."
            },
            {
                id: 17,
                question: "JavaScript'te null değeri 'hiçbir şey' anlamına gelir.",
                answer: true,
                explanation: "Doğru! null, JavaScript'te 'değer yok' anlamına gelen özel bir değerdir."
            },
            {
                id: 18,
                question: "JavaScript'te number tipi sadece pozitif sayıları tutabilir.",
                answer: false,
                explanation: "Yanlış! Number tipi hem pozitif hem negatif sayıları ve ondalıkları tutabilir."
            },
            {
                id: 19,
                question: "JavaScript'te ** operatörü üs alma işlemi yapar.",
                answer: true,
                explanation: "Doğru! 2**3 ifadesi 2'nin 3. kuvvetini (8) hesaplar."
            },
            {
                id: 20,
                question: "JavaScript'te Math.floor() fonksiyonu sayıyı aşağı yuvarlar.",
                answer: true,
                explanation: "Doğru! Math.floor(7.8) sonucu 7'dir. Sayıyı aşağı yuvarlar."
            },
            {
                id: 21,
                question: "JavaScript'te % operatörü mod (kalan) bulma işlemi yapar.",
                answer: true,
                explanation: "Doğru! 7%3 sonucu 1'dir çünkü 7'yi 3'e böldüğümüzde kalan 1'dir."
            },
            {
                id: 22,
                question: "JavaScript'te bir değişkene aynı anda birden fazla değer atanabilir.",
                answer: true,
                explanation: "Doğru! let [a, b] = [1, 2] şeklinde destructuring ile çoklu atama yapılabilir."
            },
            {
                id: 23,
                question: "JavaScript'te \\n, \\t gibi escape karakterleri özel karakterleri temsil eder.",
                answer: true,
                explanation: "Doğru! \\n yeni satır, \\t tab karakterini temsil eder."
            },
            {
                id: 24,
                question: "JavaScript'te global değişkenler fonksiyon içinde otomatik olarak değiştirilebilir.",
                answer: true,
                explanation: "Doğru! Global değişkenler fonksiyon içinden doğrudan erişilebilir ve değiştirilebilir."
            },
            {
                id: 25,
                question: "JavaScript'te template literal `${değişken}` şeklinde kullanılır.",
                answer: true,
                explanation: "Doğru! `Merhaba ${isim}` şeklinde string interpolation yapılabilir."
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
                question: "Kullanıcıdan yaş bilgisi alıp konsola yazdıran programı oluşturun:",
                blocks: [
                    "let yas = prompt('Yaşınızı girin: ');",
                    "console.log('Yaşınız:', yas);",
                    "// Yaş bilgisi alma programı"
                ],
                correctOrder: [2, 0, 1],
                explanation: "Önce yorum, sonra prompt ile veri alma, son olarak console.log ile konsola yazdırma yapılır."
            },
            {
                id: 27,
                question: "İki sayıyı toplayan programı doğru sıraya dizin:",
                blocks: [
                    "let sonuc = sayi1 + sayi2;",
                    "let sayi1 = 10;",
                    "console.log('Toplam:', sonuc);",
                    "let sayi2 = 5;"
                ],
                correctOrder: [1, 3, 0, 2],
                explanation: "Önce değişkenler tanımlanır, sonra işlem yapılır, en son sonuç yazdırılır."
            },
            {
                id: 28,
                question: "String birleştirme işlemini doğru sıraya koyun:",
                blocks: [
                    "let ad = 'Ahmet';",
                    "let tamIsim = ad + ' ' + soyad;",
                    "let soyad = 'Yılmaz';",
                    "console.log(tamIsim);"
                ],
                correctOrder: [0, 2, 1, 3],
                explanation: "Önce değişkenler tanımlanır, sonra birleştirilir, en son yazdırılır."
            },
            {
                id: 29,
                question: "Sayıyı karesi ile çarpan programı oluşturun:",
                blocks: [
                    "console.log('Sonuç:', sonuc);",
                    "let sayi = 4;",
                    "let sonuc = sayi * sayi;"
                ],
                correctOrder: [1, 2, 0],
                explanation: "Önce sayı tanımlanır, sonra kare hesaplanır, en son yazdırılır."
            },
            {
                id: 30,
                question: "Kullanıcıdan iki sayı alıp çarpan programı düzenleyin:",
                blocks: [
                    "let carpim = parseInt(sayi1) * parseInt(sayi2);",
                    "let sayi1 = prompt('Birinci sayı: ');",
                    "let sayi2 = prompt('İkinci sayı: ');",
                    "console.log('Çarpım:', carpim);"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "Önce iki sayı alınır, sonra parseInt'e çevrilip çarpılır, en son yazdırılır."
            },
            {
                id: 31,
                question: "Bir sayının çift mi tek mi olduğunu kontrol eden kod:",
                blocks: [
                    "if (sayi % 2 === 0) {",
                    "    console.log('Çift sayı');",
                    "let sayi = 6;",
                    "} else {",
                    "    console.log('Tek sayı');",
                    "}"
                ],
                correctOrder: [2, 0, 1, 3, 4, 5],
                explanation: "Önce sayı tanımlanır, sonra mod kontrolü yapılır, koşula göre çıktı verilir."
            },
            {
                id: 32,
                question: "1'den 5'e kadar sayıları yazdıran döngü:",
                blocks: [
                    "for (let i = 1; i <= 5; i++) {",
                    "    console.log(i);",
                    "}"
                ],
                correctOrder: [0, 1, 2],
                explanation: "For döngüsü önce yazılır, sonra döngü gövdesi süslü parantezler içinde yazılır."
            },
            {
                id: 33,
                question: "Array oluşturup elemanları yazdıran program:",
                blocks: [
                    "for (let meyve of meyveler) {",
                    "let meyveler = ['elma', 'armut', 'muz'];",
                    "    console.log(meyve);",
                    "}"
                ],
                correctOrder: [1, 0, 2, 3],
                explanation: "Önce array tanımlanır, sonra for...of döngüsü ile elemanlar yazdırılır."
            },
            {
                id: 34,
                question: "Basit hesap makinesi programı:",
                blocks: [
                    "let sonuc = sayi1 + sayi2;",
                    "let sayi1 = parseFloat(prompt('Birinci sayı: '));",
                    "let sayi2 = parseFloat(prompt('İkinci sayı: '));",
                    "console.log('Toplam:', sonuc);"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "Önce sayılar alınır ve parseFloat'a çevrilir, sonra toplama yapılır."
            },
            {
                id: 35,
                question: "Yaş kontrolü yapan program:",
                blocks: [
                    "} else {",
                    "let yas = parseInt(prompt('Yaşınız: '));",
                    "if (yas >= 18) {",
                    "    console.log('Reşitsiniz');",
                    "    console.log('Reşit değilsiniz');",
                    "}"
                ],
                correctOrder: [1, 2, 3, 0, 4, 5],
                explanation: "Önce yaş alınır, sonra if-else kontrolü yapılır."
            },
            {
                id: 36,
                question: "String'i büyük harfe çeviren program:",
                blocks: [
                    "let buyukMetin = metin.toUpperCase();",
                    "let metin = 'merhaba dünya';",
                    "console.log(buyukMetin);"
                ],
                correctOrder: [1, 0, 2],
                explanation: "Önce string tanımlanır, sonra toUpperCase() ile büyük harfe çevrilir."
            },
            {
                id: 37,
                question: "Fonksiyon tanımlama ve çağırma:",
                blocks: [
                    "function selamla() {",
                    "selamla();",
                    "    console.log('Merhaba!');",
                    "}"
                ],
                correctOrder: [0, 2, 3, 1],
                explanation: "Önce fonksiyon tanımlanır, sonra çağrılır."
            },
            {
                id: 38,
                question: "While döngüsü ile sayaç:",
                blocks: [
                    "let sayac = 0;",
                    "    sayac++;",
                    "while (sayac < 3) {",
                    "    console.log(sayac);",
                    "}"
                ],
                correctOrder: [0, 2, 3, 1, 4],
                explanation: "Önce sayaç tanımlanır, while koşulu yazılır, döngü gövdesinde işlemler yapılır."
            },
            {
                id: 39,
                question: "Object oluşturup değer yazdırma:",
                blocks: [
                    "let kisi = {ad: 'Ali', yas: 25};",
                    "console.log(kisi.ad);"
                ],
                correctOrder: [0, 1],
                explanation: "Önce object tanımlanır, sonra dot notation ile değer alınır."
            },
            {
                id: 40,
                question: "Try-catch hata yakalama:",
                blocks: [
                    "try {",
                    "    let sayi = parseInt(prompt('Sayı: '));",
                    "} catch (error) {",
                    "    console.log('Geçersiz sayı!');",
                    "}"
                ],
                correctOrder: [0, 1, 2, 3, 4],
                explanation: "Try bloğunda riskli kod, catch bloğunda hata durumu ele alınır."
            },
            {
                id: 41,
                question: "Array elemanı ekleme:",
                blocks: [
                    "let numbers = [];",
                    "numbers.push(10);",
                    "console.log(numbers);"
                ],
                correctOrder: [0, 1, 2],
                explanation: "Önce boş array oluşturulur, push ile eleman eklenir, yazdırılır."
            },
            {
                id: 42,
                question: "String'i array'e çevirme:",
                blocks: [
                    "let kelime = 'javascript';",
                    "let harfler = kelime.split('');",
                    "console.log(harfler);"
                ],
                correctOrder: [0, 1, 2],
                explanation: "String tanımlanır, split('') ile array'e çevrilir, yazdırılır."
            },
            {
                id: 43,
                question: "Çoklu değişken atama (destructuring):",
                blocks: [
                    "let [a, b, c] = [1, 2, 3];",
                    "console.log(a, b, c);"
                ],
                correctOrder: [0, 1],
                explanation: "Destructuring ile çoklu atama yapılır, sonra değerler yazdırılır."
            },
            {
                id: 44,
                question: "Boolean değerler ile koşul:",
                blocks: [
                    "let aktif = true;",
                    "if (aktif) {",
                    "    console.log('Sistem aktif');",
                    "}"
                ],
                correctOrder: [0, 1, 2, 3],
                explanation: "Boolean değişken tanımlanır, if koşulunda kontrol edilir."
            },
            {
                id: 45,
                question: "Arrow function tanımlama:",
                blocks: [
                    "const topla = (a, b) => {",
                    "    return a + b;",
                    "};",
                    "console.log(topla(5, 3));"
                ],
                correctOrder: [0, 1, 2, 3],
                explanation: "Arrow function tanımlanır, return ile sonuç döndürülür, çağrılır."
            },
            {
                id: 46,
                question: "JSON parse etme:",
                blocks: [
                    "let jsonString = '{\"ad\": \"Ali\", \"yas\": 25}';",
                    "let obje = JSON.parse(jsonString);",
                    "console.log(obje.ad);"
                ],
                correctOrder: [0, 1, 2],
                explanation: "JSON string tanımlanır, parse edilir, obje özelliğine erişilir."
            },
            {
                id: 47,
                question: "SetTimeout ile gecikme:",
                blocks: [
                    "setTimeout(() => {",
                    "    console.log('3 saniye sonra!');",
                    "}, 3000);"
                ],
                correctOrder: [0, 1, 2],
                explanation: "setTimeout fonksiyonu ile 3 saniye sonra kod çalıştırılır."
            },
            {
                id: 48,
                question: "Event listener ekleme:",
                blocks: [
                    "document.getElementById('myButton').addEventListener('click', () => {",
                    "    console.log('Butona tıklandı!');",
                    "});"
                ],
                correctOrder: [0, 1, 2],
                explanation: "Element seçilir, click event listener eklenir, callback fonksiyon yazılır."
            },
            {
                id: 49,
                question: "Local Storage'a veri kaydetme:",
                blocks: [
                    "let veri = 'kullanıcı bilgisi';",
                    "localStorage.setItem('kullanici', veri);",
                    "console.log('Veri kaydedildi');"
                ],
                correctOrder: [0, 1, 2],
                explanation: "Veri tanımlanır, localStorage'a kaydedilir, başarı mesajı yazdırılır."
            },
            {
                id: 50,
                question: "Fetch API ile veri çekme:",
                blocks: [
                    "fetch('https://api.example.com/data')",
                    ".then(response => response.json())",
                    ".then(data => console.log(data));"
                ],
                correctOrder: [0, 1, 2],
                explanation: "Fetch ile istek atılır, response JSON'a çevrilir, data konsola yazdırılır."
            }
        ]
    },

    // Bölüm 3: Çoktan Seçmeli (25 Soru)
    chapter3: {
        title: "Bölüm 3: Çoktan Seçmeli",
        type: "multiple-choice",
        questions: [
            {
                id: 51,
                question: "JavaScript'te hangi anahtar kelime değişken tanımlamak için kullanılır?",
                choices: [
                    "var",
                    "let", 
                    "const",
                    "Hepsi"
                ],
                correct: 3,
                explanation: "JavaScript'te var, let ve const anahtar kelimelerin hepsi değişken tanımlamak için kullanılır."
            },
            {
                id: 52,
                question: "typeof 3.14 komutunun sonucu nedir?",
                choices: [
                    "number",
                    "float",
                    "string",
                    "double"
                ],
                correct: 0,
                explanation: "3.14 sayısal bir değerdir, bu yüzden 'number' tipindedir."
            },
            {
                id: 53,
                question: "'JavaScript'.length komutunun sonucu nedir?",
                choices: [
                    "9",
                    "10", 
                    "11",
                    "Hata verir"
                ],
                correct: 1,
                explanation: "JavaScript kelimesi J-a-v-a-S-c-r-i-p-t olmak üzere 10 harflidir."
            },
            {
                id: 54,
                question: "Aşağıdakilerden hangisi JavaScript'te yorum satırı yazmak için kullanılırlardan biri değildir?",
                choices: [
                    "// Bu bir yorum",
                    "/* Bu bir yorum */",
                    "# Bu bir yorum",
                    "Hepsi doğru"
                ],
                correct: 2,
                explanation: "JavaScript'te // ve /* */ ile yorum yazılır, # kullanılmaz."
            },
            {
                id: 55,
                question: "Math.floor(7.8) komutunun çıktısı nedir?",
                choices: [
                    "7.8",
                    "7",
                    "8",
                    "1"
                ],
                correct: 1,
                explanation: "Math.floor() fonksiyonu sayıyı aşağı yuvarlar. 7.8'i 7'ye yuvarlar."
            },
            {
                id: 56,
                question: "JavaScript'te string birleştirme için hangi operatör kullanılır?",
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
                question: "Array.from({length: 5}, (_, i) => i) komutunun sonucu nedir?",
                choices: [
                    "[1, 2, 3, 4, 5]",
                    "[0, 1, 2, 3, 4]",
                    "[0, 1, 2, 3, 4, 5]",
                    "Hata verir"
                ],
                correct: 1,
                explanation: "Array.from ile 5 elemanlı array oluşturulur, index değerleri: 0,1,2,3,4"
            },
            {
                id: 58,
                question: "JavaScript'te array oluşturmak için hangi sembol kullanılır?",
                choices: [
                    "{}",
                    "()",
                    "[]",
                    "<>"
                ],
                correct: 2,
                explanation: "JavaScript'te array'ler köşeli parantez [] ile oluşturulur."
            },
            {
                id: 59,
                question: "String(42) komutunun sonucu nedir?",
                choices: [
                    "42",
                    "'42'",
                    "42.0",
                    "Hata verir"
                ],
                correct: 1,
                explanation: "String(42) sayı 42'yi string '42'ye çevirir."
            },
            {
                id: 60,
                question: "JavaScript'te object oluşturmak için hangi sembol kullanılır?",
                choices: [
                    "[]",
                    "()",
                    "{}",
                    "<>"
                ],
                correct: 2,
                explanation: "JavaScript'te object'ler süslü parantez {} ile oluşturulur."
            },
            {
                id: 61,
                question: "'JavaScript'.toUpperCase() komutunun sonucu nedir?",
                choices: [
                    "javascript",
                    "JAVASCRIPT",
                    "JavaScript",
                    "jAVASCRIPT"
                ],
                correct: 1,
                explanation: "toUpperCase() metodu string'in tüm harflerini büyük harfe çevirir."
            },
            {
                id: 62,
                question: "JavaScript'te modül import etmek için hangi anahtar kelime kullanılır?",
                choices: [
                    "include",
                    "require",
                    "import",
                    "use"
                ],
                correct: 2,
                explanation: "Modern JavaScript'te modüller 'import' anahtar kelimesi ile dahil edilir."
            },
            {
                id: 63,
                question: "[1,2,3].concat([4,5]) komutunun sonucu nedir?",
                choices: [
                    "[1, 2, 3, 4, 5]",
                    "[1, 2, 3, [4, 5]]",
                    "[4, 5, 1, 2, 3]",
                    "Hata verir"
                ],
                correct: 0,
                explanation: "concat() metodu iki array'i birleştirir: [1,2,3,4,5]"
            },
            {
                id: 64,
                question: "JavaScript'te fonksiyon tanımlamak için hangi anahtar kelime kullanılır?",
                choices: [
                    "function",
                    "def",
                    "func",
                    "define"
                ],
                correct: 0,
                explanation: "JavaScript'te fonksiyonlar 'function' anahtar kelimesi ile tanımlanır."
            },
            {
                id: 65,
                question: "Boolean(0) komutunun sonucu nedir?",
                choices: [
                    "true",
                    "false",
                    "0",
                    "null"
                ],
                correct: 1,
                explanation: "0 sayısı JavaScript'te false boolean değerine karşılık gelir."
            },
            {
                id: 66,
                question: "JavaScript'te mantıksal 've' operatörü nedir?",
                choices: [
                    "and",
                    "&&",
                    "&",
                    "and"
                ],
                correct: 1,
                explanation: "JavaScript'te mantıksal 've' operatörü && şeklindedir."
            },
            {
                id: 67,
                question: "Aşağıdakilerden hangisi JavaScript'te doğru if-else yapısıdır?",
                choices: [
                    "if (x > 5) { console.log('büyük'); } else { console.log('küçük'); }",
                    "if x > 5 then console.log('büyük') else console.log('küçük')",
                    "if (x > 5): console.log('büyük') else: console.log('küçük')",
                    "if x > 5 console.log('büyük') else console.log('küçük')"
                ],
                correct: 0,
                explanation: "JavaScript'te if-else yapısı süslü parantez {} ile yazılır ve koşul () içinde belirtilir."
            },
            {
                id: 68,
                question: "'abc'.indexOf('b') komutunun sonucu nedir?",
                choices: [
                    "0",
                    "1",
                    "2",
                    "-1"
                ],
                correct: 1,
                explanation: "indexOf() metodu aranan karakterin index'ini verir. 'b' karakteri 1. index'tedir."
            },
            {
                id: 69,
                question: "JavaScript'te undefined değeri neyi ifade eder?",
                choices: [
                    "Sıfır",
                    "Boş string",
                    "Tanımlanmamış değer",
                    "false"
                ],
                correct: 2,
                explanation: "undefined, JavaScript'te 'tanımlanmamış değer' anlamına gelen özel bir değerdir."
            },
            {
                id: 70,
                question: "Array.from({length: 3}, (_, i) => i * 2) komutunun sonucu nedir?",
                choices: [
                    "[0, 2, 4]",
                    "[2, 4, 6]",
                    "[0, 1, 2]",
                    "[1, 2, 3]"
                ],
                correct: 0,
                explanation: "Array.from ile 3 elemanlı array oluşturulur, her index 2 ile çarpılır: 0*2=0, 1*2=2, 2*2=4"
            },
            {
                id: 71,
                question: "JavaScript'te try-catch bloğu neyi yapar?",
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
                question: "[1,2,3].push(4) işleminden sonra array nasıl olur?",
                choices: [
                    "[1, 2, 3]",
                    "[1, 2, 3, 4]",
                    "[4, 1, 2, 3]",
                    "Hata verir"
                ],
                correct: 1,
                explanation: "push() metodu array'in sonuna eleman ekler."
            },
            {
                id: 73,
                question: "JavaScript'te global değişkene erişmek için hangi obje kullanılır?",
                choices: [
                    "global",
                    "window",
                    "document",
                    "this"
                ],
                correct: 1,
                explanation: "Tarayıcıda global değişkenler 'window' objesi üzerinden erişilebilir."
            },
            {
                id: 74,
                question: "'hello world'.split(' ') komutunun sonucu nedir?",
                choices: [
                    "['hello', 'world']",
                    "['h', 'e', 'l', 'l', 'o', ' ', 'w', 'o', 'r', 'l', 'd']",
                    "'hello' 'world'",
                    "hello world"
                ],
                correct: 0,
                explanation: "split(' ') metodu string'i boşluklardan böler ve array döndürür."
            },
            {
                id: 75,
                question: "Arrow function'ın doğru yazılımı hangisidir?",
                choices: [
                    "const func = function() => {}",
                    "const func = () => {}",
                    "const func => () => {}",
                    "const func = -> {}"
                ],
                correct: 1,
                explanation: "Arrow function const func = () => {} şeklinde yazılır."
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
                question: "JavaScript öğrenme sürecini doğru sıraya dizin:",
                items: [
                    "İleri seviye konular (ES6+, async/await)",
                    "Temel sözdizimi (değişkenler, operatörler)",
                    "Kontrol yapıları (if-else, döngüler)",
                    "Veri yapıları (array, object)"
                ],
                correctOrder: [1, 2, 3, 0],
                explanation: "JavaScript öğreniminde önce temel sözdizimi, sonra kontrol yapıları, veri yapıları ve en son ileri konular öğrenilir."
            },
            {
                id: 77,
                question: "Bir JavaScript programının çalışma sırasını doğru şekilde sıralayın:",
                items: [
                    "Kodun çalıştırılması",
                    "Sözdizimi kontrolü",
                    "Kodun yazılması",
                    "Parsing (ayrıştırma)"
                ],
                correctOrder: [2, 1, 3, 0],
                explanation: "Önce kod yazılır, sözdizimi kontrol edilir, parse edilir ve çalıştırılır."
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
                    "Fonksiyonu tanımlama",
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
                    "Console.log ile kontrol",
                    "Kodu test etme"
                ],
                correctOrder: [2, 1, 0, 3],
                explanation: "Console.log ile kontrol edilir, hata bulunur, düzeltilir ve kod test edilir."
            },
            {
                id: 81,
                question: "Array işlemlerini doğru sıraya koyun:",
                items: [
                    "Array'e eleman ekleme (push)",
                    "Boş array oluşturma",
                    "Array elemanlarını yazdırma",
                    "Array uzunluğunu kontrol etme"
                ],
                correctOrder: [1, 0, 3, 2],
                explanation: "Önce array oluşturulur, eleman eklenir, uzunluk kontrol edilir, yazdırılır."
            },
            {
                id: 82,
                question: "For döngüsü yapısını sıralayın:",
                items: [
                    "Döngü gövdesi",
                    "for anahtar kelimesi",
                    "Başlangıç değeri",
                    "Koşul ve artırma"
                ],
                correctOrder: [1, 2, 3, 0],
                explanation: "for -> başlangıç -> koşul ve artırma -> döngü gövdesi sıralaması doğrudur."
            },
            {
                id: 83,
                question: "String işlemlerini mantıklı sıraya dizin:",
                items: [
                    "String'i büyük harfe çevirme",
                    "String tanımlama",
                    "String uzunluğunu bulma",
                    "String'i konsola yazdırma"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "Önce string tanımlanır, uzunluk bulunur, büyük harfe çevrilir, yazdırılır."
            },
            {
                id: 84,
                question: "Kullanıcıdan veri alma sürecini sıralayın:",
                items: [
                    "Veriyi uygun tipe çevirme",
                    "prompt() ile veri alma",
                    "Kullanıcıya mesaj gösterme",
                    "Veriyi işleme"
                ],
                correctOrder: [2, 1, 0, 3],
                explanation: "Önce mesaj gösterilir, prompt ile alınır, uygun tipe çevrilir, işlenir."
            },
            {
                id: 85,
                question: "Conditional (koşullu) yapıları karmaşıklık sırasına göre dizin:",
                items: [
                    "if-else if-else",
                    "Basit if",
                    "Switch-case",
                    "if-else"
                ],
                correctOrder: [1, 3, 0, 2],
                explanation: "Basit if -> if-else -> if-else if-else -> switch-case karmaşıklık sırasıdır."
            },
            {
                id: 86,
                question: "Event handling sürecini sıralayın:",
                items: [
                    "Event listener fonksiyonu yazma",
                    "HTML element'i seçme",
                    "Event'in tetiklenmesi",
                    "addEventListener() çağırma"
                ],
                correctOrder: [1, 0, 3, 2],
                explanation: "Element seçilir, callback yazılır, listener eklenir, event tetiklenir."
            },
            {
                id: 87,
                question: "Asynchronous programlama kavramlarını öğrenme sırasına dizin:",
                items: [
                    "async/await",
                    "Callback functions",
                    "Promise",
                    "Event loop"
                ],
                correctOrder: [1, 3, 2, 0],
                explanation: "Önce callback'ler, event loop, Promise'ler ve en son async/await öğrenilir."
            },
            {
                id: 88,
                question: "DOM manipulation sürecini sıralayın:",
                items: [
                    "Element'i değiştirme",
                    "Element'i seçme",
                    "Değişikliği DOM'a uygulama",
                    "Sayfanın yüklenmesini bekleme"
                ],
                correctOrder: [3, 1, 0, 2],
                explanation: "Sayfa yüklenir, element seçilir, değiştirilir, DOM'a uygulanır."
            },
            {
                id: 89,
                question: "API çağrısı sürecini sıralayın:",
                items: [
                    "Response'u işleme",
                    "fetch() ile istek gönderme",
                    "API endpoint'ini belirleme",
                    "Error handling"
                ],
                correctOrder: [2, 1, 0, 3],
                explanation: "Endpoint belirlenir, fetch ile istek gönderilir, response işlenir, hata kontrolü yapılır."
            },
            {
                id: 90,
                question: "Object-oriented programming kavramlarını öğrenme sırasına dizin:",
                items: [
                    "Inheritance (Kalıtım)",
                    "Object ve Property",
                    "Class tanımlama",
                    "Constructor function"
                ],
                correctOrder: [1, 3, 2, 0],
                explanation: "Önce object/property, constructor, class tanımlama, en son inheritance öğrenilir."
            },
            {
                id: 91,
                question: "Modern JavaScript module sistemi öğrenme sırasını dizin:",
                items: [
                    "Named export/import",
                    "Module kavramı",
                    "Default export/import",
                    "Dynamic import"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "Module kavramı, default export/import, named export/import, dynamic import sırasıyla öğrenilir."
            },
            {
                id: 92,
                question: "Testing (test yazma) sürecini sıralayın:",
                items: [
                    "Test'leri çalıştırma",
                    "Test framework'ü seçme",
                    "Test case'leri yazma",
                    "Fonksiyonları test etme"
                ],
                correctOrder: [1, 2, 3, 0],
                explanation: "Framework seçilir, test case'ler yazılır, fonksiyonlar test edilir, testler çalıştırılır."
            },
            {
                id: 93,
                question: "Web development süreci için teknolojileri öğrenme sırasını dizin:",
                items: [
                    "Framework'ler (React, Vue)",
                    "HTML/CSS temeleri",
                    "Vanilla JavaScript",
                    "Build tools (Webpack, Vite)"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "HTML/CSS, vanilla JS, framework'ler, build tools sırasıyla öğrenilir."
            },
            {
                id: 94,
                question: "Package management sürecini sıralayın:",
                items: [
                    "npm install ile paket yükleme",
                    "package.json oluşturma",
                    "Paketi kodda kullanma",
                    "Dependency'leri belirleme"
                ],
                correctOrder: [1, 3, 0, 2],
                explanation: "package.json oluşturulur, dependency'ler belirlenir, paketler yüklenir, kodda kullanılır."
            },
            {
                id: 95,
                question: "Performance optimization sürecini sıralayın:",
                items: [
                    "Optimizasyon uygulama",
                    "Performance ölçme",
                    "Bottleneck'leri belirleme",
                    "Sonuçları test etme"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "Performance ölçülür, bottleneck'ler belirlenir, optimizasyon uygulanır, sonuçlar test edilir."
            },
            {
                id: 96,
                question: "Git workflow sürecini sıralayın:",
                items: [
                    "Commit mesajı yazma",
                    "Değişiklikleri stage'e alma",
                    "Repository'yi clone etme",
                    "Push ile remote'a gönderme"
                ],
                correctOrder: [2, 1, 0, 3],
                explanation: "Repository clone edilir, değişiklikler stage'e alınır, commit mesajı yazılır, push edilir."
            },
            {
                id: 97,
                question: "Code review sürecini sıralayın:",
                items: [
                    "Feedback'i implement etme",
                    "Pull request oluşturma",
                    "Code'u review etme",
                    "Merge işlemi"
                ],
                correctOrder: [1, 2, 0, 3],
                explanation: "PR oluşturulur, kod review edilir, feedback implement edilir, merge edilir."
            },
            {
                id: 98,
                question: "Progressive Web App geliştirme sürecini sıralayın:",
                items: [
                    "Service Worker ekleme",
                    "Web App Manifest oluşturma",
                    "HTTPS kurulumu",
                    "Offline functionality"
                ],
                correctOrder: [2, 1, 0, 3],
                explanation: "HTTPS kurulur, manifest oluşturulur, service worker eklenir, offline özellik implement edilir."
            },
            {
                id: 99,
                question: "JavaScript projesinde deployment sürecini sıralayın:",
                items: [
                    "Production build oluşturma",
                    "Hosting platformunu seçme",
                    "Environment variable'ları ayarlama",
                    "Domain/SSL konfigürasyonu"
                ],
                correctOrder: [1, 0, 2, 3],
                explanation: "Platform seçilir, build oluşturulur, env variable'lar ayarlanır, domain/SSL konfigüre edilir."
            },
            {
                id: 100,
                question: "Full-stack JavaScript developer olma yolunu sıralayın:",
                items: [
                    "Backend (Node.js) öğrenme",
                    "Frontend JavaScript ustalaşma",
                    "Database işlemleri",
                    "DevOps ve deployment"
                ],
                correctOrder: [1, 0, 2, 3],
                explanation: "Frontend JS, backend Node.js, database işlemleri, DevOps sırasıyla öğrenilir."
            }
        ]
    }
};