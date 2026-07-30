<#
 .SYNOPSIS
    一键把 LLM 学习站部署到 GitHub Pages。
 .DESCRIPTION
    1) 初始化 / 复用本地 git 仓库
    2) 提交全部文件
    3) 关联（或复用）远程仓库并推送到 main
    4) 之后在 GitHub 仓库 Settings -> Pages 选 main /(root) 即可
 .USAGE
    cd D:\work\llm-lab
    .\deploy.ps1
#>

$ErrorActionPreference = "Stop"

# 自动定位到脚本所在目录，保证在哪里运行都能找到项目文件
$root = Split-Path -Parent $MyInvocation.MyCommand.Definition
Set-Location $root

Write-Host "==> 当前目录: $root" -ForegroundColor Cyan

# 1. 初始化 git（如果还没有）
if (-not (Test-Path .git)) {
    Write-Host "==> 初始化 git 仓库..." -ForegroundColor Yellow
    git init
    git branch -M main
} else {
    Write-Host "==> 已存在 git 仓库，跳过 init" -ForegroundColor DarkGray
}

# 2. 配置远程仓库
$remote = git remote get-url origin 2>$null
if (-not $remote) {
    $repo = Read-Host "请输入你的 GitHub 仓库地址 (例如 https://github.com/<用户名>/llm-lab.git)"
    git remote add origin $repo
} else {
    Write-Host "==> 已关联远程: $remote" -ForegroundColor DarkGray
}

# 3. 提交
Write-Host "==> 添加并提交文件..." -ForegroundColor Yellow
git add .
$msg = Read-Host "提交说明 (回车使用默认: update LLM learning site)"
if (-not $msg) { $msg = "update LLM learning site" }
git commit -m $msg

# 4. 推送
Write-Host "==> 推送到 GitHub (main)..." -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "==> 推送成功！" -ForegroundColor Green
    Write-Host "    接下来到 GitHub 仓库 -> Settings -> Pages" -ForegroundColor White
    Write-Host "    选择 Source: Deploy from a branch / Branch: main / /(root) -> Save" -ForegroundColor White
    Write-Host "    约 1-2 分钟后访问 https://<用户名>.github.io/llm-lab/" -ForegroundColor White
} else {
    Write-Host "==> 推送失败，请检查远程地址 / 网络 / GitHub 登录状态。" -ForegroundColor Red
}
