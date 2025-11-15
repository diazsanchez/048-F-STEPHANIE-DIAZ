# Entregable: Pruebas automatizadas (Playwright)

Contenido:
- `tests/registration.spec.js` — 5 casos de prueba automatizados (Playwright Test).
- `test_cases.csv` — plantilla de casos de prueba (abre con Excel).
- `error_report.rtf` — plantilla para reporte de errores (abre con Word).
- `package.json` — script para ejecutar las pruebas.

Requisitos previos:
- Node.js y npm instalados.

Instalación rápida:
1. Abrir PowerShell en la carpeta del proyecto.
2. Ejecutar:

```
npm install
npx playwright install
```

Cómo ejecutar las pruebas:
1. Ajustar la URL base si es necesario exportando la variable de entorno `BASE_URL` (por ejemplo, en PowerShell):

```
$env:BASE_URL = 'https://la-url-de-tu-aplicacion'
npm test
```

Notas importantes:
- Los selectores (`input[name="login"]`, etc.) y los mensajes esperados (`Registration successful`, `All fields are required`, etc.) son ejemplos. Debes modificarlos para que coincidan con la aplicación real bajo prueba.
- `test_cases.csv` es una plantilla que puedes abrir con Excel y completar/ajustar según convenga.
- `error_report.rtf` es una plantilla editable en Word para documentar los fallos detectados.

Qué entregué:
- 5 casos automatizados en `tests/registration.spec.js` que cubren los criterios de aceptación de la imagen: campos obligatorios, requisitos de contraseña, y prevención de registros duplicados.

Si quieres, puedo:
- Ajustar los selectores y mensajes tras facilitarme la URL y algunos screenshots/HTML de la página de registro.
- Generar un repositorio Git y subir los archivos si me das permiso o un repositorio destino.
