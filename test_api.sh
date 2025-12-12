#!/bin/bash

echo "Тест 1: Проверка добавления лида"
curl -X POST 'https://crm.belmar.pro/api/v1/addlead' \
  -H 'token: ba67df6a-a17c-476f-8e95-bcdb75ed3958' \
  -H 'Content-Type: application/json' \
  -d '{
    "firstName": "Иван",
    "lastName": "Петров",
    "phone": "+447123456789",
    "email": "test'$(date +%s)'@example.com",
    "countryCode": "GB",
    "box_id": 28,
    "offer_id": 5,
    "landingUrl": "http://localhost:8000",
    "ip": "127.0.0.1",
    "password": "qwerty12",
    "language": "en"
  }'

echo -e "\n\nТест 2: Получение статусов лидов"
curl -X POST 'https://crm.belmar.pro/api/v1/getstatuses' \
  -H 'token: ba67df6a-a17c-476f-8e95-bcdb75ed3958' \
  -H 'Content-Type: application/json' \
  -d '{
    "date_from": "2024-12-01 00:00:00",
    "date_to": "2025-12-31 23:59:59",
    "page": 0,
    "limit": 10
  }'

echo -e "\n"
