Unicode true
RequestExecutionLevel user
!include "MUI2.nsh"
!include "x64.nsh"
Name "Q-Express"
OutFile "Q-Express_Instalar.exe"
InstallDir "$LOCALAPPDATA\Q-Express Cliente"
SetCompressor /SOLID lzma
SetCompressorDictSize 16
BrandingText "Q-Express  |  Cliente de Windows"
!define MUI_ICON "${NSISDIR}\Contrib\Graphics\Icons\box-install.ico"
!define MUI_UNICON "${NSISDIR}\Contrib\Graphics\Icons\box-uninstall.ico"
!define MUI_WELCOMEPAGE_TITLE "Q-Express para Windows"
!define MUI_WELCOMEPAGE_TEXT "Instala el juego para tu usuario. Cierra cualquier versión abierta antes de continuar.$\r$\n$\r$\nEn línea se usará el servidor oficial. Para jugar por invitación, abre Q-Express - Servidor desde Inicio y pega la dirección de tu anfitrión.$\r$\n$\r$\nNecesitas Windows x64 y un navegador con WebGL."
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN
!define MUI_FINISHPAGE_RUN_FUNCTION abrirJuego
!define MUI_FINISHPAGE_RUN_TEXT "Abrir Q-Express"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Spanish"
Function .onInit
 ${IfNot} ${RunningX64}
   MessageBox MB_ICONSTOP "Esta versión requiere Windows de 64 bits."
   Abort
 ${EndIf}
FunctionEnd
Function abrirJuego
 ExecShell "open" "$INSTDIR\Jugar.cmd" "" SW_SHOWMINIMIZED
FunctionEnd
Section "Q-Express"
 SetShellVarContext current
 SetOutPath "$INSTDIR"
 File /r "cliente\*"
 WriteUninstaller "$INSTDIR\Desinstalar.exe"
 CreateDirectory "$SMPROGRAMS\Q-Express"
 CreateShortCut "$DESKTOP\Q-Express.lnk" "$INSTDIR\Jugar.cmd" "" "$INSTDIR\Desinstalar.exe" 0 SW_SHOWMINIMIZED
 CreateShortCut "$SMPROGRAMS\Q-Express\Q-Express.lnk" "$INSTDIR\Jugar.cmd" "" "$INSTDIR\Desinstalar.exe" 0 SW_SHOWMINIMIZED
 CreateShortCut "$SMPROGRAMS\Q-Express\Q-Express - Servidor.lnk" "$INSTDIR\Servidor.cmd"
 CreateShortCut "$SMPROGRAMS\Q-Express\Desinstalar.lnk" "$INSTDIR\Desinstalar.exe"
 WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\QExpressCliente" "DisplayName" "Q-Express"
 WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\QExpressCliente" "UninstallString" '"$INSTDIR\Desinstalar.exe"'
 WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\QExpressCliente" "DisplayVersion" "22.1"
SectionEnd
Section "Uninstall"
 SetShellVarContext current
 Delete "$DESKTOP\Q-Express.lnk"
 Delete "$SMPROGRAMS\Q-Express\Q-Express.lnk"
 Delete "$SMPROGRAMS\Q-Express\Q-Express - Servidor.lnk"
 Delete "$SMPROGRAMS\Q-Express\Desinstalar.lnk"
 RMDir "$SMPROGRAMS\Q-Express"
 DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\QExpressCliente"
 Delete "$INSTDIR\node.exe"
 Delete "$INSTDIR\node.LICENSE"
 Delete "$INSTDIR\Jugar.cmd"
 Delete "$INSTDIR\Servidor.cmd"
 Delete "$INSTDIR\servidor.cjs"
 Delete "$INSTDIR\LEEME.txt"
 RMDir /r "$INSTDIR\dist"
 RMDir /r "$INSTDIR\tools"
 RMDir /r "$INSTDIR\windows"
 Delete "$INSTDIR\Desinstalar.exe"
 RMDir "$INSTDIR"
SectionEnd
