# Parte adicional: revisión de código

Una revisión escrita de un cambio que hizo otra persona. Hace parte de la misma entrega y se conversa en la sustentación. Lee todo antes de empezar.

## Qué buscamos

En el día a día vas a leer más código del que escribes: el de tus compañeros y el que te propone una herramienta de IA. Queremos ver qué encuentras, qué tan grave te parece cada cosa y cómo se lo explicas a quien la escribió.

## Reglas

- **Tiempo.** Unos 45 minutos. Está pensada para hacerse después de la parte principal, no en lugar de ella.
- **No hay que correrlo.** No trae dependencias ni instrucciones para ponerlo a andar. Se revisa leyendo.
- **No hay que arreglarlo.** No entregues el código corregido. Si una corrección se entiende mejor con un fragmento de código, inclúyelo en el comentario.
- **IA.** Las mismas reglas de la parte principal: puedes usarla, y todo lo que escribas debes poder defenderlo.

## El caso

Amparo quiere avisarles a sus clientes en mora antes de pasarlos a cobro jurídico. Una persona del equipo abrió un cambio que envía un recordatorio diario por WhatsApp a cada cliente en mora. Te pidió que lo revises antes de unirlo.

| Archivo | Contenido |
|---|---|
| `pr-recordatorios/DESCRIPCION.md` | La descripción del cambio, como la escribió su autora. |
| `pr-recordatorios/migracion.sql` | La tabla nueva. |
| `pr-recordatorios/src/` | El código del cambio y su prueba. |

Supón que el resto del servicio existe y funciona: la tabla `clientes`, la función que calcula quién está en mora y el cliente HTTP del proveedor de mensajería. Lo que se revisa es lo que está en `pr-recordatorios/`.

## Qué entregas

Un archivo **`REVISION.md`** en la raíz de tu repositorio, junto a `DECISIONES.md`, de máximo dos páginas:

1. **Tu decisión** sobre el cambio: se puede unir, se puede unir con ajustes o no se puede unir todavía. Una o dos frases de por qué.
2. **Tus comentarios**, del más grave al menos grave. Cada uno con:
   - Dónde está: archivo y línea.
   - Qué pasa y en qué situación concreta se nota.
   - Qué tan grave es: **bloquea** (no se une sin esto), **importante** (se arregla en este cambio o en el siguiente) o **menor** (opinión o estilo).
   - Qué propones.
3. **Lo que no pudiste confirmar** leyendo el código y le preguntarías a la autora.

Preferimos pocos comentarios bien priorizados a una lista larga en la que todo pesa lo mismo.

## En la sustentación

Dentro del recorrido te vamos a pedir que nos expliques uno o dos de tus comentarios como se los explicarías a la autora, y te vamos a mostrar algo del cambio que no hayas comentado para preguntarte qué opinas.
