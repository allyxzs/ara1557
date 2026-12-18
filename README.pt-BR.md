<p align="center"><img src="assets/demo.gif" alt="ARA 1557 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1557 logo" width="120"></p>

# ARA 1557 — Caderno de Conformidade de ONG

**Checklist de governança, itens vencidos e prazos — num fichário só.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1557/actions/workflows/ci.yml/badge.svg)

## O que faz

Audita o checklist de governança de uma ONG por área: status feito/em andamento/pendente, itens vencidos e a vencer, percentual de conformidade e nota que penaliza atrasos.

- Dashboard escuro de vidro único: ngo charter binder, acento #34d399
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código
- Ressalva jurídica honesta na interface e nos três READMEs

## Interface

![ARA 1557](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1557 demo
./bin/ara1557 audit exemplo/compliance.json
./bin/ara1557 grafico assets/grafico.svg
./bin/ara1557 serve   # http://127.0.0.1:15570
make check
```

## Demo determinística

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

## Exemplo de entrada

[`exemplo/compliance.json`](exemplo/compliance.json) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1557","porta":15570}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/audit` | analyze JSON like the example |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Apenas ajuda de planejamento — isto não é aconselhamento jurídico e não substitui advogado, contador ou órgão oficial qualificado. Regras, prazos e formulários variam por local e mudam com o tempo; confirme em fontes oficiais antes de agir.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
