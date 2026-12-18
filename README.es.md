<p align="center"><img src="assets/demo.gif" alt="ARA 1557 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1557 logo" width="120"></p>

# ARA 1557 — Cuaderno de Cumplimiento de ONG

**Lista de gobernanza, ítems vencidos y plazos, en un solo archivador.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1557/actions/workflows/ci.yml/badge.svg)

## Qué hace

Audita la lista de gobernanza de una ONG por área: estado hecho/en curso/pendiente, ítems vencidos y por vencer, porcentaje de cumplimiento y nota que penaliza atrasos.

- Panel oscuro de cristal único: ngo charter binder, acento #34d399
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código
- Aviso legal honesto en la interfaz y en los tres README

## Interfaz

![ARA 1557](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1557 demo
./bin/ara1557 audit exemplo/compliance.json
./bin/ara1557 grafico assets/grafico.svg
./bin/ara1557 serve   # http://127.0.0.1:15570
make check
```

## Demo determinista

```text
ARA 1557 — NGO Compliance Notebook (demo, 2026-12-18)
- Data protection register     policies · done
- Annual accounts filed        finance · done
- Board minutes signed         governance · done
- Safeguarding policy review   policies · todo · 3d overdue
- Donor report published       transparency · doing · due in 6d
- Volunteer agreements updated people · todo · due in 12d
- Tax exemption renewal        finance · doing · due in 21d
- Assembly notice sent         governance · todo · due in 30d
score 33/100 · 3/8 · 3/8 · 1 · 2 · 5
⚠ Safeguarding policy review overdue by 3 day(s)
```

## Ejemplo de entrada

[`exemplo/compliance.json`](exemplo/compliance.json) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1557","porta":15570}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/audit` | analyze JSON like the example |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Solo ayuda de planificación: esto no es asesoramiento legal y no sustituye a un abogado, contador u organismo oficial cualificado. Las reglas, plazos y formularios varían según el lugar y cambian con el tiempo; confirma en fuentes oficiales antes de actuar.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
