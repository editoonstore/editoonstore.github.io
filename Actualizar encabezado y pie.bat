@echo off
cd /d "%~dp0"
py -3 build_shared_layout.py
if errorlevel 1 (
  echo No se pudo actualizar el encabezado y el pie.
  pause
  exit /b 1
)
echo Puedes cerrar esta ventana.
pause
