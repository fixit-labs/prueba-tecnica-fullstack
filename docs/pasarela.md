# PagoNorte: notificaciones de eventos

Extracto de la documentación de la pasarela de pagos (ficticia) que usa Amparo. Es todo lo que la pasarela documenta sobre sus notificaciones.

## Entrega

- PagoNorte envía cada evento con un `POST` a la URL que configura el comercio. El cuerpo es JSON y trae un solo evento.
- El comercio debe responder con un código `2xx` en menos de 5 segundos. Cualquier otra respuesta, o no responder a tiempo, cuenta como entrega fallida.
- Una entrega fallida se reintenta hasta 8 veces durante 24 horas. El reintento es el mismo evento: conserva su `id`.
- El orden de entrega no está garantizado. Un evento puede llegar antes que otro que ocurrió primero.
- Después de un incidente, PagoNorte puede volver a emitir eventos que ya había enviado. Un evento reemitido tiene un `id` nuevo; los identificadores de los objetos (`payment_id`, `refund_id`) no cambian.
- PagoNorte puede agregar tipos de evento sin aviso previo.

## Estructura del evento

```json
{
  "id": "evt_3f9a1c0b7d2e44",
  "api_version": "2026-01",
  "type": "payment.succeeded",
  "created_at": "2026-08-01T13:00:03Z",
  "data": {}
}
```

| Campo | Descripción |
|---|---|
| `id` | Identificador del evento. |
| `api_version` | Versión del formato con que se generó el evento. |
| `type` | Tipo de evento. |
| `created_at` | Momento en que PagoNorte generó el evento, en UTC. |
| `data` | Contenido, según el tipo. |

Todas las fechas con hora van en UTC, en formato ISO 8601.

## Tipos de evento

### `payment.succeeded`

Un cobro fue aprobado.

| Campo | Descripción |
|---|---|
| `payment_id` | Identificador del pago. |
| `subscription_id` | Suscripción a la que pertenece. |
| `customer_document` | Documento del pagador, tal como se escribió en el formulario de pago. |
| `amount` | Valor cobrado, entero, en la unidad mínima de la moneda (centavos). |
| `currency` | Moneda. |
| `billing_period` | Periodo que cubre el pago, en formato `AAAA-MM`. |
| `paid_at` | Momento del cobro. |

### `payment.failed`

Un intento de cobro fue rechazado. Trae los mismos campos del pago, con `failed_at` en lugar de `paid_at`, y además `failure_code` (`insufficient_funds`, `card_declined`, `card_expired`).

Cada intento de cobro tiene su propio `payment_id`.

### `payment.refunded`

Se devolvió dinero de un pago.

| Campo | Descripción |
|---|---|
| `refund_id` | Identificador del reembolso. |
| `payment_id` | Pago del que se devuelve el dinero. |
| `amount` | Valor devuelto, en centavos. Puede ser menor que el valor del pago. |
| `currency` | Moneda. |
| `reason` | Motivo registrado por el comercio. |
| `refunded_at` | Momento del reembolso. |

### `subscription.cancelled`

La suscripción fue cancelada.

| Campo | Descripción |
|---|---|
| `subscription_id` | Suscripción cancelada. |
| `customer_document` | Documento del titular. |
| `reason` | Motivo. |
| `effective_at` | Momento desde el cual la suscripción deja de estar vigente. |

## Versiones

Conviven dos versiones del formato. Cada suscripción queda atada a la versión con que se creó la integración, así que un comercio puede recibir ambas.

| | `2026-01` (actual) | `2024-06` (anterior) |
|---|---|---|
| `amount` en pagos | Entero, en centavos: `4990000` | Texto, en pesos con dos decimales: `"49900.00"` |
| `billing_period` | Presente | No existe. El periodo es el mes de `paid_at` en la zona horaria del comercio. |
