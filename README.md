# Mastery Hub (`sairan-ds.github.io`)

Персональный каталог интерактивных курсов на GitHub Pages.

## Как устроено
- Главный портал живёт в этом репозитории и открывается на `https://sairan-ds.github.io/`.
- Каждый курс хранится в своём независимом репозитории с включённым GitHub Pages (`https://sairan-ds.github.io/<repo-name>/`).
- Все курсы делят один домен (`sairan-ds.github.io`), поэтому хаб автоматически читает общий прогресс, заметки и синхронизирует тему через `localStorage`.

## Как добавить новый курс
1. Опубликуйте репозиторий курса на GitHub Pages (ветка `main`, корень `/`, файл `.nojekyll`).
2. Добавьте объект с метаданными курса в `courses.js` (`storagePrefix`, `webUrl`, `localUrl`, `lessonsCount`).
3. Запушьте изменение в `Sairan-ds.github.io` — карточка сразу появится в каталоге.
