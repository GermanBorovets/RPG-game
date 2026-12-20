# RPG-game

Домашнее задание 14, тема 4.2 «Модули и webpack».

```sh
npm ci
npm run lint
npm run build
npm start
```

После запуска сервера откройте [http://127.0.0.1:8080](http://127.0.0.1:8080).
Команда `npm run build` собирает проект в режиме production.
Для сборки в режиме development выполните `npm run build:dev`.

Webpack использует `src/index.js` как точку входа. Babel обрабатывает JavaScript,
MiniCssExtractPlugin извлекает CSS в `dist/style.css`, а HtmlWebpackPlugin
подключает CSS и JS в `dist/index.html`. Сервер раздаёт каталог `dist`.

Модуль `game.js` импортирует шесть классов персонажей и сообщает об их
загрузке на странице. В `src/js/characters` и `src/js/weapons` каждый класс
объявлен в отдельном файле. Тела классов оставлены пустыми по условию задачи.
