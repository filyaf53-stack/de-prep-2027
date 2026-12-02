# Отчёт о проделанной работе — День 02 (02.12.2026)

**Тема:** UML: диаграмма прецедентов
**Задание ДЭ:** Задание 1 · **Время дня:** ≈4,5 ч

## 1. Выполнено по плану
1. Проанализировано ТЗ и выделены 2 актора: Клиент (Слушатель) и Менеджер.
2. Составлена таблица трассировки фраза ТЗ → прецедент
3. Построена диаграмма прецедентов (Use Case) в draw.io с границей системы Языковой портал, 8 вариантами использования, ассоциациями акторов и связью include от Записаться на курс к Выбрать курс.
4. Построена диаграмма классов (7 сущностей: Клиент, Менеджер, Курс, Заявка, Платёжный документ, Группа, Сертификат) с атрибутами, методами и связями.
5. Обе диаграммы экспортированы в форматы PNG и SVG, сохранены вместе с исходниками .drawio в директорию uml/ и зафиксированы в репозитории (Git).

## 2. Чек-лист дня (8/8)
- [x] Акторы Клиент и Менеджер — вне границы системы
- [x] ≥8 прецедентов, все покрыты таблицей трассировки
- [x] Имена прецедентов: глагол + существительное
- [x] Есть связь include с корректным направлением стрелки
- [x] Нет прецедентов-кнопок («нажать кнопку», «открыть страницу»)
- [x] Экспорт PNG + SVG + исходник .drawio в uml/
- [x] Время построения ≤25 минут зафиксировано
- [x] Коммит сделан, таблица трассировки — в отчёте

## 3. Артефакты (файлы, ссылки, коммиты)
Ссылки на диаграммы draw.io - https://viewer.diagrams.net/?tags=%7B%7D&lightbox=1&viewer-ui=classic&highlight=0000ff&edit=_blank&layers=1&nav=1&dark=auto#R5Zrbbts4EEC/Ro8BTOrqR0m2WwQtWiBbZLcvC9aiLXYp0ZDp2MnXLymSMlnZ2bS5VFoHwZgz4sXimRmJND0/rw4rQrHnz71J6sGJ/PfzgqB1gyqh1KgSF2cehF+2WOg5kh9QlEih7H9/ufXTrxB8Jw9ZvC8OD/sZkTXsHk2/1eFdgzblR1ZgKizFQXUBYRKqTot7ZQEgnirLujEDgaPhhjzobwUm2rojBd46FTljlJONa1yyusZL7thQ07C9W23FqDvqBq1xz3CzRLRvvSUFL5U1gfHR/h6TdWlGBpG+vwqZyvpOtiUq2N4y9SfSTGfDGD97+TjnOabUAqbH8eDi59t2t9ngmj+/uz8/fa/2f11d3wX8j9vN/NPD9efV1YkxtGnL7818i1nayOKuooum9dFsXxKObzZoKe174WfCVvKKCg2I4oaRmuNmfid6lbAnsolGBQKplQaQL7UVq/mNHhAYXfkdCISuvtIdojv9lTzRZbqQMos90STJ2nLaynkroVWeyjmRhYUxiiaTVqpq6qoZBzccH6zZeHyurYDDrMK8uRd6aTlglGhu+6O3+pG2mbD0ta6DMtAq0rGy7rp+qgOIOtoHXsZV4E+6SrrkrBHs5GwSEbwf0DdMP7Mt4YTVoso3xjmrrAopJWt5gbMfvIntOCU1zrt0csplTrrINNVcpUxaGbZyptm/Cu8TuAOX9tSFDZLB0fbHSDt3CXfloJWRsbSx/5vIRz+gD4aHPngKetGPeNw/4VFwmhS0kjYw2VjlYZWThcxN0k5b1beSNngdfGHYw9eFph7Ghy6/4eEL3wBfbD00Fya5tlz6ELVdyIUBOtPVRsAXxOHQAEdvAHhuoc1cqB3sEUUpDAcXpvEbUOzedhXFDk98hmIXwWHvBVlVDqwXqdRxi6GQ9uHg4jV5fdKpb6GaW4xn5+M1sEi7iyDVZChEA7PtMByi04E9Ysf3WA2SwYWpcbPXfu/tgg446VXn3y5BA28KBpZbQ7NnMSBoT9rAemZytZcmwJKZlS9TN/bmemWj1cTsVAl5bpFqp+pFK8PBkI/84YWrjgtc9DaL+67Ads0SP9IZ7LtMXaRyq1poNaux6yYN29UFLvTehGrLUbPG/L+X1bZz/RrLBlPEyZ171wMC448MTHgpYIKRgYkuBUw4MjDxpYCJXhCM/wZgkksBE48MzPRSwCQjA2NWff9/MtOxkQEXQgZOXpBM+BgZtsG1ACAs5nCFmM+sQNuyhQMeo0blD7oZWv6zbu05o/L3XjGAv2r/nrUQyqGXZqRe0l2BpaJOYowBdVvnzNkg3d46huWe/BJXzeEvdUE3OB4S+xc=

2 диаграмма- https://viewer.diagrams.net/?tags=%7B%7D&lightbox=1&viewer-ui=classic&highlight=0000ff&edit=_blank&layers=1&nav=1&dark=auto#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

Репозиторий на гитхаб - https://github.com/filyaf53-stack/de-prep-2027

## 4. Самооценка
8 / 10 (самооценка темы)

## 5. Проблемы и как решены
Проблем не было выявлено

## 6. План на завтра
Делать следующее задание, по плану

---
Статус дня: в работе · КИМ 09.02.09-1-2027 · ДЭ БУ