# Inventario de equipos náuticos

Controla chalecos, bengalas, radios y revisiones de seguridad de una embarcación pequeña.

## Problema que resuelve
Tener el equipo a bordo no basta: puede faltar cantidad mínima o la revisión puede estar vencida. Este programa cruza ambas cosas y marca cada equipo como `ok`, `faltante`, `revision_proxima` (30 días o menos) o `revision_vencida`, además de calcular la cobertura de chalecos por tripulante.

## Cómo ejecutar
```bash
node app.js
node test.js
```

## Ejemplo
Con 12 chalecos para 10 tripulantes la cobertura es 100 %; 4 bengalas con mínimo 6 salen como faltante (faltan 2), y una radio con revisión del 2026-12-15 sale vencida al 2027-01-01.

Proyecto educativo de Carlos Destrades (nonenine6534), serie de práctica de barcos y radares. Sin datos reales sensibles.
