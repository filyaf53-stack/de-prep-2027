
# Языковой портал «de-prep»

## 🎯 Цель проекта
Разработка веб-сайта для языковой школы. Проект представляет собой учебный портал, где пользователи могут ознакомиться с курсами, рассчитать примерную стоимость обучения, записаться на занятия и оставить заявку. 

## 🛠 Стек технологий
* **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
* **Backend:** PHP 8.0.10
* **База данных:** MySQL / MariaDB 10.4.21
* **Веб-сервер:** Apache (в составе XAMPP 8.0.10)
* **Среда разработки:** Visual Studio Code
* **Инструменты проектирования:** Figma, draw.io (Прототип Figma - https://www.figma.com/design/BwWR0VJPkFNJbiSRH8G7n8/Praktika?node-id=0-1&t=3RkXpdRCO35Bjozq-1)
* **Система контроля версий:** Git 2.53.0

## 📂 Структура проекта
```text
de-prep-2027/
├── uml/            # Диаграммы (задания 1-2)
├── proto/          # Прототипы, экспорты Figma
├── site/           # Фронтенд: index.html, courses.html, signup.html
│   ├── css/        # Стили
│   ├── js/         # Скрипты
│   └── img/        # Изображения
├── server/         # Бэкенд: save.php, db.php
├── db/             # SQL-скрипты: schema.sql, seed.sql, dump.sql
└── reports/        # Ежедневные отчеты: day-01.md ... day-12.md