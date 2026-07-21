# Personal Expense Manager

API quản lý chi tiêu cá nhân, xây dựng bằng [NestJS](https://nestjs.com) + TypeORM (SQLite).

## Cài đặt

```bash
npm install
```

## Chạy ứng dụng

```bash
# development
npm run start

# watch mode
npm run start:dev

# production
npm run start:prod
```

## Chạy test

```bash
# unit test
npm run test

# e2e test
npm run test:e2e

# coverage
npm run test:cov
```

## API Endpoints

| Method | Endpoint                     | Mô tả                          |
| ------ | ----------------------------- | ------------------------------- |
| POST   | `/expenses`                   | Tạo khoản chi tiêu mới          |
| GET    | `/expenses`                   | Lấy danh sách chi tiêu          |
| GET    | `/expenses/summary/by-category` | Tổng chi tiêu theo danh mục   |
| GET    | `/expenses/:id`                | Lấy chi tiết một khoản chi tiêu |
| PATCH  | `/expenses/:id`                | Cập nhật khoản chi tiêu         |
| DELETE | `/expenses/:id`                | Xóa khoản chi tiêu              |

### Ví dụ body khi tạo mới (POST /expenses)

```json
{
  "amount": 50000,
  "description": "Ăn trưa",
  "category": "Ăn uống",
  "expenseDate": "2026-06-14T00:00:00.000Z"
}
```

## Cấu trúc thư mục

```
src/
├── app.controller.ts
├── app.module.ts
├── app.service.ts
├── main.ts
└── expense/
    ├── dto/
    │   ├── create-expense.dto.ts
    │   └── update-expense.dto.ts
    ├── expense.controller.ts
    ├── expense.entity.ts
    ├── expense.module.ts
    └── expense.service.ts
```
