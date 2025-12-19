#!/bin/bash

# Script para crear la APK de la aplicación Ionic
echo "Verificando si Android Studio está instalado..."

if [ -d "android" ]; then
    echo "Directorio Android encontrado."
else
    echo "Error: No se encontró el directorio Android. Asegúrate de haber ejecutado: npx cap add android"
    exit 1
fi

echo "Sincronizando archivos..."
npx cap sync android

echo "Abriendo Android Studio para compilar la APK..."
echo "NOTA: Si no tienes Android Studio instalado, debes instalarlo primero."
echo "Puedes descargarlo desde: https://developer.android.com/studio"

if command -v android-studio &> /dev/null; then
    android-studio android/
elif [ -d "/opt/android-studio" ]; then
    /opt/android-studio/bin/studio.sh android/ &
elif [ -d "$HOME/android-studio" ]; then
    $HOME/android-studio/bin/studio.sh android/ &
else
    echo "No se pudo encontrar Android Studio. Instálalo y vuelve a intentar."
    echo "Alternativamente, puedes abrir manualmente el directorio android/ en Android Studio."
fi

echo ""
echo "Para compilar la APK manualmente en Android Studio:"
echo "1. Abre el proyecto en Android Studio"
echo "2. Selecciona Build > Build Bundle(s) / APK(s) > Build APK(s)"
echo "3. La APK se generará en android/app/build/outputs/apk/"
echo ""
echo "Para compilar desde línea de comandos (si tienes el SDK instalado):"
echo "cd android && ./gradlew assembleDebug"
echo "La APK de debug se encontrará en: android/app/build/outputs/apk/debug/app-debug.apk"

