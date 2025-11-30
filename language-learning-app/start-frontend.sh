#!/bin/bash

echo "🚀 启动英语学习应用前端..."
echo ""

cd "$(dirname "$0")/frontend"

# 检查 node_modules 是否存在
if [ ! -d "node_modules" ]; then
    echo "📦 首次运行，正在安装依赖..."
    npm install
    echo ""
fi

echo "✅ 依赖已就绪"
echo "🌐 启动开发服务器..."
echo ""
echo "前端将在以下地址运行："
echo "👉 http://localhost:5173"
echo ""
echo "按 Ctrl+C 停止服务器"
echo ""

npm run dev
