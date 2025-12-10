#!/bin/bash
# Скрипт для загрузки проекта в GitHub репозиторий
# Использование: bash push-to-github.sh

set -e

echo "🚀 Загрузка проекта в GitHub..."

# Проверка наличия изменений
if [ -z "$(git status --porcelain)" ]; then
    echo "⚠️  Нет изменений для коммита"
else
    echo "📝 Добавление файлов..."
    git add .
    
    echo "💾 Создание коммита..."
    git commit -m "feat: initial commit - forex-be Node.js/Express backend project" || echo "Коммит уже существует"
fi

# Проверка remote
REMOTE_URL=$(git remote get-url origin 2>/dev/null || echo "")
if [ -z "$REMOTE_URL" ]; then
    echo "🔗 Настройка remote..."
    git remote add origin https://github.com/fatnassioussema996-web/backend.git
elif [[ ! "$REMOTE_URL" == *"fatnassioussema996-web/backend.git"* ]]; then
    echo "🔗 Обновление remote..."
    git remote set-url origin https://github.com/fatnassioussema996-web/backend.git
fi

echo "📤 Отправка в репозиторий..."
echo "⚠️  Вам будет предложено ввести учетные данные GitHub"
git push -u origin main

echo "✅ Проект успешно загружен в GitHub!"
echo "🔗 Репозиторий: https://github.com/fatnassioussema996-web/backend"

