@echo off
cd /d "%~dp0"
echo Installing dependencies...
call npm install --no-audit --no-fund
if errorlevel 1 exit /b 1
echo Generating Prisma client...
call npx prisma generate
if errorlevel 1 exit /b 1
echo.
echo DONE! Next steps:
echo 1. Copy .env.example to .env.local and add your Neon + Cloudinary keys
echo 2. Run: npx prisma db push
echo 3. Run: npm run db:seed
echo 4. Run: npm run dev
pause
