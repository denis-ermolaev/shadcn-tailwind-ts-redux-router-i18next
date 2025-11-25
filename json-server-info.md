`json-server` – это очень удобный инструмент, который позволяет за считанные секунды создать полноценный REST API из обычного JSON-файла. Это особенно полезно для быстрой разработки фронтенда, когда бэкенд ещё не готов.

Давайте разберем, как его использовать.

### 1. Установка

Прежде всего, вам нужно установить `json-server`. Для этого понадобится Node.js и npm (или yarn).

- **Через npm:**

  ```bash
  npm install -g json-server
  ```

  Опция `-g` означает глобальную установку, это позволит запускать `json-server` из любого места в вашей системе.

- **Через yarn:**
  ```bash
  yarn global add json-server
  ```

### 2. Создание файла с данными (db.json)

После установки вам понадобится JSON-файл, который будет служить вашей базой данных. Обычно его называют `db.json`. Создайте этот файл в любом удобном для вас месте и добавьте в него данные.

Пример `db.json`:

```json
{
  "posts": [{ "id": 1, "title": "json-server", "author": "typicode" }],
  "comments": [{ "id": 1, "podyId": 1, "body": "some comment" }],
  "profile": { "name": "typicode" }
}
```

Здесь:

- `posts`, `comments`, `profile` — это коллекции (или ресурсы), к которым вы сможете обращаться по URL.
- Каждый элемент в массиве `posts` и `comments` считается отдельной записью с уникальным `id`.
- `profile` — это одиночный ресурс.

### 3. Запуск json-server

Теперь, когда у вас есть `db.json`, вы можете запустить `json-server`. Откройте терминал, перейдите в директорию, где находится ваш `db.json` файл, и выполните команду:

```bash
json-server --watch db.json
```

После выполнения этой команды вы увидите что-то похожее на это:

```
  _.-'`'-._
'`-._     _.'`
   _.-'`'-._`
  '-._     _.-'
      _.-'`'-._
     '-._   _.-'
         `'-'

  json-server -typicode/json-server

  Oops, no --routes file was provided, so the default routes will be used.

  Loading db.json
  Done

  Resources
  http://localhost:3000/posts
  http://localhost:3000/comments
  http://localhost:3000/profile

  Home
  http://localhost:3000

  Type s + enter to reload database
  Type q + enter to quit
```

`json-server` по умолчанию запускается на порту `3000`. Вы можете получить доступ к вашим данным по следующим адресам:

- `http://localhost:3000/posts` — все посты
- `http://localhost:3000/posts/1` — пост с ID 1
- `http://localhost:3000/comments` — все комментарии
- `http://localhost:3000/profile` — профиль

Опция `--watch` (или `-w`) очень важна: она заставляет `json-server` отслеживать изменения в `db.json`. Если вы измените данные в файле, `json-server` автоматически перезагрузится, и изменения будут доступны через API.

### 4. Использование API

Когда `json-server` запущен, вы можете использовать стандартные HTTP-методы (GET, POST, PUT, PATCH, DELETE) для взаимодействия с вашими данными.

**Примеры:**

- **GET (получение данных):**

  - `GET /posts`
  - `GET /posts/1`
  - `GET /comments?podyId=1` (фильтрация)
  - `GET /posts?_sort=views&_order=asc` (сортировка)
  - `GET /posts?_page=1&_limit=5` (пагинация)

- **POST (создание новой записи):**

  - Отправьте POST-запрос на `/posts` с JSON-телом:
    ```json
    { "title": "Новый пост", "author": "User" }
    ```
    `json-server` автоматически добавит `id`.

- **PUT (полная замена записи):**

  - Отправьте PUT-запрос на `/posts/1` с JSON-телом. Заменит всю запись с `id=1`.

- **PATCH (частичное обновление записи):**

  - Отправьте PATCH-запрос на `/posts/1` с JSON-телом (например, `{ "title": "Обновленный заголовок" }`). Изменит только указанные поля.

- **DELETE (удаление записи):**
  - Отправьте DELETE-запрос на `/posts/1`.

### 5. Дополнительные возможности

- **Изменение порта:**
  ```bash
  json-server --watch db.json --port 8000
  ```
- **Статические файлы:** Вы можете указать директорию для статических файлов.

  ```bash
  json-server --watch db.json --static ./public
  ```

  Теперь файлы из папки `public` будут доступны по URL.

- **Маршруты (routes):** Для более сложных сценариев можно создать файл `routes.json` для переопределения URL.
  ```json
  {
    "/api/*": "/$1",
    "/blog/:resource/:id/show": "/:resource/:id"
  }
  ```
  Запуск: `json-server --watch db.json --routes routes.json`
  Например, запрос на `/api/posts` будет фактически обращаться к `/posts`.

`json-server` — это мощный и легкий инструмент для имитации бэкенда, который значительно ускоряет разработку фронтенда и прототипирование.
