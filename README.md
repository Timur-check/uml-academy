# 📘 UML Академия — интерактивный курс «с нуля до профи»

Пет-проект: образовательный веб-сервис для изучения языка моделирования UML.
9 глав, 40+ информационных слайдов, 14 разобранных видов диаграмм с SVG-примерами,
48 тестовых вопросов «на подумать» — всё с плавными современными анимациями.

## 🚀 Как запустить локально

Сайт полностью статический — сборка не нужна.

**Вариант 1 (самый простой):** просто откройте `index.html` двойным кликом.

**Вариант 2 (локальный сервер):**

```bash
# если установлен Python
python -m http.server 8080
# затем откройте http://localhost:8080

# или через Node.js
npx serve .
```

## 🌐 Как бесплатно разместить на GitHub Pages

1. Создайте репозиторий на GitHub (например, `uml-academy`). Репозиторий может быть публичным — GitHub Pages для него бесплатный.
2. Загрузите файлы проекта в корень репозитория:
   - через веб-интерфейс: *Add file → Upload files*;
   - или через Git:
     ```bash
     git init
     git add .
     git commit -m "UML Academy: первый релиз"
     git branch -M main
     git remote add origin https://github.com/ВАШ_ЛОГИН/uml-academy.git
     git push -u origin main
     ```
3. Откройте *Settings → Pages* (на странице репозитория).
4. В блоке **Build and deployment** выберите:
   - Source: **Deploy from a branch**
   - Branch: **main**, папка **/ (root)** → *Save*.
5. Подождите 1–2 минуты. Сайт будет доступен по адресу:
   `https://ВАШ_ЛОГИН.github.io/uml-academy/`

## 📁 Структура проекта

```
uml-academy/
├── index.html              # каркас страницы
├── css/
│   └── styles.css          # дизайн-система + все анимации
├── js/
│   ├── icons.js            # набор линейных SVG-иконок (umlIcon('имя'))
│   ├── app.js              # движок: слайдер, тесты, прогресс
│   └── data/
│       ├── chapters-1-3.js # главы 1–3: основы, классы, use case
│       ├── chapters-4-6.js # главы 4–6: activity, sequence, state
│       └── chapters-7-9.js # главы 7–9: структурные, взаимодействия, профи
├── scripts/
│   ├── make-icon.cjs       # генератор фирменной иконки icon.ico
│   └── make-shortcut.cjs   # создатель ярлыка на рабочем столе (Windows)
├── assets/
│   └── icon.ico            # иконка сайта/ярлыка (32×32)
└── README.md
```

## 🖥️ Ярлык на рабочем столе (Windows)

Уже создан: `UML Академия.url` на рабочем столе открывает сайт локально
(без сервера — сайт полностью статический) и использует фирменную иконку.

Чтобы пересоздать (например, после переезда папки):

```bash
node scripts/make-icon.cjs      # перегенерировать assets/icon.ico
node scripts/make-shortcut.cjs  # создать ярлык на рабочем столе
```

После публикации на GitHub Pages можно указать онлайн-адрес:

```bash
node scripts/make-shortcut.cjs "https://ВАШ_ЛОГИН.github.io/uml-academy/"
```

## ✏️ Как добавить/изменить контент

Весь учебный материал лежит в `js/data/*.js` в виде обычных JS-объектов.
Формат слайда:

```js
{
  title: 'Заголовок слайда',
  subtitle: 'Подзаголовок',
  blocks: [
    { t: 'lead',  html: 'Вводный абзац' },
    { t: 'p',     html: 'Обычный абзац' },
    { t: 'list',  items: ['пункт 1', 'пункт 2'] },
    { t: 'svg',   code: '<svg ...>...</svg>', caption: 'подпись' },
    { t: 'callout', kind: 'tip', html: 'совет' },   // tip | warn | pro | info
    { t: 'table', head: ['A', 'B'], rows: [['1','2']] },
    { t: 'cards', items: [{ title: '...', html: '...' }] },
    { t: 'steps', items: [{ title: '...', html: '...' }] },
    { t: 'terms', items: [{ t: 'термин', d: 'определение' }] },
    { t: 'compare', bad: { title: '…', items: [] }, good: { title: '…', items: [] } }
  ]
}
```

Тест — это `quiz: { title, intro, questions: [{ q, options, correct, why }] }`.

Иконки — имена из `js/icons.js` (compass, classes, user, flow, sequence, state,
components, sliders, award, bulb, warn, rocket, info, …). Например:
`icon: 'classes'` у главы или `{ icon: 'clock', title: '…' }` у мини-карточки.

## 🧰 Технологии

- Чистые HTML + CSS + JavaScript, без фреймворков и сборки.
- Прогресс обучения сохраняется в `localStorage` браузера.
- Все примеры диаграмм нарисованы вручную в SVG — зависимостей нет.

---
Учитесь с удовольствием! 🎓
