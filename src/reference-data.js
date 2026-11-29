// Generated from Wio docs/reference/catalog.json.
export default {
  "target": "1.0",
  "implementationBaseline": "0.20.8",
  "documents": [
    {
      "id": "documentation-map",
      "slug": "overview",
      "category": "Start",
      "title": "Wio documentation",
      "titleTr": "Wio dokümantasyonu",
      "description": "Wio is a statically typed language for applications that need both a high-level programming model and direct access to C and C++ libraries. Components carry values, objects carry managed identity, and explicit `ref` and `view` types describe borrowing. The same language targets native code or the Wio VM.",
      "descriptionTr": "Wio, üst düzey bir programlama modeliyle C ve C++ kütüphanelerine doğrudan erişimi birleştiren, statik tür denetimli bir dildir. Component yapıları değer taşır; object yapıları yönetilen kimlik taşır. `ref` ve `view` türleri ödünç erişimi açıkça ifade eder. Aynı dil native kodu veya Wio VM'i hedefler.",
      "sourcePath": "docs/en/overview.md",
      "localizedPaths": {
        "en": "docs/en/overview.md",
        "tr": "docs/tr/overview.md"
      },
      "headings": [
        "wio-documentation",
        "learn-the-language",
        "build-an-application",
        "integrate-existing-code",
        "find-an-api",
        "reference-organization"
      ]
    },
    {
      "id": "status",
      "slug": "status",
      "category": "Start",
      "title": "Reading the v1 reference",
      "titleTr": "V1 referansını okumak",
      "description": "The website describes the target Wio v1 contract. It does not announce that v1 has shipped. The download page identifies the actual available toolchain.",
      "descriptionTr": "Site, Wio v1 hedef sözleşmesini anlatır; v1'in yayımlandığını duyurmaz. İndirme sayfasında gerçekten kullanılabilen araç zinciri gösterilir.",
      "sourcePath": "docs/en/status.md",
      "localizedPaths": {
        "en": "docs/en/status.md",
        "tr": "docs/tr/status.md"
      },
      "headings": [
        "reading-the-v1-reference",
        "the-development-marker",
        "accepted-direction-versus-unsettled-details",
        "current-std-and-v1-language-examples",
        "backend-parity",
        "compatibility-and-internal-plans"
      ]
    },
    {
      "id": "getting-started",
      "slug": "getting-started",
      "category": "Start",
      "title": "Installation and first program",
      "titleTr": "Kurulum ve ilk program",
      "description": "Install the distribution offered on the download page. On Windows the installer sets up the toolchain; the portable archive can be extracted to a directory you control. Keep `bin`, `std`, `runtime`, `sdk` and the supplied toolchain together. The SDK headers alone are not a complete compiler installation.",
      "descriptionTr": "İndirme sayfasındaki dağıtımı kurun. Windows installer araç zincirini kurar; portable arşiv ise denetiminizdeki bir dizine açılabilir. `bin`, `std`, `runtime`, `sdk` ve sağlanan araç zincirini birlikte tutun. Yalnızca SDK header dosyaları tam bir derleyici kurulumu değildir.",
      "sourcePath": "docs/en/getting-started.md",
      "localizedPaths": {
        "en": "docs/en/getting-started.md",
        "tr": "docs/tr/getting-started.md"
      },
      "headings": [
        "installation-and-first-program",
        "verify-the-toolchain",
        "run-a-file",
        "start-a-project",
        "pass-arguments-and-rebuild"
      ]
    },
    {
      "id": "language",
      "slug": "syntax",
      "category": "Language",
      "title": "Source files and syntax",
      "titleTr": "Kaynak dosyaları ve sözdizimi",
      "description": "A `.wio` file contains imports and declarations. Statements and field declarations end in `;`; blocks use braces. Keywords are case-sensitive. Built-in attribute aliases are a documented exception, not a rule that all names ignore case.",
      "descriptionTr": "`.wio` dosyaları import ve bildirimler içerir. İfadeler ile alan bildirimleri `;` ile biter; bloklar süslü parantez kullanır. Anahtar sözcükler büyük/küçük harfe duyarlıdır. Yerleşik attribute takma adları belgelenmiş bir istisnadır; tüm isimlerin harf duyarsız olduğu anlamına gelmez.",
      "sourcePath": "docs/en/syntax.md",
      "localizedPaths": {
        "en": "docs/en/syntax.md",
        "tr": "docs/tr/syntax.md"
      },
      "headings": [
        "source-files-and-syntax",
        "names-and-access",
        "literals",
        "attributes",
        "grammar-boundaries"
      ]
    },
    {
      "id": "variables",
      "slug": "variables",
      "category": "Language",
      "title": "Variables and initialization",
      "titleTr": "Değişkenler ve başlangıç değerleri",
      "description": "`let` fixes a binding; `mut` permits assignment; `const` requires an initializer that the compiler can evaluate as a constant. These are not interchangeable performance hints. Binding immutability is also not deep immutability of a managed object reached through the binding.",
      "descriptionTr": "`let` bağlamayı sabitler; `mut` yeniden atamaya izin verir; `const` derleyicinin sabit olarak değerlendirebildiği bir başlangıç değeri ister. Bunlar birbirinin yerine geçen performans ipuçları değildir. Bir bağlamanın sabit olması, o bağlamayla erişilen yönetilen nesnenin tüm içeriğini değişmez yapmaz.",
      "sourcePath": "docs/en/variables.md",
      "localizedPaths": {
        "en": "docs/en/variables.md",
        "tr": "docs/tr/variables.md"
      },
      "headings": [
        "variables-and-initialization",
        "inference-and-numeric-literals",
        "constants",
        "lifetime-and-defaults"
      ]
    },
    {
      "id": "types",
      "slug": "types",
      "category": "Language",
      "title": "Types and nullability",
      "titleTr": "Türler ve null değerler",
      "description": "Wio distinguishes the representation and lifetime of a value from the spelling of a variable. Type checking happens before either backend generates executable code. `any` is a runtime typed value, not an instruction to disable type safety.",
      "descriptionTr": "Wio, bir değerin gösterimini ve yaşam süresini değişkenin yazımından ayırır. Tür denetimi iki backend de yürütülebilir kod üretmeden önce yapılır. `any`, çalışma zamanında tür bilgisi taşıyan değerdir; tür güvenliğini kapatmaz.",
      "sourcePath": "docs/en/types.md",
      "localizedPaths": {
        "en": "docs/en/types.md",
        "tr": "docs/tr/types.md"
      },
      "headings": [
        "types-and-nullability",
        "primitive-and-compound-types",
        "null-is-not-a-universal-value",
        "explicit-nullable-types",
        "aliases-and-nominal-identity",
        "enums-flags-and-flagsets",
        "array-and-callable-spelling"
      ]
    },
    {
      "id": "operators",
      "slug": "operators",
      "category": "Language",
      "title": "Operators and conversions",
      "titleTr": "Operatörler ve dönüşümler",
      "description": "Arithmetic, comparison, assignment and logical operators are typed operations. The selected overload and result type are fixed before backend emission. Choose parentheses when a mixed expression would otherwise obscure intent.",
      "descriptionTr": "Aritmetik, karşılaştırma, atama ve mantık operatörleri tür denetimli işlemlerdir. Seçilen overload ve sonuç türü backend üretiminden önce sabitlenir. Karma bir ifadede niyet belirsizleşiyorsa parantez kullanın.",
      "sourcePath": "docs/en/operators.md",
      "localizedPaths": {
        "en": "docs/en/operators.md",
        "tr": "docs/tr/operators.md"
      },
      "headings": [
        "operators-and-conversions",
        "numeric-behavior",
        "fit",
        "fit-and-cast-separation",
        "mutation-and-evaluation",
        "binding-order-and-pipelines"
      ]
    },
    {
      "id": "control-flow",
      "slug": "control-flow",
      "category": "Language",
      "title": "Conditions and iteration",
      "titleTr": "Koşullar ve yineleme",
      "description": "`if` chooses a branch, `match` selects a pattern, and `return` exits a function. The conditional operator chooses one expression value. Selected branches must produce compatible types when used as an expression.",
      "descriptionTr": "`if` dal seçer, `match` örüntü seçer, `return` fonksiyondan çıkar. Koşul operatörü iki ifadeden birinin değerini seçer. İfade olarak kullanılan dalların sonuç türleri uyumlu olmalıdır.",
      "sourcePath": "docs/en/control-flow.md",
      "localizedPaths": {
        "en": "docs/en/control-flow.md",
        "tr": "docs/tr/control-flow.md"
      },
      "headings": [
        "conditions-and-iteration",
        "iteration-and-cleanup",
        "canonical-loop-keyword",
        "range-membership",
        "match"
      ]
    },
    {
      "id": "functions",
      "slug": "functions",
      "category": "Language",
      "title": "Functions and callables",
      "titleTr": "Fonksiyonlar ve çağrılabilir değerler",
      "description": "Declare a function with `fn`, typed parameters and an optional return arrow. Omitting the arrow means no returned payload, not an inferred arbitrary type. Arguments and return expressions must satisfy their declared contracts.",
      "descriptionTr": "Fonksiyon `fn`, türü yazılmış parametreler ve isteğe bağlı dönüş oku ile bildirilir. Okun bulunmaması rastgele tür çıkarımı değil, dönüş payload'ı bulunmaması demektir. Argüman ve dönüş ifadeleri bildirilen sözleşmeyi sağlamalıdır.",
      "sourcePath": "docs/en/functions.md",
      "localizedPaths": {
        "en": "docs/en/functions.md",
        "tr": "docs/tr/functions.md"
      },
      "headings": [
        "functions-and-callables",
        "overloads-and-defaults",
        "methods-and-extensions",
        "lambda-and-capture",
        "native-callbacks",
        "errors-and-async",
        "entry-and-return-coverage",
        "defaults-and-guards"
      ]
    },
    {
      "id": "generics",
      "slug": "generics",
      "category": "Language",
      "title": "Generics and specialization",
      "titleTr": "Generic türler ve özelleştirme",
      "description": "Generic declarations describe a family of concrete types or functions. A type parameter is not a runtime `any`; the compiler resolves its operations in a concrete instantiation. Const-generic arguments participate in type identity.",
      "descriptionTr": "Generic bildirim, somut tür veya fonksiyon ailesini tarif eder. Tür parametresi çalışma zamanı `any` değeri değildir; derleyici işlemleri somut örneklemede çözer. Const-generic argümanlar tür kimliğinin parçasıdır.",
      "sourcePath": "docs/en/generics.md",
      "localizedPaths": {
        "en": "docs/en/generics.md",
        "tr": "docs/tr/generics.md"
      },
      "headings": [
        "generics-and-specialization",
        "inference-and-defaults",
        "explicit-specialization",
        "constraints-and-traits",
        "native-templates-and-exports",
        "defaults-const-parameters-and-packs",
        "specialization-ordering"
      ]
    },
    {
      "id": "components",
      "slug": "components",
      "category": "Language",
      "title": "Components and value semantics",
      "titleTr": "Component ve değer semantiği",
      "description": "A component is a nominal value type. It carries its fields inline rather than an object identity. A local component can live in stack storage; a component field lives inside its containing value/object. \"Component\" does not mean every instance is always a separate stack allocation.",
      "descriptionTr": "Component nominal bir değer türüdür. Object kimliği yerine alanlarını kendi depolamasında taşır. Yerel component stack üzerinde; component alanı ise onu içeren değerin/nesnenin içinde bulunabilir. Component olması her örneğin ayrı bir stack tahsisi olduğu anlamına gelmez.",
      "sourcePath": "docs/en/components.md",
      "localizedPaths": {
        "en": "docs/en/components.md",
        "tr": "docs/tr/components.md"
      },
      "headings": [
        "components-and-value-semantics",
        "copying-a-component",
        "construction-and-cleanup",
        "behavior-through-extensions",
        "native-components"
      ]
    },
    {
      "id": "objects",
      "slug": "objects",
      "category": "Language",
      "title": "Objects and lifecycle",
      "titleTr": "Object ve yaşam döngüsü",
      "description": "An object has identity and managed lifetime. Wio uses intrusive reference counting: a handle keeps the object alive; copying a handle shares the same object. This is different from copying a component's value storage.",
      "descriptionTr": "Object kimlik ve yönetilen yaşam süresi taşır. Wio intrusive referans sayımı kullanır: handle nesneyi canlı tutar; handle kopyası aynı nesneyi paylaşır. Bu, component değer depolamasının kopyalanmasından farklıdır.",
      "sourcePath": "docs/en/objects.md",
      "localizedPaths": {
        "en": "docs/en/objects.md",
        "tr": "docs/tr/objects.md"
      },
      "headings": [
        "objects-and-lifecycle",
        "visibility-and-self",
        "lifetime",
        "cycles",
        "inheritance-and-identity"
      ]
    },
    {
      "id": "interfaces",
      "slug": "interfaces",
      "category": "Language",
      "title": "Interfaces and dispatch",
      "titleTr": "Interface ve çağrı yönlendirme",
      "description": "An interface describes callable behavior. An object declares the relationship with `[From(...)]`; matching method names alone do not create a nominal interface implementation. Calls through the interface dispatch to the object's implementation.",
      "descriptionTr": "Interface çağrılabilir davranışı tarif eder. Object bu ilişkiyi `[From(...)]` ile bildirir; metot adlarının benzemesi nominal interface uygulaması yaratmaz. Interface üzerinden çağrı nesnenin uygulamasına yönlendirilir.",
      "sourcePath": "docs/en/interfaces.md",
      "localizedPaths": {
        "en": "docs/en/interfaces.md",
        "tr": "docs/tr/interfaces.md"
      },
      "headings": [
        "interfaces-and-dispatch",
        "signature-agreement",
        "identity-and-lifetime",
        "native-boundary"
      ]
    },
    {
      "id": "extensions",
      "slug": "extensions",
      "category": "Language",
      "title": "Extensions",
      "titleTr": "Extension yapıları",
      "description": "An extension supplies member-like operations without adding methods or object identity to a component's layout. The compiler resolves `value.Method()` to the selected external callable with an explicit receiver.",
      "descriptionTr": "Extension, component yerleşimine metot veya object kimliği eklemeden üye benzeri işlemler sunar. Derleyici `value.Method()` çağrısını açık alıcılı seçilmiş haricî işleve dönüştürür.",
      "sourcePath": "docs/en/extensions.md",
      "localizedPaths": {
        "en": "docs/en/extensions.md",
        "tr": "docs/tr/extensions.md"
      },
      "headings": [
        "extensions",
        "receiver-contract",
        "lookup-and-naming",
        "native-extension"
      ]
    },
    {
      "id": "references",
      "slug": "references",
      "category": "Language",
      "title": "References and views",
      "titleTr": "Referanslar ve salt okunur görünümler",
      "description": "`ref T` describes writable borrowed access when the source permits mutation; `view T` describes read-only borrowed access. A borrow is not an owning object handle and cannot keep arbitrary stack storage alive.",
      "descriptionTr": "`ref T`, kaynak izin veriyorsa yazılabilir ödünç erişimi; `view T` salt okunur ödünç erişimi ifade eder. Borrow, sahip object handle değildir; keyfi stack depolamasını canlı tutamaz.",
      "sourcePath": "docs/en/references.md",
      "localizedPaths": {
        "en": "docs/en/references.md",
        "tr": "docs/tr/references.md"
      },
      "headings": [
        "references-and-views",
        "addressability-and-mutability",
        "copy-versus-alias",
        "reference-depth-review",
        "escapes-and-suspension"
      ]
    },
    {
      "id": "memory",
      "slug": "memory",
      "category": "Language",
      "title": "Ownership and cleanup",
      "titleTr": "Sahiplik ve kaynak temizliği",
      "description": "Wio's native and VM backends share the same ownership contract. The backend may represent a value differently, but cannot turn a value copy into an alias, lose an object retain or release a native resource twice.",
      "descriptionTr": "Wio native ve VM backend'leri aynı sahiplik sözleşmesini paylaşır. Backend değeri farklı gösterebilir; ancak değer kopyasını alias yapamaz, object retain işlemini kaybedemez veya native kaynağı iki kez bırakamaz.",
      "sourcePath": "docs/en/memory.md",
      "localizedPaths": {
        "en": "docs/en/memory.md",
        "tr": "docs/tr/memory.md"
      },
      "headings": [
        "ownership-and-cleanup",
        "value-handle-and-borrow",
        "scope-cleanup",
        "native-resources",
        "collections-and-spans",
        "cycles-and-threads",
        "remaining-v1-qualification"
      ]
    },
    {
      "id": "errors",
      "slug": "errors",
      "category": "Language",
      "title": "Results and failure",
      "titleTr": "Result ve hata yönetimi",
      "description": "`std::Result<T>` carries either a successful T or a `ResultError`. Ordinary calls preserve that Result so the caller can choose recovery. `Option<T>` carries presence/absence without that error contract; it remains an explicitly chosen utility rather than the v1 standard failure model.",
      "descriptionTr": "`std::Result<T>`, başarılı T veya `ResultError` taşır. Normal çağrı Result'ı korur; kurtarma yöntemini çağıran seçer. `Option<T>` hata sözleşmesi olmadan var/yok durumu taşır. V1 standart hata modeli değil, açıkça seçilen yardımcı türdür.",
      "sourcePath": "docs/en/errors.md",
      "localizedPaths": {
        "en": "docs/en/errors.md",
        "tr": "docs/tr/errors.md"
      },
      "headings": [
        "results-and-failure",
        "explicit-unwrap-and-propagation",
        "result-first-standard-operations",
        "error-identity"
      ]
    },
    {
      "id": "text",
      "slug": "text",
      "category": "Language",
      "title": "Strings and Unicode text",
      "titleTr": "String ve Unicode text",
      "description": "Choose `string` for the language's byte-oriented textual APIs and `text` for Unicode scalar-oriented operations. A UTF-8 byte offset, a Unicode code point, a grapheme cluster and a terminal display column are different units.",
      "descriptionTr": "Byte odaklı metin API'leri için `string`, Unicode skaler odaklı işlemler için `text` seçin. UTF-8 byte indisi, Unicode code point, grapheme kümesi ve terminal görüntü sütunu farklı birimlerdir.",
      "sourcePath": "docs/en/text.md",
      "localizedPaths": {
        "en": "docs/en/text.md",
        "tr": "docs/tr/text.md"
      },
      "headings": [
        "strings-and-unicode-text",
        "literals-and-interpolation",
        "indexing-and-conversion",
        "construction-and-performance"
      ]
    },
    {
      "id": "containers",
      "slug": "containers",
      "category": "Language",
      "title": "Arrays and containers",
      "titleTr": "Diziler ve koleksiyonlar",
      "description": "Choose a container by its access and ownership contract, not only its method names. A dynamic array, fixed array, ordered tree, hash dictionary, queue and span solve different problems. Inspect the current std signatures for failures.",
      "descriptionTr": "Koleksiyonu yalnızca metot adlarına göre değil erişim ve sahiplik sözleşmesine göre seçin. Dinamik dizi, sabit dizi, sıralı ağaç, hash sözlük, kuyruk ve span farklı sorunlar çözer. Hatalar için mevcut std imzalarını inceleyin.",
      "sourcePath": "docs/en/containers.md",
      "localizedPaths": {
        "en": "docs/en/containers.md",
        "tr": "docs/tr/containers.md"
      },
      "headings": [
        "arrays-and-containers",
        "dynamic-and-fixed-arrays",
        "dictionaries-sets-and-queues",
        "spans-and-buffers",
        "checked-retrieval"
      ]
    },
    {
      "id": "modules",
      "slug": "modules",
      "category": "Language",
      "title": "Imports and realms",
      "titleTr": "Import ve realm yapıları",
      "description": "Imports locate source; realms qualify declarations. They solve related but different problems. A file can declare nested realms, and a module's filename does not require every public name to live under the matching realm.",
      "descriptionTr": "Import kaynağı bulur; realm bildirimleri adlandırır. Bunlar ilişkili fakat farklı işlerdir. Bir dosya iç içe realm bildirebilir; modül dosyasının adı tüm genel isimlerin aynı adlı realm altında olmasını gerektirmez.",
      "sourcePath": "docs/en/modules.md",
      "localizedPaths": {
        "en": "docs/en/modules.md",
        "tr": "docs/tr/modules.md"
      },
      "headings": [
        "imports-and-realms",
        "project-resolution",
        "scoped-native-activation",
        "export-and-deployment"
      ]
    },
    {
      "id": "attributes",
      "slug": "attributes",
      "category": "Language",
      "title": "Attributes and processors",
      "titleTr": "Attribute ve işlemciler",
      "description": "Attributes attach typed metadata or checked compile-time behavior to a declaration. The canonical attachment is `[Attribute]`, either grouped or stacked. Built-in aliases such as `[Native]` and `[native]`, or `CppName` and `cpp::name`, refer to their documented contracts; user names do not become case-insensitive.",
      "descriptionTr": "Attribute, bildirime tür denetimli metadata veya denetimli derleme zamanı davranışı ekler. Kanonik ekleme `[Attribute]` biçimidir; gruplu veya üst üste yazılabilir. `[Native]`/`[native]` ve `CppName`/`cpp::name` gibi yerleşik takma adlar belgelenmiş sözleşmeye gider; kullanıcı isimleri harf duyarsız hâle gelmez.",
      "sourcePath": "docs/en/attributes.md",
      "localizedPaths": {
        "en": "docs/en/attributes.md",
        "tr": "docs/tr/attributes.md"
      },
      "headings": [
        "attributes-and-processors",
        "declare-an-attribute",
        "behavioral-phases",
        "composition-and-derivation",
        "v1-migration",
        "typed-declarations-and-arguments",
        "policy-vocabulary",
        "compiler-supported-attributes",
        "processor-execution-boundaries"
      ]
    },
    {
      "id": "reflection",
      "slug": "reflection",
      "category": "Language",
      "title": "Reflection and type traits",
      "titleTr": "Reflection ve tür özellikleri",
      "description": "Reflection describes types and declarations. Traits express compile-time facts or constraints. Neither should be confused with runtime string-based dispatch or permission to ignore visibility and lifetime.",
      "descriptionTr": "Reflection tür ve bildirimleri betimler. Trait derleme zamanı bilgisini veya kısıtını ifade eder. İkisi de çalışma zamanında string ile çağrı yönlendirme veya görünürlük/lifetime kurallarını atlama izni değildir.",
      "sourcePath": "docs/en/reflection.md",
      "localizedPaths": {
        "en": "docs/en/reflection.md",
        "tr": "docs/tr/reflection.md"
      },
      "headings": [
        "reflection-and-type-traits",
        "type-descriptors",
        "enums-and-flagsets",
        "user-traits",
        "exported-metadata"
      ]
    },
    {
      "id": "async-model",
      "slug": "async",
      "category": "Runtime",
      "title": "Async and coroutines",
      "titleTr": "Asenkron işlemler ve coroutine",
      "description": "`async fn` separates a task handle from its eventual value. Calling it yields `coroutine<T>` (also exposed as `Task<T>`); inside the function `return` returns T. A task is not a T temporarily containing zero or null while work is pending.",
      "descriptionTr": "`async fn`, task handle ile daha sonra oluşacak değeri ayırır. Çağrı `coroutine<T>` (`Task<T>` adıyla da sunulur) üretir; gövde içindeki `return` T döndürür. Task, beklerken geçici olarak sıfır veya null içeren bir T değildir.",
      "sourcePath": "docs/en/async.md",
      "localizedPaths": {
        "en": "docs/en/async.md",
        "tr": "docs/tr/async.md"
      },
      "headings": [
        "async-and-coroutines",
        "start-suspend-and-complete",
        "structured-ownership",
        "main-thread-and-cancellation",
        "durations-and-standardization"
      ]
    },
    {
      "id": "concurrency",
      "slug": "concurrency",
      "category": "Runtime",
      "title": "Threads and synchronization",
      "titleTr": "Thread ve eşzamanlama",
      "description": "Async and parallel execution are different. A coroutine can suspend without running on a new thread; a worker job can execute simultaneously with its caller. Choose synchronization for shared mutable state, not merely a task-shaped wrapper.",
      "descriptionTr": "Asenkron ve paralel yürütme farklıdır. Coroutine yeni thread açmadan askıya alınabilir; worker işi çağıranla aynı anda çalışabilir. Paylaşılan değiştirilebilir durum için yalnızca task sarmalı değil, uygun eşzamanlama seçin.",
      "sourcePath": "docs/en/concurrency.md",
      "localizedPaths": {
        "en": "docs/en/concurrency.md",
        "tr": "docs/tr/concurrency.md"
      },
      "headings": [
        "threads-and-synchronization",
        "transfer-safety",
        "synchronization-primitives",
        "bounded-executors",
        "gui-and-foreign-threads",
        "shutdown-and-v1-qualification"
      ]
    },
    {
      "id": "application",
      "slug": "application",
      "category": "Runtime",
      "title": "Applications and systems",
      "titleTr": "Application ve system yapıları",
      "description": "An application owns lifecycle and a schedule rather than requiring every user to handwrite an entry loop. Start initializes, Update receives elapsed seconds, and Close releases application resources. Exit requests termination through the lifecycle rather than skipping cleanup.",
      "descriptionTr": "Application yaşam döngüsünü ve zamanlamayı sahiplenir; her kullanıcının entry döngüsünü elle yazması gerekmez. Start başlatır, Update geçen saniyeyi alır, Close kaynakları bırakır. Exit temizliği atlamak yerine yaşam döngüsü üzerinden sonlandırma ister.",
      "sourcePath": "docs/en/application.md",
      "localizedPaths": {
        "en": "docs/en/application.md",
        "tr": "docs/tr/application.md"
      },
      "headings": [
        "applications-and-systems",
        "time-and-affinity",
        "systems-and-stages",
        "failure-and-shutdown",
        "host-integration"
      ]
    },
    {
      "id": "backends",
      "slug": "backends",
      "category": "Runtime",
      "title": "Native and VM backends",
      "titleTr": "Native ve VM backend",
      "description": "Wio analyzes a program once into typed meaning, builds Typed WIR and Lowered WIR, then selects a backend. Native C++ generation and bytecode emission are separate consumers of that lowered contract. The VM is an interpreter, not a JIT.",
      "descriptionTr": "Wio programın türlendirilmiş anlamını analiz eder, Typed WIR ve Lowered WIR oluşturur, ardından backend seçer. Native C++ üretimi ve bytecode üretimi bu indirgenmiş sözleşmenin ayrı tüketicileridir. VM yorumlayıcıdır; JIT değildir.",
      "sourcePath": "docs/en/backends.md",
      "localizedPaths": {
        "en": "docs/en/backends.md",
        "tr": "docs/tr/backends.md"
      },
      "headings": [
        "native-and-vm-backends",
        "selection",
        "why-a-vm-build-can-still-invoke-c",
        "execution-policy",
        "performance-and-parity"
      ]
    },
    {
      "id": "interop",
      "slug": "native",
      "category": "Integration",
      "title": "C and C++ integration",
      "titleTr": "C ve C++ entegrasyonu",
      "description": "Native declarations describe an existing foreign API; they do not implement a Wio body. Header activation supplies compilation context, CppName identifies the foreign declaration, and the Wio signature describes the checked boundary.",
      "descriptionTr": "Native bildirim var olan yabancı API'yi tarif eder; Wio gövdesi uygulamaz. Header etkinleştirme derleme bağlamını, CppName yabancı bildirimin kimliğini, Wio imzası denetlenen sınırı belirtir.",
      "sourcePath": "docs/en/native.md",
      "localizedPaths": {
        "en": "docs/en/native.md",
        "tr": "docs/tr/native.md"
      },
      "headings": [
        "c-and-c-integration",
        "values-and-native-pod",
        "references-and-extensions",
        "callbacks-and-exceptions",
        "vm-bridge",
        "v1-closure"
      ]
    },
    {
      "id": "sdk",
      "slug": "sdk",
      "category": "Integration",
      "title": "Embedding with the SDK",
      "titleTr": "SDK ile uygulamaya gömmek",
      "description": "The SDK lets a C/C++ host load or link Wio modules, invoke exported behavior, manage sessions/tasks and inspect negotiated metadata. Importing a C++ library into Wio is the other direction; see [native bindings](native.md).",
      "descriptionTr": "SDK; C/C++ host'un Wio modülünü yüklemesini/bağlamasını, export davranışı çağırmasını, session/task yönetmesini ve anlaşılmış metadata'yı incelemesini sağlar. C++ kütüphanesini Wio'ya almak ters yöndür; [native bağlama](native.md) bölümüne bakın.",
      "sourcePath": "docs/en/sdk.md",
      "localizedPaths": {
        "en": "docs/en/sdk.md",
        "tr": "docs/tr/sdk.md"
      },
      "headings": [
        "embedding-with-the-sdk",
        "module-contract",
        "sessions-tasks-and-reload",
        "values-and-supported-shapes",
        "deploying-a-host"
      ]
    },
    {
      "id": "cli-reference",
      "slug": "cli",
      "category": "Tools",
      "title": "Command line reference",
      "titleTr": "Komut satırı referansı",
      "description": "Run `wio` or `wio --help` for the command overview. `wio help COMMAND SUBCOMMAND` and `--help` on a command show its accepted options. The CLI distinguishes source analysis, compiler development, project builds and distribution packaging.",
      "descriptionTr": "Genel görünüm için `wio` veya `wio --help` çalıştırın. `wio help KOMUT ALTKOMUT` ve komutun `--help` seçeneği kabul edilen ayarları gösterir. CLI kaynak analizi, derleyici geliştirme, proje build'i ve dağıtım paketlemesini ayırır.",
      "sourcePath": "docs/en/cli.md",
      "localizedPaths": {
        "en": "docs/en/cli.md",
        "tr": "docs/tr/cli.md"
      },
      "headings": [
        "command-line-reference",
        "files",
        "projects",
        "toolchain-and-contributor-commands",
        "diagnostics-and-exit-status",
        "run-arguments-and-artifact-inspection",
        "vm-policy-options",
        "environment-and-source-migrations"
      ]
    },
    {
      "id": "project-system",
      "slug": "projects",
      "category": "Tools",
      "title": "Projects and deployment",
      "titleTr": "Projeler ve dağıtım",
      "description": "`wio.makewio` is the recommended project manifest. It gives Wio one source of truth for entry/import paths, target, native includes/libraries, build outputs and an optional C++ host. Paths are project-relative unless the option specifies otherwise. Do not hardcode an installed SDK path in every source file.",
      "descriptionTr": "Önerilen manifest `wio.makewio` dosyasıdır. Entry/import yolları, hedef, native include/library girdileri, build çıktıları ve isteğe bağlı C++ host için tek doğru kaynak sağlar. Seçenek aksini belirtmedikçe yollar projeye göredir. Her kaynak dosyasına kurulu SDK'nın sabit yolunu yazmayın.",
      "sourcePath": "docs/en/projects.md",
      "localizedPaths": {
        "en": "docs/en/projects.md",
        "tr": "docs/tr/projects.md"
      },
      "headings": [
        "projects-and-deployment",
        "manifest-structure",
        "check-build-and-run",
        "hybrid-projects",
        "deployment-and-relocation",
        "remaining-closure",
        "discovery-and-explicit-overrides",
        "vm-manifest-contract"
      ]
    },
    {
      "id": "editors",
      "slug": "editors",
      "category": "Tools",
      "title": "Editors and debugging",
      "titleTr": "Editörler ve hata ayıklama",
      "description": "An editor client should reuse Wio's project and frontend contracts rather than implement another language. File highlighting, analysis, build/run commands and debugging are distinct capabilities; a matching extension version does not mean all four are complete.",
      "descriptionTr": "Editör istemcisi başka dil uygulamak yerine Wio proje/frontend sözleşmesini yeniden kullanmalıdır. Renklendirme, analiz, build/run ve debug ayrı yeteneklerdir; extension sürümünün eşleşmesi hepsinin tamamlandığını göstermez.",
      "sourcePath": "docs/en/editors.md",
      "localizedPaths": {
        "en": "docs/en/editors.md",
        "tr": "docs/tr/editors.md"
      },
      "headings": [
        "editors-and-debugging",
        "vs-code",
        "rider-clion-and-visual-studio",
        "shared-language-service",
        "debugging",
        "formatter-and-diagnostics"
      ]
    },
    {
      "id": "testing",
      "slug": "testing",
      "category": "Tools",
      "title": "Testing and benchmarks",
      "titleTr": "Testler ve performans ölçümü",
      "description": "A test proves a stated behavior for stated inputs. A benchmark measures a specified workload under a recorded environment. Passing one is not a substitute for the other, and a fast incorrect result is not an optimization.",
      "descriptionTr": "Test belirtilen girdilerde belirli davranışı doğrular. Benchmark kaydedilmiş ortamda tanımlı iş yükünü ölçer. Birinin geçmesi diğerinin yerine geçmez; hızlı fakat yanlış sonuç optimizasyon değildir.",
      "sourcePath": "docs/en/testing.md",
      "localizedPaths": {
        "en": "docs/en/testing.md",
        "tr": "docs/tr/testing.md"
      },
      "headings": [
        "testing-and-benchmarks",
        "correctness-tests",
        "differential-backend-tests",
        "wio-bench",
        "release-validation"
      ]
    },
    {
      "id": "performance",
      "slug": "performance",
      "category": "Tools",
      "title": "Performance and build costs",
      "titleTr": "Performans ve derleme maliyeti",
      "description": "Measure runtime, memory and build time separately. A faster compiler does not prove a faster program; a smaller executable does not prove lower peak memory. Wio's target is balanced, predictable cost, not one winning synthetic number.",
      "descriptionTr": "Çalışma süresi, bellek ve derleme süresini ayrı ölçün. Hızlı compiler hızlı programı; küçük executable düşük peak belleği kanıtlamaz. Wio'nun hedefi tek sentetik sayı değil dengeli ve öngörülebilir maliyettir.",
      "sourcePath": "docs/en/performance.md",
      "localizedPaths": {
        "en": "docs/en/performance.md",
        "tr": "docs/tr/performance.md"
      },
      "headings": [
        "performance-and-build-costs",
        "locate-the-cost",
        "compare-equivalent-programs",
        "memory",
        "results-and-goals"
      ]
    },
    {
      "id": "troubleshooting",
      "slug": "troubleshooting",
      "category": "Support",
      "title": "Troubleshooting",
      "titleTr": "Sorun giderme",
      "description": "Start with the exact command, working directory, `wio --version`, selected executable path, manifest and backend/configuration. A source checkout, installed compiler and old SDK on PATH can describe different toolchains.",
      "descriptionTr": "Önce tam komut, çalışma dizini, `wio --version`, seçilmiş executable yolu, manifest ve backend/config bilgisini kaydedin. Kaynak deposu, kurulu compiler ve PATH'teki eski SDK farklı araç zincirlerini gösterebilir.",
      "sourcePath": "docs/en/troubleshooting.md",
      "localizedPaths": {
        "en": "docs/en/troubleshooting.md",
        "tr": "docs/tr/troubleshooting.md"
      },
      "headings": [
        "troubleshooting",
        "project-checks-fail-while-run-works",
        "vm-is-compiling-c",
        "vm-instruction-limit-exceeded",
        "movement-or-floating-results-differ",
        "dll-load-paths-and-cleanup",
        "security-and-reports"
      ]
    },
    {
      "id": "std",
      "slug": "stdlib",
      "category": "Reference",
      "title": "Standard library guide",
      "titleTr": "Standart kütüphane rehberi",
      "description": "The std browser describes the library currently shipped with the toolchain, not fictional future signatures. It covers all source declaration categories, including realms, functions, objects, components, interfaces, extensions, constructors, methods, fields, constants, aliases, enum/flagset cases and attributes. Internal/private entries are labelled; they are not recommended public APIs.",
      "descriptionTr": "Std tarayıcısı hayali gelecek imzaları değil araç zincirinin mevcut kütüphanesini anlatır. Realm, fonksiyon, object, component, interface, extension, constructor, metot, alan, sabit, takma ad, enum/flagset üyesi ve attribute dahil tüm kaynak bildirim kategorilerini kapsar. İç/private kayıtlar etiketlidir; önerilen genel API değildir.",
      "sourcePath": "docs/en/stdlib.md",
      "localizedPaths": {
        "en": "docs/en/stdlib.md",
        "tr": "docs/tr/stdlib.md"
      },
      "headings": [
        "standard-library-guide",
        "import-path-and-qualified-owner",
        "read-an-entry",
        "choose-a-family",
        "current-contracts-worth-noticing",
        "standardization-pass"
      ]
    },
    {
      "id": "builtin-methods",
      "slug": "builtins",
      "category": "Reference",
      "title": "Built-in members",
      "titleTr": "Yerleşik üyeler",
      "description": "These are current compiler-provided members; their method bodies need not appear in std source. Parameter names in a signature are descriptive labels, not a claim of named-argument support. T/K/V are element/key/value; A/D are exact receiver types; E/F are concrete enum/flagset; U is the underlying integer type. Void means no payload return. Ref/view does not create another member set; narrow nullable receivers first.",
      "descriptionTr": "Bu kayıtlar derleyicinin sağladığı mevcut üyelerdir; std kaynak dosyalarında metot gövdesi bulunmayabilir. İmzadaki parametre adı açıklayıcı etikettir, named-argument desteği iddiası değildir. T/K/V eleman/anahtar/değer; A/D tam alıcı; E/F somut enum/flagset; U alttaki tamsayı türüdür. Void payload dönüşü yok demektir. Ref/view başka üye kümesi yaratmaz; nullable alıcı önce daraltılır.",
      "sourcePath": "docs/en/builtins.md",
      "localizedPaths": {
        "en": "docs/en/builtins.md",
        "tr": "docs/tr/builtins.md"
      },
      "headings": [
        "built-in-members",
        "byte-strings",
        "reading-and-searching--no-mutable-receiver-required",
        "operations-producing-new-values--no-mutable-receiver-required",
        "type-conversions--no-mutable-receiver-required",
        "in-place-mutation--mutable-receiver-required",
        "unicode-text",
        "arrays",
        "shared-by-both-array-types--no-mutable-receiver-required",
        "shared-by-both-array-types--mutable-receiver-required",
        "dynamic-t-only--mutable-receiver-required",
        "dictionaries",
        "shared--no-mutable-receiver-required",
        "shared--mutable-receiver-required",
        "treek-v-only--no-mutable-receiver-required",
        "enum-values",
        "flagset-values",
        "coroutine-members",
        "pack-members",
        "example"
      ]
    },
    {
      "id": "error-codes",
      "slug": "diagnostics",
      "category": "Reference",
      "title": "Diagnostics and error codes",
      "titleTr": "Tanılar ve hata kodları",
      "description": "A diagnostic identifies the stage, code, source span and reason for rejection. Do not fix a runtime error by suppressing an unrelated frontend warning. The complete source-derived code catalog remains available as the [engineering code inventory](https://github.com/tynes0/wio/blob/main/docs/WIO_ERROR_CODES.md); codes are not renumbered by this reference rewrite.",
      "descriptionTr": "Tanı; aşama, kod, kaynak aralığı ve red sebebini belirtir. Runtime hatasını ilgisiz frontend uyarısını kapatarak düzeltmeyin. Kaynaktan çıkarılmış tam kod kataloğu [İngilizce mühendislik kod envanterinde](https://github.com/tynes0/wio/blob/main/docs/WIO_ERROR_CODES.md) korunur; referans yenilenirken kodlar yeniden numaralanmaz.",
      "sourcePath": "docs/en/diagnostics.md",
      "localizedPaths": {
        "en": "docs/en/diagnostics.md",
        "tr": "docs/tr/diagnostics.md"
      },
      "headings": [
        "diagnostics-and-error-codes",
        "identify-the-stage",
        "representative-codes",
        "report-a-problem",
        "uniform-diagnostics"
      ]
    },
    {
      "id": "changes",
      "slug": "changes",
      "category": "Support",
      "title": "After v1",
      "titleTr": "V1 sonrasında",
      "description": "This section is reserved for user-facing changes after the v1 baseline. The baseline reference describes features by subject instead of preserving every pre-v1 \"introduced in\" page. The actual toolchain downloads and their published GitHub release records remain available.",
      "descriptionTr": "Bu bölüm v1 temel sürümü sonrasındaki kullanıcıya yönelik değişikliklere ayrılır. Temel referans, her pre-v1 \"şu sürümde eklendi\" sayfasını korumak yerine özellikleri konularına göre anlatır. Gerçek araç zinciri indirmeleri ve GitHub'da yayımlanmış release kayıtları erişilebilir kalır.",
      "sourcePath": "docs/en/changes.md",
      "localizedPaths": {
        "en": "docs/en/changes.md",
        "tr": "docs/tr/changes.md"
      },
      "headings": [
        "after-v1",
        "future-release-entries",
        "directions-not-promises"
      ]
    }
  ],
  "aliases": {
    "release-notes-0-20-8": "changes",
    "release-notes-0-20-7": "changes",
    "release-notes-0-20-6": "changes",
    "release-notes-0-20-5": "changes",
    "release-notes-0-20-4": "changes",
    "release-notes-0-20-3": "changes",
    "release-notes-0-20-2": "changes",
    "release-notes-0-20-1": "changes",
    "release-notes-0-20": "changes",
    "vm-runtime": "backends",
    "vm-artifacts": "project-system",
    "release-notes-0-18-1": "changes",
    "release-notes-0-18": "changes",
    "release-notes-0-19": "changes",
    "known-issues": "troubleshooting",
    "overview": "documentation-map",
    "language-spec-0-17": "application",
    "application-model-0-17": "application",
    "language-spec-0-16": "async-model",
    "language-spec-0-15": "attributes",
    "language-spec-0-13": "text",
    "language-spec-v1": "language",
    "language-spec-0-11": "errors",
    "language-spec-0-10": "generics",
    "language-spec-0-9": "generics",
    "language-spec-0-8": "types",
    "std-spec-0-11": "std",
    "async-evolution": "async-model",
    "attribute-system": "attributes",
    "language-evolution": "status",
    "reference-lifetimes": "references",
    "editor-ecosystem": "editors",
    "self-hosted-cli": "cli-reference",
    "filesystem-errors": "errors",
    "fuzzing": "testing",
    "sdk-parity-0-14": "sdk",
    "sdk-evolution": "sdk",
    "sdk-parity-0-13": "sdk",
    "runtime": "types",
    "examples": "documentation-map",
    "faq": "troubleshooting",
    "compatibility": "status",
    "freeze": "status",
    "v1-release-plan": "status",
    "post-v1-roadmap": "changes",
    "traceability": "testing",
    "release-acceptance-0-17": "changes",
    "release-notes-0-17": "changes",
    "release-acceptance-0-16": "changes",
    "release-notes-0-16": "changes",
    "release-notes-0-15": "changes",
    "release-notes-0-14": "changes",
    "release-notes-0-13": "changes"
  },
  "paths": {
    "docs/WIO_0_20_8_RELEASE_NOTES.md": "changes",
    "docs/WIO_0_20_7_RELEASE_NOTES.md": "changes",
    "docs/WIO_0_20_6_RELEASE_NOTES.md": "changes",
    "docs/WIO_0_20_5_RELEASE_NOTES.md": "changes",
    "docs/WIO_BUILTIN_METHODS.md": "builtin-methods",
    "docs/WIO_0_20_4_RELEASE_NOTES.md": "changes",
    "docs/WIO_0_20_3_RELEASE_NOTES.md": "changes",
    "docs/WIO_0_20_2_RELEASE_NOTES.md": "changes",
    "docs/WIO_0_20_1_RELEASE_NOTES.md": "changes",
    "docs/WIO_0_20_RELEASE_NOTES.md": "changes",
    "docs/WIO_VM_RUNTIME.md": "backends",
    "docs/WIO_VM_ARTIFACTS.md": "project-system",
    "docs/WIO_0_18_1_RELEASE_NOTES.md": "changes",
    "docs/WIO_0_18_RELEASE_NOTES.md": "changes",
    "docs/WIO_0_19_RELEASE_NOTES.md": "changes",
    "docs/WIO_KNOWN_ISSUES.md": "troubleshooting",
    "docs/WIO_ERROR_CODES.md": "error-codes",
    "docs/README.md": "documentation-map",
    "README.md": "documentation-map",
    "docs/WIO_GETTING_STARTED.md": "getting-started",
    "docs/WIO_CLI_REFERENCE.md": "cli-reference",
    "docs/WIO_LANGUAGE_DRAFT.md": "language",
    "docs/spec/WIO_LANGUAGE_SPEC_0_17.md": "application",
    "docs/WIO_0_17_APPLICATION_MODEL.md": "application",
    "docs/spec/WIO_LANGUAGE_SPEC_0_16.md": "references",
    "docs/spec/WIO_LANGUAGE_SPEC_0_15.md": "attributes",
    "docs/spec/WIO_LANGUAGE_SPEC_0_13.md": "text",
    "docs/spec/WIO_LANGUAGE_SPEC_V1_COHERENCE.md": "status",
    "docs/spec/WIO_LANGUAGE_SPEC_0_11.md": "errors",
    "docs/spec/WIO_LANGUAGE_SPEC_0_10.md": "generics",
    "docs/spec/WIO_LANGUAGE_SPEC_0_9.md": "generics",
    "docs/spec/WIO_LANGUAGE_SPEC_0_8.md": "types",
    "docs/spec/WIO_STD_SPEC_0_11.md": "std",
    "docs/WIO_ASYNC_MODEL.md": "async-model",
    "docs/WIO_ASYNC_EVOLUTION_PLAN.md": "async-model",
    "docs/WIO_ATTRIBUTE_SYSTEM_PLAN.md": "attributes",
    "docs/WIO_LANGUAGE_EVOLUTION_PLAN.md": "status",
    "docs/REFERENCE_LIFETIMES.md": "references",
    "docs/WIO_STD.md": "std",
    "docs/WIO_PROJECT_SYSTEM.md": "project-system",
    "docs/WIO_EDITOR_ECOSYSTEM_PLAN.md": "editors",
    "docs/WIO_SELF_HOSTED_CLI.md": "cli-reference",
    "docs/FILESYSTEM_ERROR_POLICY.md": "errors",
    "docs/FUZZING.md": "testing",
    "docs/WIO_INTEROP_GUIDE.md": "interop",
    "docs/WIO_SDK.md": "sdk",
    "docs/WIO_SDK_0_14_PARITY_MATRIX.md": "sdk",
    "docs/WIO_SDK_EVOLUTION_PLAN.md": "sdk",
    "docs/WIO_SDK_0_13_PARITY_MATRIX.md": "sdk",
    "docs/WIO_RUNTIME_TYPE_MODEL.md": "types",
    "docs/WIO_PERFORMANCE.md": "performance",
    "docs/WIO_EXAMPLES.md": "documentation-map",
    "docs/WIO_TROUBLESHOOTING.md": "troubleshooting",
    "docs/WIO_FAQ.md": "troubleshooting",
    "docs/WIO_COMPATIBILITY.md": "status",
    "docs/WIO_V1_FREEZE.md": "status",
    "docs/WIO_V1_RELEASE_PLAN.md": "status",
    "docs/WIO_POST_V1_ROADMAP.md": "changes",
    "docs/WIO_TRACEABILITY.md": "testing",
    "docs/WIO_0_17_ACCEPTANCE.md": "changes",
    "docs/WIO_0_17_RELEASE_NOTES.md": "changes",
    "docs/WIO_0_16_ACCEPTANCE.md": "changes",
    "docs/WIO_0_16_RELEASE_NOTES.md": "changes",
    "docs/WIO_0_15_RELEASE_NOTES.md": "changes",
    "docs/WIO_0_14_RELEASE_NOTES.md": "changes",
    "docs/WIO_0_13_RELEASE_NOTES.md": "changes",
    "docs/en/overview.md": "documentation-map",
    "docs/en/status.md": "status",
    "docs/en/getting-started.md": "getting-started",
    "docs/en/syntax.md": "language",
    "docs/en/variables.md": "variables",
    "docs/en/types.md": "types",
    "docs/en/operators.md": "operators",
    "docs/en/control-flow.md": "control-flow",
    "docs/en/functions.md": "functions",
    "docs/en/generics.md": "generics",
    "docs/en/components.md": "components",
    "docs/en/objects.md": "objects",
    "docs/en/interfaces.md": "interfaces",
    "docs/en/extensions.md": "extensions",
    "docs/en/references.md": "references",
    "docs/en/memory.md": "memory",
    "docs/en/errors.md": "errors",
    "docs/en/text.md": "text",
    "docs/en/containers.md": "containers",
    "docs/en/modules.md": "modules",
    "docs/en/attributes.md": "attributes",
    "docs/en/reflection.md": "reflection",
    "docs/en/async.md": "async-model",
    "docs/en/concurrency.md": "concurrency",
    "docs/en/application.md": "application",
    "docs/en/backends.md": "backends",
    "docs/en/native.md": "interop",
    "docs/en/sdk.md": "sdk",
    "docs/en/cli.md": "cli-reference",
    "docs/en/projects.md": "project-system",
    "docs/en/editors.md": "editors",
    "docs/en/testing.md": "testing",
    "docs/en/performance.md": "performance",
    "docs/en/troubleshooting.md": "troubleshooting",
    "docs/en/stdlib.md": "std",
    "docs/en/builtins.md": "builtin-methods",
    "docs/en/diagnostics.md": "error-codes",
    "docs/en/changes.md": "changes"
  }
}
