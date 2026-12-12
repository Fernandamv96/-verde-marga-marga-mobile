# 📱 Verde Marga Marga · Mockup móvil

[![CI](https://github.com/Fernandamv96/-verde-marga-marga-mobile/actions/workflows/ci.yml/badge.svg)](https://github.com/Fernandamv96/-verde-marga-marga-mobile/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-BD93F9)](LICENSE)

Mockup interactivo de la **app móvil** de Verde Marga Marga (reciclaje con eco-puntos), presentado dentro de un marco de teléfono. Los datos son simulados.

**Demo:** <https://verde-marga-marga-mobile.vercel.app>

![Mockup móvil con eco-puntos e impacto (datos simulados)](docs/preview.png)

> Versión web: [verde-marga-marga-web](https://github.com/Fernandamv96/verde-marga-marga-web)

## ¿Qué problema resuelve?

Muestra a usuarios y evaluadores cómo se usaría la app en el teléfono (reciclar, ver el impacto y canjear premios) antes de desarrollarla de forma nativa.

## Stack

HTML + Tailwind CSS (CDN) + JavaScript plano. Sin build.

```
index.html              Marco del teléfono y navegación
css/styles.css          Estilos propios
js/data.js              Datos de ejemplo
js/icons.js             Iconos SVG
js/pages.js             HTML de cada pantalla
js/app.js               Navegación, modales y eventos
js/tailwind-config.js   Colores de la marca
```

## Qué está simulado

El escaneo QR, la validación en blockchain, los sensores de los contenedores y las recomendaciones de IA son de demostración. No hay backend: al recargar la página todo vuelve al estado inicial.

## Cómo correrlo localmente

```bash
npm ci && npm start     # http://localhost:8000
npm run lint            # html-validate
```

## 🔒 Calidad y seguridad

- CI en cada push y PR: `html-validate`, además de CodeQL, Dependabot y gitleaks en pre-commit.
- Para reportar vulnerabilidades, mira [SECURITY.md](SECURITY.md).

## 💡 Qué aprendí

- A diseñar primero para móvil (navegación inferior, tarjetas y jerarquía de métricas).
- A limpiar el código generado por IA: se quitó un widget publicitario inyectado que abría enlaces externos sin `noopener`, y un script que enviaba datos de la página a la ventana que la incrustara.

## 📄 Licencia

[MIT](LICENSE) © 2026 Fernanda (Fernandamv96)
