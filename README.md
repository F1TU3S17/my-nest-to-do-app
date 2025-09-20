# Task Management App

Полнофункциональное приложение для управления задачами с Kanban-доской. Состоит из backend на NestJS и frontend на React с поддержкой drag-and-drop.

## Описание

Приложение позволяет создавать, редактировать, удалять и организовывать задачи в виде Kanban-доски. Задачи имеют статусы (todo, in_progress, done), приоритеты (low, medium, high) и сроки выполнения. Frontend предоставляет интуитивный интерфейс с возможностью перетаскивания задач между колонками.

## Технологии

### Backend
- **NestJS** - фреймворк для Node.js
- **TypeScript** - типизированный JavaScript
- **Swagger** - документация API
- **Class Validator** - валидация данных

### Frontend
- **React 19** - библиотека для создания пользовательских интерфейсов
- **Vite** - инструмент сборки
- **TypeScript** - типизированный JavaScript
- **Tailwind CSS** - утилитарный CSS-фреймворк
- **@dnd-kit** - библиотека для drag-and-drop функциональности

## Установка и запуск

### Предварительные требования
- Node.js (версия 18 или выше)
- npm или yarn

### Backend

1. Перейдите в корневую директорию проекта:
   ```bash
   cd my-nest-app
   ```

2. Установите зависимости:
   ```bash
   npm install
   ```

3. Запустите сервер в режиме разработки:
   ```bash
   npm run start:dev
   ```

Сервер будет доступен по адресу `http://localhost:3000`. API документация Swagger доступна по адресу `http://localhost:3000/api`.

### Frontend

1. Перейдите в директорию frontend:
   ```bash
   cd src/frontend
   ```

2. Установите зависимости:
   ```bash
   npm install
   ```

3. Запустите приложение в режиме разработки:
   ```bash
   npm run dev
   ```

Приложение будет доступно по адресу `http://localhost:5173`.

## Структура проекта

```
my-nest-app/
├── src/
│   ├── app/                 # Основной модуль приложения
│   ├── tasks/               # Модуль задач
│   │   ├── dto/            # Data Transfer Objects
│   │   ├── entities/       # Сущности базы данных
│   │   ├── enums/          # Перечисления
│   │   └── tasks.service.ts # Сервис задач
│   ├── users/              # Модуль пользователей
│   └── frontend/           # Frontend приложение
│       ├── src/
│       │   ├── components/ # React компоненты
│       │   └── services/   # API сервисы
│       └── public/         # Статические файлы
├── test/                   # E2E тесты
└── dist/                   # Скомпилированные файлы (после сборки)
```

## API Endpoints

### Задачи (Tasks)

- `GET /api/tasks/all` - Получить все задачи
- `GET /api/tasks/:id` - Получить задачу по ID
- `POST /api/tasks/create` - Создать новую задачу
- `PATCH /api/tasks/:id` - Обновить задачу
- `DELETE /api/tasks/:id` - Удалить задачу
- `PATCH /api/tasks/:id/done` - Изменить статус выполнения
- `GET /api/tasks/status/:status` - Получить задачи по статусу
- `GET /api/tasks/priority/:priority` - Получить задачи по приоритету
- `GET /api/tasks/overdue` - Получить просроченные задачи

### Пользователи (Users)

- `GET /api/users/all` - Получить всех пользователей
- `GET /api/users/:id` - Получить пользователя по ID
- `POST /api/users/create` - Создать нового пользователя
- `PATCH /api/users/:id` - Обновить пользователя
- `DELETE /api/users/:id` - Удалить пользователя

## Сборка для продакшена

### Backend
```bash
npm run build
npm run start:prod
```

### Frontend
```bash
npm run build
npm run preview
```

## Тестирование

### Backend
```bash
# Unit тесты
npm run test

# E2E тесты
npm run test:e2e

# Тесты с покрытием
npm run test:cov
```

### Frontend
```bash
npm run lint
```

## Разработка

### Скрипты

#### Backend
- `npm run start:dev` - Запуск в режиме разработки с hot-reload
- `npm run start:debug` - Запуск в режиме отладки
- `npm run lint` - Проверка кода ESLint
- `npm run format` - Форматирование кода Prettier

#### Frontend
- `npm run dev` - Запуск dev сервера Vite
- `npm run build` - Сборка для продакшена
- `npm run preview` - Предпросмотр собранного приложения
- `npm run lint` - Проверка кода ESLint

## Конфигурация

- **Порт backend**: 3000 (по умолчанию для NestJS)
- **Порт frontend**: 5173 (по умолчанию для Vite)
- **API base URL**: `http://localhost:3000/api` (в frontend/src/services/api.ts)

## Лицензия

UNLICENSED
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
