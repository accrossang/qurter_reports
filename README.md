# Quarterly Report Builder

Веб-проект для генерации 3 картинок квартального отчёта по вашим данным.

## Что умеет

- принимает данные через форму
- подставляет данные в 3 шаблона (обложка, KPI, аудитория)
- экспортирует каждый шаблон в PNG
- экспортирует сразу все 3 PNG

## Запуск

1. Откройте файл `/Users/admin/Desktop/wibecodding/quartal_reports/index.html` в браузере.
2. Заполните форму слева.
3. Нажмите `Скачать 3 PNG`.

## Структура

- `/Users/admin/Desktop/wibecodding/quartal_reports/index.html` - разметка формы и 3 слайдов
- `/Users/admin/Desktop/wibecodding/quartal_reports/styles.css` - стили и адаптив
- `/Users/admin/Desktop/wibecodding/quartal_reports/app.js` - данные, рендер, графики, экспорт PNG

## Примечание

Экспорт изображений использует `html2canvas` через CDN. Для работы скачивания нужен интернет в момент открытия страницы.
