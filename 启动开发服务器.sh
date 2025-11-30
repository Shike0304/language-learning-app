#!/bin/bash

# 英语学习工具 - 开发服务器启动脚本
# 使用方法：bash 启动开发服务器.sh

echo "========================================="
echo "  英语学习工具 - 开发服务器启动脚本"
echo "========================================="
echo ""

# 进入前端目录
cd "$(dirname "$0")/language-learning-app/frontend" || exit 1

echo "📂 当前目录: $(pwd)"
echo ""

# 检查端口是否被占用
if lsof -ti:3000 > /dev/null 2>&1; then
    echo "⚠️  端口 3000 已被占用，正在尝试关闭旧进程..."
    echo ""
    
    # 显示占用端口的进程
    echo "当前占用端口 3000 的进程："
    lsof -ti:3000 | xargs ps -p -o pid,command
    echo ""
    
    # 询问是否关闭
    read -p "是否关闭这些进程？(y/n) " -n 1 -r
    echo ""
    
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        lsof -ti:3000 | xargs kill -9
        echo "✅ 已关闭旧进程"
        sleep 1
    else
        echo "❌ 取消启动"
        exit 0
    fi
fi

echo ""
echo "🚀 正在启动开发服务器..."
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  访问地址: http://localhost:3000"
echo "  停止服务: 按 Ctrl+C"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 启动开发服务器
npm run dev
