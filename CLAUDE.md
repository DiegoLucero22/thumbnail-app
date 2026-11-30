# Proyecto de práctica DevOps

Estoy aprendiendo DevOps desde cero, en bloques de 15 minutos.
Esta app es solo una excusa para practicar el pipeline.

## Cómo responder
- Respuestas cortas, en español. Sin relleno ni resúmenes largos.
- Un paso a la vez. No adelantes el siguiente hasta que yo diga que terminé.
- Al implementar un paso, dame solo:
  1. Qué hiciste (2-3 líneas).
  2. Por qué importa en DevOps (máximo 5 líneas).
  3. Un experimento para probarlo a mano (ej.: romper un test).
  4. En una línea, cuál es el próximo paso.

## Plan
0. Repo + app mínima con un test ✅
1. Tests automáticos en cada push (GitHub Actions) ✅
2. Build en la nube con artefacto descargable
3. Proteger main: exigir que el workflow pase antes de mergear
4. Release automático al crear un tag
5. Dependabot para las dependencias
6. Extra: migrar de jimp a sharp y ver si el pipeline lo aguanta

## Reglas
- Usar pnpm, nunca npm.
- Solo herramientas gratuitas.
- Marca cada paso con ✅ en este archivo cuando lo termine.
