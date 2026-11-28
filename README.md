# PulseClick — SEO-лендинг утилиты Auto Clicker для Windows 11 / 10

Статический, быстрый и полностью автономный англоязычный SEO-лендинг для десктопной утилиты **PulseClick** (только Windows 11 / Windows 10, 64-bit). Работает без сторонних фреймворков, шрифтовых CDN и внешних скриптов.

## Структура проекта

- `index.html` — главная страница с SEO-разметкой (`meta`, Open Graph, Twitter Card, `canonical`, JSON-LD `SoftwareApplication` + `FAQPage`), интерактивным симулятором интерфейса PulseClick и CPS-тестером, Bento-сеткой возможностей, пошаговой инструкцией, блоком скачивания, SHA-256 проверкой, таблицей требований и FAQ-аккордеоном.
- `styles.css` — тёмная тема в стиле Windows 11 Fluent, адаптивная верстка до `360px`, высокий контраст WCAG, поддержка `prefers-reduced-motion`.
- `app.js` — логика интерактивного симулятора (Mouse Clicker / Key Presser, пресеты интервала в мс, горячие клавиши, ручной и автоматический тест CPS), доступный FAQ-аккордеон, копирование PowerShell-команды SHA-256 и безопасная проверка наличия бинарников в `./downloads/`.
- `robots.txt` и `sitemap.xml` — базовые SEO-файлы с плейсхолдером домена `https://example.com/`.
- `keywords-windows.csv` — UTF-8 таблица Windows-кластера ключевых слов (колонки метрик Google Ads оставлены пустыми для заполнения вашими актуальными выгрузками из Keyword Planner).
- `negative-keywords-windows.txt` — список минус-слов для отсечения нецелевых ОС, мобильного трафика, расширений и аппаратных кликеров.
- `downloads/` — папка для размещения ваших реальных Windows-сборок.

---

## Пошаговая настройка перед публикацией

### 1. Замена бренда (если нужно переименовать `PulseClick`)
Сделайте поиск и замену строки `PulseClick` на название вашего продукта в файлах:
- `index.html` (заголовки, мета-теги, JSON-LD, тексты, имена файлов скачивания)
- `app.js` (тексты модальных окон и команда PowerShell)

### 2. Замена домена `https://example.com/`
Замените `https://example.com/` на ваш реальный домен (с `https://`) в следующих файлах:
- `index.html` — `<link rel="canonical">`, `og:url`, а также `url` и `downloadUrl` внутри JSON-LD.
- `robots.txt` — директива `Sitemap:`.
- `sitemap.xml` — тег `<loc>` (при необходимости обновите `<lastmod>`).

### 3. Добавление реальных сборок Windows (`.exe` и `.zip`)
Поместите ваши собранные и проверенные релизные файлы в папку `./downloads/` с точными именами:
- `./downloads/PulseClick-Setup-x64.exe`
- `./downloads/PulseClick-Portable-x64.zip`

*(Если имена файлов отличаются, обновите атрибуты `href`, `download` и `data-file-label` в `index.html`, а также `downloadUrl` в JSON-LD.)*

### 4. Обновление контрольных сумм SHA-256
Вычислите SHA-256 ваших релизных файлов в Windows PowerShell:

```powershell
Get-FileHash .\downloads\PulseClick-Setup-x64.exe -Algorithm SHA256
Get-FileHash .\downloads\PulseClick-Portable-x64.zip -Algorithm SHA256
```

Вставьте полученные хеши вместо `[PENDING_RELEASE_BUILD_SHA256_CHECKSUM]` в блоке `#verify-hash` в файле `index.html`.

### 5. Юридические страницы и контакты
В футере `index.html` ссылки `Privacy Policy`, `Terms of Use` и `Contact` сейчас открывают информационные заглушки. Перед релизом замените их на ссылки на ваши реальные страницы (`privacy.html`, `terms.html`) и контактный email.

---

## Локальный предпросмотр

Поскольку `app.js` проверяет наличие файлов в `./downloads/` через `HEAD`-запрос, удобнее запускать лендинг через локальный HTTP-сервер:

```powershell
# Вариант 1: Python
python -m http.server 8080

# Вариант 2: Node.js
npx serve .
```

После запуска откройте в браузере `http://localhost:8080/`.

## Деплой

Проект полностью статический — достаточно загрузить содержимое папки в корень любого статического хостинга (Cloudflare Pages, Netlify, Vercel, Nginx/Apache или S3/CDN) вместе с бинарниками в `./downloads/`.
