        // Kengaytirilgan ma'lumotlar bazasi
        const database = {
            // HTML (20 ta)
            html: [
                { q: "HTML qisqartmasi nima?", a: ["Hyper Text Markup Language", "High Tech Multi Language", "Hyper Tabular Markup Link", "Home Tool Markup Language"], c: 0 },
                { q: "Eng katta sarlavha qaysi?", a: ["<head>", "<h6>", "<h1>", "<h4>"], c: 2 },
                { q: "Rasm qo'shish uchun to'g'ri teg?", a: ["<image>", "<img>", "<picture>", "<src>"], c: 1 },
                { q: "Yangi qatorga o'tish tegi?", a: ["<lb>", "<break>", "<br>", "<hr>"], c: 2 },
                { q: "Havola (link) yaratish uchun?", a: ["<a href='...'>", "<a>", "<link src='...'>", "<url>"], c: 0 },
                { q: "Tartiblangan ro'yxat qaysi?", a: ["<ul>", "<li>", "<ol>", "<list>"], c: 2 },
                { q: "Input turini parollar uchun nima deb yozamiz?", a: ["text", "password", "hidden", "code"], c: 1 },
                { q: "HTMLda sharh yozish?", a: ["// comment", "/* comment */", "<!...........-->", "' comment"], c: 2 },
                { q: "Qaysi teg qalin matn hosil qiladi?", a: ["<bold>", "<strong>", "<italic>", "<big>"], c: 1 },
                { q: "Table'da qator yaratish tegi?", a: ["<td>", "<th>", "<tr>", "<table-row>"], c: 2 },
                { q: "Drop-down ro'yxat yaratish uchun?", a: ["<input type='list'>", "<select>", "<list>", "<dropdown>"], c: 1 },
                { q: "Inline elementni toping?", a: ["<div>", "<span>", "<h1>", "<p>"], c: 1 },
                { q: "Sahifa sarlavhasi (title) qayerda yoziladi?", a: ["<body>", "<meta>", "<head>", "<footer>"], c: 2 },
                { q: "Kema yoki Canvas qaysi versiyada qo'shilgan?", a: ["HTML 4", "XHTML", "HTML 5", "HTML 2"], c: 2 },
                { q: "Musiqa qo'shish tegi?", a: ["<sound>", "<audio>", "<music>", "<mp3>"], c: 1 },
                { q: "Forma yuborish metodi?", a: ["GET/POST", "SEND", "GIVE", "SUBMIT"], c: 0 },
                { q: "Tugma yaratish tegi?", a: ["<input type='button'>", "<button>", "Ikkala javob ham to'g'ri", "Ikkala javob ham xato"], c: 2 },
                { q: "Matn maydoni (textarea) atributi?", a: ["rows/cols", "width/height", "size", "length"], c: 0 },
                { q: "Semantik tegni toping?", a: ["<div>", "<span>", "<article>", "<b>"], c: 2 },
                { q: "Meta ma'lumotlar qayerda?", a: ["<meta>", "<head>", "Ikkala javob ham to'g'ri", "<footer>"], c: 2 }
            ],
            // CSS (20 ta)
            css: [
                { q: "CSS qisqartmasi?", a: ["Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets", "Computer Style Sheets"], c: 1 },
                { q: "Tashqi CSS qanday ulanadi?", a: ["<style src='...'>", "<link rel='stylesheet' href='...'>", "<css>", "<script>"], c: 1 },
                { q: "ID selektori qaysi belgi bilan yoziladi?", a: [".", "#", "*", "@"], c: 1 },
                { q: "Fon rangini o'zgartirish?", a: ["color", "bg-color", "background-color", "text-background"], c: 2 },
                { q: "Matnni o'rtaga keltirish?", a: ["align: center", "text-align: center", "margin: center", "vertical-align: center"], c: 1 },
                { q: "Shrift turini o'zgartirish?", a: ["font-style", "font-family", "font-weight", "text-font"], c: 1 },
                { q: "Element atrofidagi tashqi bo'shliq?", a: ["padding", "margin", "border", "spacing"], c: 1 },
                { q: "Element ichidagi bo'shliq?", a: ["margin", "padding", "gap", "distance"], c: 1 },
                { q: "Havolaning ostidagi chiziqni yo'qotish?", a: ["text-decoration: none", "underline: none", "text-style: none", "decoration: none"], c: 0 },
                { q: "Border qalinligi qanday beriladi?", a: ["border-width", "border-thickness", "border-size", "bw"], c: 0 },
                { q: "Position: absolute nima asosida joylashadi?", a: ["O'zidan oldingi element", "Parent element", "Brauzer oynasi", "Body"], c: 1 },
                { q: "Flexboxda elementlarni qatorga terish?", a: ["flex-direction: row", "display: block", "align-content", "flex-wrap"], c: 0 },
                { q: "Z-index nima qiladi?", a: ["Kattalashtiradi", "Qatlamlar ketma-ketligi", "Rang beradi", "O'ngga suradi"], c: 1 },
                { q: "Media query nima uchun?", a: ["Video qo'shish", "Adaptiv dizayn", "Rang berish", "Animatsiya"], c: 1 },
                { q: "Qaysi xususiyat elementni ko'rinmas qiladi?", a: ["display: none", "visibility: hidden", "Har ikkisi", "Opacity: 0.5"], c: 2 },
                { q: "CSS da o'lchov birligi emas?", a: ["px", "em", "rem", "kg"], c: 3 },
                { q: "Hover nima?", a: ["Animatsiya", "Holat (psevdo-class)", "Funksiya", "Rang"], c: 1 },
                { q: "Qaysi xususiyat matn rangini o'zgartiradi?", a: ["text-color", "font-color", "color", "bgcolor"], c: 2 },
                { q: "Grid layoutda ustunlar oralig'i?", a: ["grid-gap", "grid-column-gap", "gap", "Barchasi"], c: 3 },
                { q: "CSS fayl kengaytmasi?", a: [".css", ".style", ".cs", ".scss"], c: 0 }
            ],
            // JavaScript (20 ta)
            js: [
                { q: "JavaScriptda o'zgaruvchi e'lon qilish?", a: ["var", "let", "const", "Barchasi"], c: 3 },
                { q: "Ichki JS qayerga yoziladi?", a: ["<script>", "<js>", "<javascript>", "<body>"], c: 0 },
                { q: "Alert oynasi nima qiladi?", a: ["Xabar chiqaradi", "O'chiradi", "Tasdiqlaydi", "Kiritadi"], c: 0 },
                { q: "Funksiya qanday yaratiladi?", a: ["function myFunc()", "def myFunc()", "func myFunc()", "new Function()"], c: 0 },
                { q: "Qaysi operator tenglikni tekshiradi?", a: ["=", "==", "===", "Ikkala (== va ===)"], c: 3 },
                { q: "Massiv qaysi qavsda yoziladi?", a: ["()", "{}", "[]", "<>"], c: 2 },
                { q: "DOM nima?", a: ["Document Object Model", "Data Object Mode", "Digital Office Mail", "Hech narsa"], c: 0 },
                { q: "Click hodisasi qanday qo'shiladi?", a: ["onclick", "click()", "addEventListener('click')", "Ikkala (onclick va addEventListener)"], c: 3 },
                { q: "Siklni (loop) toping?", a: ["for", "while", "do...while", "Barchasi"], c: 3 },
                { q: "Console.log() nima uchun?", a: ["Ekranga yozish", "Debug qilish", "Xato chiqarish", "Hech narsa"], c: 1 },
                { q: "Math.random() nima qaytaradi?", a: ["0 va 1 oralig'ida son", "0 va 100 oralig'ida", "Butun son", "Faqat 1"], c: 0 },
                { q: "Obyekt qanday yaratiladi?", a: ["var obj = []", "var obj = {}", "var obj = ()", "var obj = ''"], c: 1 },
                { q: "Typeof nima?", a: ["Tipni o'zgartiradi", "Tipni aniqlaydi", "Yangi tip", "Hech narsa"], c: 1 },
                { q: "JSON nima?", a: ["JavaScript Object Notation", "Java Object New", "Just Simple Object", "None"], c: 0 },
                { q: "JavaScript qachon yaratilgan?", a: ["1995", "1991", "2000", "2005"], c: 0 },
                { q: "parseInt() nima qiladi?", a: ["Matnni songa aylantiradi", "Sonni matnga", "Butun son qaytaradi", "A va C"], c: 3 },
                { q: "Array.length xususiyati?", a: ["Elementlar soni", "Oxirgi indeks", "Massiv uzunligi", "A va C"], c: 3 },
                { q: "this kalit so'zi nimaga ishora qiladi?", a: ["Global obyekt", "Hozirgi obyekt", "Funksiya", "Window"], c: 1 },
                { q: "setTimeout() nima uchun?", a: ["Interval", "Kechikish", "Loop", "Animatsiya"], c: 1 },
                { q: "Promise nima?", a: ["Va'da", "Asinxron operatsiya", "Callback", "Funksiya"], c: 1 }
            ],
            // Python (30 ta)
            python: [
                { q: "Python da konsolga chiqarish?", a: ["console.log()", "print()", "echo", "cout"], c: 1 },
                { q: "Python fayl kengaytmasi?", a: [".py", ".python", ".pt", ".p"], c: 0 },
                { q: "List qanday yaratiladi?", a: ["[]", "{}", "()", "<>"], c: 0 },
                { q: "Dictionary qanday yaratiladi?", a: ["[]", "{}", "()", "dict()"], c: 1 },
                { q: "if sharti qanday yoziladi?", a: ["if x == 5:", "if (x == 5)", "if x = 5:", "if x == 5 then"], c: 0 },
                { q: "for sikli qanday yoziladi?", a: ["for i in range(5):", "for (i=0;i<5;i++)", "foreach i in 5", "for i=0 to 5"], c: 0 },
                { q: "Funksiya yaratish?", a: ["def myFunc():", "function myFunc():", "func myFunc():", "def myFunc();"], c: 0 },
                { q: "Python da kommentariya?", a: ["// comment", "/* comment */", "# comment", "' comment"], c: 2 },
                { q: "input() nima qiladi?", a: ["Chiqarish", "Kiritish", "O'chirish", "Yopish"], c: 1 },
                { q: "len() funksiyasi?", a: ["Uzunlik", "Kenglik", "Hajm", "Rang"], c: 0 },
                { q: "Python da type() nima?", a: ["Turni o'zgartirish", "Turni aniqlash", "Yangi tip", "Hech narsa"], c: 1 },
                { q: "append() metodi qaysi ma'lumot turiga tegishli?", a: ["tuple", "list", "dict", "set"], c: 1 },
                { q: "Tuple o'zgarmasmi?", a: ["Ha", "Yo'q", "Faqat ba'zi hollarda", "Bilmayman"], c: 0 },
                { q: "import math nima?", a: ["Modul yuklash", "Funksiya yaratish", "O'zgaruvchi", "Sikl"], c: 0 },
                { q: "Python da klass yaratish?", a: ["class MyClass:", "Class MyClass:", "class MyClass{}", "MyClass class:"], c: 0 },
                { q: "try...except nima uchun?", a: ["Xatolarni boshqarish", "Sikl", "Shart", "Funksiya"], c: 0 },
                { q: "Python da and operatori?", a: ["&&", "and", "&", "AND"], c: 1 },
                { q: "None nima?", a: ["0", "False", "Bo'sh qiymat", "null"], c: 2 },
                { q: "floor division operatori?", a: ["/", "//", "%", "**"], c: 1 },
                { q: "set() qanday ma'lumot turi?", a: ["Tartibli", "Tartibsiz unikal", "O'zgarmas", "Ro'yxat"], c: 1 },
                { q: "pop() metodi nima qiladi?", a: ["Qo'shadi", "O'chiradi", "Tozalaydi", "Saralaydi"], c: 1 },
                { q: "Python da lambda nima?", a: ["Funksiya", "Anonim funksiya", "Sikl", "Shart"], c: 1 },
                { q: "pip nima?", a: ["Paket menejeri", "Python versiyasi", "IDE", "Debugger"], c: 0 },
                { q: "__init__ nima?", a: ["Konstruktor", "Destruktor", "Metod", "O'zgaruvchi"], c: 0 },
                { q: "self kalit so'zi?", a: ["Obyektga ishora", "Klassga ishora", "Modulga", "Hech narsa"], c: 0 },
                { q: "Python da quvvat (daraja) operatori?", a: ["^", "**", "pow()", "B va C"], c: 3 },
                { q: "global kalit so'zi?", a: ["Lokal o'zgaruvchi", "Global o'zgaruvchi", "Statik", "Final"], c: 1 },
                { q: "with open() nima uchun?", a: ["Fayl ochish", "Yopish", "O'qish", "Yozish"], c: 0 },
                { q: "Python da list comprehension?", a: ["[i for i in range(5)]", "list(i for i)", "for i in list", "Barchasi"], c: 0 },
                { q: "Python 3 chiqarilgan yil?", a: ["2000", "2008", "2015", "2020"], c: 1 }
            ],
            // C++ (30 ta)
            cpp: [
                { q: "C++ da chiqarish operatori?", a: ["cout <<", "print()", "console.log", "System.out"], c: 0 },
                { q: "C++ fayl kengaytmasi?", a: [".c", ".cpp", ".cxx", ".B va C"], c: 3 },
                { q: "Main funksiya qaytish tipi?", a: ["void", "int", "bool", "string"], c: 1 },
                { q: "C++ da kiritish operatori?", a: ["cin >>", "input()", "scanf", "read()"], c: 0 },
                { q: "Namespace nima uchun?", a: ["Nomlar to'qnashuvini oldini olish", "Kutubxona", "Funksiya", "O'zgaruvchi"], c: 0 },
                { q: "C++ da kommentariya?", a: ["// comment", "/* comment */", "# comment", "A va B"], c: 3 },
                { q: "new operatori nima qiladi?", a: ["Xotira ajratadi", "O'chiradi", "Yangi obyekt", "Yangilaydi"], c: 0 },
                { q: "delete operatori?", a: ["Xotirani bo'shatadi", "O'chiradi", "Tozalaydi", "Yangi"], c: 0 },
                { q: "Class a'zolari default nima?", a: ["public", "private", "protected", "static"], c: 1 },
                { q: "C++ da virtual funksiya?", a: ["Polimorfizm", "Enkapsulatsiya", "Abstraktsiya", "Meros"], c: 0 },
                { q: "Stack vs Heap?", a: ["Tez/ sekin", "Kichik/ katta", "Avtomatik/ qo'lda", "Barchasi"], c: 3 },
                { q: "Pointer qanday e'lon qilinadi?", a: ["int *p", "int &p", "int p*", "pointer int p"], c: 0 },
                { q: "Reference qanday?", a: ["int &ref = x", "int *ref", "int ref&", "&int ref"], c: 0 },
                { q: "C++ da konstruktor?", a: ["Klass nomi bilan", "init()", "constructor()", "__init__"], c: 0 },
                { q: "Destruktor ~ belgisi?", a: ["+", "-", "~", "!"], c: 2 },
                { q: "namespace std nima?", a: ["Standard kutubxona", "O'z namespace", "Funksiya", "Makros"], c: 0 },
                { q: "#include nima?", a: ["Preprocessor", "Kutubxona", "Funksiya", "O'zgaruvchi"], c: 0 },
                { q: "C++ da satr turi?", a: ["string", "char[]", "String", "A va B"], c: 3 },
                { q: "Vector qaysi kutubxonada?", a: ["<vector>", "<list>", "<array>", "<std>"], c: 0 },
                { q: "auto kalit so'zi?", a: ["Avtomatik tip", "Avtomatik o'zgaruvchi", "Sikl", "Hech narsa"], c: 0 },
                { q: "nullptr nima?", a: ["0", "NULL", "Bo'sh pointer", "Barchasi"], c: 2 },
                { q: "C++ 11 chiqarilgan yil?", a: ["2008", "2011", "2014", "2017"], c: 1 },
                { q: "Range-based for loop?", a: ["for (int x : arr)", "for each", "for (i=0; i<n; i++)", "foreach"], c: 0 },
                { q: "const int x = 5; x o'zgarmasmi?", a: ["Ha", "Yo'q", "Faqat klassda", "Bilmayman"], c: 0 },
                { q: "C++ da struct vs class?", a: ["public/private default", "Hech farq", "Struct faqat ma'lumot", "Class faqat metod"], c: 0 },
                { q: "Enum nima?", a: ["Sanab o'tilgan tur", "O'zgaruvchi", "Funksiya", "Makros"], c: 0 },
                { q: "sizeof() nima qaytaradi?", a: ["Bayt hajmi", "Element soni", "Uzunlik", "Indeks"], c: 0 },
                { q: "C++ da qator (array) indeksi?", a: ["0 dan", "1 dan", "n dan", "ixtiyoriy"], c: 0 },
                { q: "std::sort() qayerda?", a: ["<algorithm>", "<sort>", "<vector>", "<array>"], c: 0 },
                { q: "C++ tili yaratilgan yil?", a: ["1979", "1983", "1990", "1995"], c: 1 }
            ],
            // C# (30 ta)
            csharp: [
                { q: "C# da konsolga chiqarish?", a: ["Console.WriteLine()", "cout", "print()", "System.out"], c: 0 },
                { q: "C# fayl kengaytmasi?", a: [".cs", ".csharp", ".c#", ".csx"], c: 0 },
                { q: "Main metodi qanday?", a: ["static void Main()", "void main()", "Main()", "public static void Main()"], c: 3 },
                { q: "C# da string interpolyatsiyasi?", a: ["$'{x}'", "'{x}'", "f'{x}'", "format(x)"], c: 0 },
                { q: "C# da null birlashtiruvchi operator?", a: ["??", "?:", "?.", "!"], c: 0 },
                { q: "C# da namespace nima?", a: ["Kodni tashkillashtirish", "Kutubxona", "Funksiya", "O'zgaruvchi"], c: 0 },
                { q: "using direktivasi?", a: ["Kutubxona ulash", "Kod yozish", "Sharh", "Makros"], c: 0 },
                { q: "C# da class yaratish?", a: ["class MyClass {}", "Class MyClass {}", "public class MyClass", "A va C"], c: 3 },
                { q: "C# da property?", a: ["get; set;", "field", "attribute", "prop"], c: 0 },
                { q: "C# da array yaratish?", a: ["int[] arr = new int[5];", "int arr[] = new int[5];", "Array int arr;", "int arr = int[5];"], c: 0 },
                { q: "List<T> qayerda?", a: ["System.Collections.Generic", "System.Collections", "System.Linq", "System"], c: 0 },
                { q: "C# da LINQ nima?", a: ["So'rov tili", "Ma'lumotlar bazasi", "Kolleksiyalar", "Funksiya"], c: 0 },
                { q: "C# da async/await?", a: ["Asinxron dasturlash", "Sinxron", "Parallel", "Ko'p vazifali"], c: 0 },
                { q: "C# da delegate nima?", a: ["Funksiya ko'rsatkichi", "Event", "Class", "Interface"], c: 0 },
                { q: "C# da event?", a: ["Hodisa", "Funksiya", "Property", "Field"], c: 0 },
                { q: "C# da exception handling?", a: ["try-catch-finally", "try-except", "catch-throw", "try-catch"], c: 0 },
                { q: "C# da interface?", a: ["Kontrakt", "Class", "Abstract class", "Struct"], c: 0 },
                { q: "C# da abstract class?", a: ["Instance olinmaydi", "Instance olinadi", "Faqat metod", "Faqat property"], c: 0 },
                { q: "C# da virtual metod?", a: ["Override qilish mumkin", "Override qilib bo'lmaydi", "Sealed", "Static"], c: 0 },
                { q: "C# da sealed kalit so'zi?", a: ["Meros olishni taqiqlaydi", "Yopiq klass", "Yakuniy", "Static"], c: 0 },
                { q: "C# da record turlari?", a: ["Ma'lumotlarni saqlash", "Class o'xshash", "Immutable", "Barchasi"], c: 3 },
                { q: "C# da struct vs class?", a: ["Value/ reference type", "Stack/ heap", "Tez/ sekin", "Barchasi"], c: 3 },
                { q: "C# da .NET Framework?", a: ["Platforma", "Dasturlash tili", "IDE", "Kutubxona"], c: 0 },
                { q: "C# da garbage collector?", a: ["Xotirani boshqarish", "Tozalash", "Yig'ish", "Optimizatsiya"], c: 0 },
                { q: "C# da out parametri?", a: ["Qiymat qaytaradi", "Ma'lumot uzatadi", "Ref o'xshash", "Barchasi"], c: 0 },
                { q: "C# da ref parametri?", a: ["Manzil bo'yicha uzatish", "Qiymat bo'yicha", "O'zgaruvchi", "Doimiy"], c: 0 },
                { q: "C# da using statement?", a: ["Resurslarni boshqarish", "Kutubxona ulash", "Kod bloki", "Dispose"], c: 0 },
                { q: "C# da partial class?", a: ["Klassni qismlarga bo'lish", "To'liq klass", "Yarim klass", "Mavhum klass"], c: 0 },
                { q: "C# da extension method?", a: ["Mavjud klassga metod qo'shish", "Yangi klass", "Static metod", "Instance metod"], c: 0 },
                { q: "C# yaratilgan yil?", a: ["2000", "2002", "2005", "2010"], c: 0 }
            ],
            // PHP (30 ta)
            php: [
                { q: "PHP nima?", a: ["Server-side til", "Client-side til", "Database", "Framework"], c: 0 },
                { q: "PHP fayl kengaytmasi?", a: [".php", ".ph", ".phtml", ".php3"], c: 0 },
                { q: "PHP da echo nima?", a: ["Chiqarish", "Kiritish", "O'chirish", "Yaratish"], c: 0 },
                { q: "PHP da o'zgaruvchi belgisi?", a: ["$", "@", "&", "%"], c: 0 },
                { q: "PHP da string birlashtirish?", a: [".", "+", "&", ","], c: 0 },
                { q: "PHP da array yaratish?", a: ["array()", "[]", "List()", "A va B"], c: 3 },
                { q: "PHP da session start?", a: ["session_start()", "start_session()", "Session::start()", "$_SESSION"], c: 0 },
                { q: "PHP da cookie yaratish?", a: ["setcookie()", "cookie()", "makecookie()", "$_COOKIE"], c: 0 },
                { q: "PHP da GET ma'lumotlari?", a: ["$_GET", "$_POST", "$_REQUEST", "$_INPUT"], c: 0 },
                { q: "PHP da POST ma'lumotlari?", a: ["$_GET", "$_POST", "$_REQUEST", "$_INPUT"], c: 1 },
                { q: "PHP da include vs require?", a: ["Warning/ Fatal error", "Shartli/ majburiy", "Tez/ sekin", "Farqi yo'q"], c: 0 },
                { q: "PHP da fayl yozish?", a: ["fopen()", "fwrite()", "file_put_contents()", "Barchasi"], c: 3 },
                { q: "PHP da JSON encode?", a: ["json_encode()", "json_decode()", "encode_json()", "toJson()"], c: 0 },
                { q: "PHP da class yaratish?", a: ["class MyClass {}", "Class MyClass {}", "new class", "MyClass class"], c: 0 },
                { q: "PHP da constructor?", a: ["__construct()", "construct()", "MyClass()", "init()"], c: 0 },
                { q: "PHP da destructor?", a: ["__destruct()", "destruct()", "~MyClass()", "delete()"], c: 0 },
                { q: "PHP da inheritance?", a: ["extends", "implements", "inherits", ":"], c: 0 },
                { q: "PHP da interface?", a: ["interface", "contract", "abstract", "implements"], c: 0 },
                { q: "PHP da trait?", a: ["Kod qayta ishlatish", "Class", "Interface", "Abstract"], c: 0 },
                { q: "PHP da namespace?", a: ["namespace", "using", "import", "from"], c: 0 },
                { q: "PHP da PDO nima?", a: ["Database abstraction", "PHP Data Objects", "MySQL driver", "A va B"], c: 3 },
                { q: "PHP da mysql_* funksiyalari?", a: ["Eskirgan", "Yang", "Tez", "Xavfsiz"], c: 0 },
                { q: "PHP da prepared statements?", a: ["SQL injection oldini olish", "Tezlik", "Optimizatsiya", "Debug"], c: 0 },
                { q: "PHP da foreach?", a: ["Massivlar uchun sikl", "For sikl", "While", "Do while"], c: 0 },
                { q: "PHP da global o'zgaruvchi?", a: ["global", "$GLOBALS", "static", "A va B"], c: 3 },
                { q: "PHP da static metod?", a: ["Klassga tegishli", "Obyektga tegishli", "Instance", "Heap"], c: 0 },
                { q: "PHP da final kalit so'zi?", a: ["Override qilib bo'lmaydi", "Yakuniy klass", "Yakuniy metod", "Barchasi"], c: 3 },
                { q: "PHP da abstract class?", a: ["Instance olinmaydi", "Instance olinadi", "Faqat metodlar", "Faqat property"], c: 0 },
                { q: "PHP da magic methods?", a: ["__construct", "__destruct", "__call", "Barchasi"], c: 3 },
                { q: "PHP yaratilgan yil?", a: ["1994", "1995", "2000", "2005"], c: 0 }
            ],
            // Kiber xavfsizlik (30 ta)
            cybersecurity: [
                { q: "Kiber xavfsizlik nima?", a: ["Ma'lumotlarni himoya qilish", "Tarmoqni himoya qilish", "Hujumlardan saqlash", "Barchasi"], c: 3 },
                { q: "DDoS nima?", a: ["Xizmat ko'rsatishni rad etish", "Ma'lumot o'g'irlash", "Virus", "Parol topish"], c: 0 },
                { q: "Phishing nima?", a: ["Firibgarlik", "Xakerlik", "Kodlash", "Shifrlash"], c: 0 },
                { q: "Malware turlari?", a: ["Virus", "Worm", "Trojan", "Barchasi"], c: 3 },
                { q: "Firewall nima?", a: ["Tarmoq himoyasi", "Antivirus", "Brauzer", "Dastur"], c: 0 },
                { q: "VPN nima?", a: ["Virtual private network", "Shifrlash", "Anonimlik", "Barchasi"], c: 3 },
                { q: "2FA nima?", a: ["Ikki faktorli autentifikatsiya", "Parol", "Captcha", "Biometriya"], c: 0 },
                { q: "SQL injection nima?", a: ["Ma'lumotlar bazasiga hujum", "Web hujum", "Skript", "Fayl"], c: 0 },
                { q: "XSS nima?", a: ["Cross-site scripting", "Malware", "Virus", "Tarmoq hujumi"], c: 0 },
                { q: "MITM nima?", a: ["O'rtadagi odam", "Hujum turi", "Shifrlash", "Protokol"], c: 0 },
                { q: "SSL/TLS nima?", a: ["Shifrlash protokoli", "Tarmoq", "Veb", "Dastur"], c: 0 },
                { q: "Encryption nima?", a: ["Shifrlash", "Kodlash", "Parol", "Xavfsizlik"], c: 0 },
                { q: "Hashing nima?", a: ["Bir tomonlama shifrlash", "Ikki tomonlama", "Kodlash", "Siqish"], c: 0 },
                { q: "MD5 nima?", a: ["Hash funksiya", "Shifrlash", "Protokol", "Algoritm"], c: 0 },
                { q: "Brute force attack?", a: ["Parolni topish", "Hujum", "Kod sindirish", "Barchasi"], c: 3 },
                { q: "Social engineering?", a: ["Ijtimoiy muhandislik", "Firibgarlik", "Psixologik manipulyatsiya", "Barchasi"], c: 3 },
                { q: "Zero-day exploit?", a: ["Noma'lum zaiflik", "Yangi hujum", "Eski zaiflik", "Patched"], c: 0 },
                { q: "Botnet nima?", a: ["Zombi kompyuterlar tarmog'i", "Virus", "DDoS", "Malware"], c: 0 },
                { q: "Ransomware nima?", a: ["Fidya talab qiluvchi virus", "Shifrlovchi", "Blokirovka", "Barchasi"], c: 3 },
                { q: "Spyware nima?", a: ["Josuslik dasturi", "Virus", "Trojan", "Reclame"], c: 0 },
                { q: "Keylogger nima?", a: ["Tugmalarni qayd qilish", "Parol o'g'irlash", "Monitoring", "Barchasi"], c: 3 },
                { q: "Penetration testing?", a: ["Kirish testi", "Xavfsizlik auditi", "Hujum simulyatsiyasi", "Barchasi"], c: 3 },
                { q: "OWASP nima?", a: ["Web xavfsizlik tashkiloti", "Dastur", "Hujum", "Protokol"], c: 0 },
                { q: "CIA triad?", a: ["Confidentiality, Integrity, Availability", "Xavfsizlik modeli", "Ma'lumot xavfsizligi", "Barchasi"], c: 3 },
                { q: "Non-repudiation?", a: ["Inkor qilmaslik", "Audit", "Log", "Hisob"], c: 0 },
                { q: "AAA protocols?", a: ["Authentication, Authorization, Accounting", "Xavfsizlik", "Tarmoq", "Routing"], c: 0 },
                { q: "IDS/IPS nima?", a: ["Hujum aniqlash/ oldini olish", "Firewall", "Antivirus", "Tarmoq"], c: 0 },
                { q: "DMZ nima?", a: ["Demilitarized zone", "Tarmoq zonasi", "Xavfsizlik", "Server"], c: 0 },
                { q: "Symmetric encryption?", a: ["Bir kalitli shifrlash", "Ikki kalitli", "Ochiq kalitli", "Maxfiy"], c: 0 },
                { q: "Asymmetric encryption?", a: ["Ochiq/ yopiq kalit", "Bir kalitli", "Simmetrik", "Tez"], c: 0 }
            ],
            // Java (30 ta)
            java: [
                { q: "Java nima?", a: ["Dasturlash tili", "Platforma", "IDE", "A va B"], c: 3 },
                { q: "Java fayl kengaytmasi?", a: [".java", ".class", ".jar", ".jav"], c: 0 },
                { q: "JVM nima?", a: ["Java virtual machine", "Java kompilyator", "Java interpreter", "Java runtime"], c: 0 },
                { q: "JRE nima?", a: ["Java runtime environment", "Java development kit", "Java virtual machine", "Java compiler"], c: 0 },
                { q: "JDK nima?", a: ["Java development kit", "Java runtime", "Java virtual machine", "Java debugger"], c: 0 },
                { q: "Java da konsolga chiqarish?", a: ["System.out.println()", "console.log()", "print()", "cout"], c: 0 },
                { q: "Java da main metodi?", a: ["public static void main(String[] args)", "static void main()", "public void main()", "main()"], c: 0 },
                { q: "Java da primitiv turlar?", a: ["int, double, boolean", "Integer, Double", "String", "Object"], c: 0 },
                { q: "Java da array yaratish?", a: ["int[] arr = new int[5];", "int arr[] = new int[5];", "Array int arr;", "A va B"], c: 3 },
                { q: "ArrayList qayerda?", a: ["java.util", "java.lang", "java.io", "java.net"], c: 0 },
                { q: "Java da inheritance?", a: ["extends", "implements", "inherits", ":"], c: 0 },
                { q: "Java da interface?", a: ["implements", "extends", "interface", "A va C"], c: 3 },
                { q: "Java da abstraction?", a: ["abstract class", "interface", "final", "A va B"], c: 3 },
                { q: "Java da encapsulation?", a: ["private fields, public methods", "protected", "public", "default"], c: 0 },
                { q: "Java da polymorphism?", a: ["Overloading/ overriding", "Meros", "Kapsulalash", "Abstraktsiya"], c: 0 },
                { q: "Java da constructor?", a: ["Klass nomi bilan", "init()", "construct()", "__init__"], c: 0 },
                { q: "Java da default constructor?", a: ["Parametrsiz", "Parametrli", "Copy", "Static"], c: 0 },
                { q: "Java da this kalit so'zi?", a: ["Hozirgi obyekt", "Parent", "Child", "Klass"], c: 0 },
                { q: "Java da super kalit so'zi?", a: ["Parent klassga murojaat", "Child klass", "Obyekt", "Metod"], c: 0 },
                { q: "Java da final kalit so'zi?", a: ["O'zgarmas", "Yakuniy", "Meros olinmaydi", "Barchasi"], c: 3 },
                { q: "Java da static kalit so'zi?", a: ["Klassga tegishli", "Obyektga tegishli", "Instance", "Heap"], c: 0 },
                { q: "Java da package nima?", a: ["Kodni tashkillashtirish", "Kutubxona", "Fayl", "Modul"], c: 0 },
                { q: "Java da import nima?", a: ["Kutubxona ulash", "Kod yozish", "Package", "Class"], c: 0 },
                { q: "Java da exception handling?", a: ["try-catch-finally", "try-except", "catch-throw", "try-catch"], c: 0 },
                { q: "Java da checked vs unchecked?", a: ["Compile-time/ runtime", "Error/ exception", "IO/ Runtime", "Barchasi"], c: 0 },
                { q: "Java da multithreading?", a: ["Thread class", "Runnable interface", "Executor service", "Barchasi"], c: 3 },
                { q: "Java da synchronized?", a: ["Thread-safe", "Tez", "Sekin", "Parallel"], c: 0 },
                { q: "Java da collection framework?", a: ["List, Set, Map", "Array", "String", "Object"], c: 0 },
                { q: "Java da generics?", a: ["Parametrlangan turlar", "Generic class", "Generic method", "Barchasi"], c: 3 },
                { q: "Java yaratilgan yil?", a: ["1995", "1991", "2000", "2010"], c: 0 }
            ]
        };

        // Kategoriya ro'yxati (barcha 9 ta)
        const categories = [
            { id: 'html', name: 'HTML 5', icon: '🌐', count: 20 },
            { id: 'css', name: 'CSS 3', icon: '🎨', count: 20 },
            { id: 'js', name: 'JavaScript', icon: '⚡', count: 20 },
            { id: 'python', name: 'Python', icon: '🐍', count: 30 },
            { id: 'cpp', name: 'C++', icon: '⚙️', count: 30 },
            { id: 'csharp', name: 'C#', icon: '🔷', count: 30 },
            { id: 'php', name: 'PHP', icon: '🐘', count: 30 },
            { id: 'cybersecurity', name: 'Kiber xavfsizlik', icon: '🛡️', count: 30 },
            { id: 'java', name: 'Java', icon: '☕', count: 30 }
        ];

        // Kategoriyalarni sahifaga yuklash
        function renderCategories() {
            const container = document.getElementById('category-list');
            container.innerHTML = categories.map(cat => `
                <div class="cat-card" onclick="startQuiz('${cat.id}')">
                    <div class="cat-icon">${cat.icon}</div>
                    <h3>${cat.name}</h3>
                    <p>${cat.count} ta savol</p>
                </div>
            `).join('');
        }

        let currentCat = "";
        let currentIdx = 0;
        let userAns = [];
        let questions = [];

        function startQuiz(cat) {
            currentCat = cat;
            questions = database[cat];
            currentIdx = 0;
            userAns = new Array(questions.length).fill(null);

            document.getElementById('home-window').style.display = 'none';
            document.getElementById('quiz-window').style.display = 'block';
            document.getElementById('result-window').style.display = 'none';
            document.getElementById('cat-label').innerText = categories.find(c => c.id === cat).name + " Testi";

            render();
        }

        function render() {
            const data = questions[currentIdx];
            document.getElementById('q-text').innerText = `${currentIdx + 1}. ${data.q}`;
            document.getElementById('counter-label').innerText = `${currentIdx + 1}/${questions.length}`;

            const container = document.getElementById('opt-container');
            container.innerHTML = '';

            const nextBtn = document.getElementById('next-btn');
            const prevBtn = document.getElementById('prev-btn');

            nextBtn.disabled = userAns[currentIdx] === null;
            prevBtn.disabled = currentIdx === 0;
            nextBtn.innerText = currentIdx === questions.length - 1 ? "🏁 Natijani ko'rish" : "⏩ Keyingisi";

            data.a.forEach((opt, i) => {
                const div = document.createElement('div');
                div.className = 'option';
                div.innerText = opt;

                if (userAns[currentIdx] !== null) {
                    div.classList.add('disabled');
                    if (i === data.c) div.classList.add('correct');
                    else if (i === userAns[currentIdx]) div.classList.add('wrong');
                } else {
                    div.onclick = () => select(i);
                }
                container.appendChild(div);
            });

            document.getElementById('p-fill').style.width = `${((currentIdx + 1) / questions.length) * 100}%`;
        }

        function select(i) {
            userAns[currentIdx] = i;
            render();
        }

        function moveNext() {
            if (currentIdx < questions.length - 1) {
                currentIdx++;
                render();
            } else {
                finish();
            }
        }

        function moveBack() {
            if (currentIdx > 0) {
                currentIdx--;
                render();
            }
        }

        function finish() {
            const score = userAns.reduce((acc, ans, idx) => ans === questions[idx].c ? acc + 1 : acc, 0);
            document.getElementById('quiz-window').style.display = 'none';
            document.getElementById('result-window').style.display = 'block';
            document.getElementById('final-score').innerText = `${score}/${questions.length}`;
        }

        // Bosh sahifaga qaytish funksiyasi
        function goToHome() {
            if (confirm("Testni to'xtatib, bosh sahifaga qaytmoqchimisiz? Barcha javoblar o'chadi.")) {
                document.getElementById('quiz-window').style.display = 'none';
                document.getElementById('result-window').style.display = 'none';
                document.getElementById('home-window').style.display = 'block';
                // Test holatini tozalash
                currentCat = "";
                currentIdx = 0;
                userAns = [];
                questions = [];
            }
        }

        // Sahifa yuklanganda kategoriyalarni chiqarish
        window.onload = renderCategories;