# Recordatorios de pago por WhatsApp

## Qué hace

Todos los días a las 8:00 a. m. (hora de Bogotá) un cron llama a `POST /recordatorios/enviar`. El endpoint busca los clientes en mora y le manda a cada uno un WhatsApp con lo que debe. Cada envío queda guardado en `recordatorios` para no escribirle dos veces el mismo día.

También se puede llamar a mano, por ejemplo para enviar solo a un plan: `POST /recordatorios/enviar?plan=Premium`.

## Cómo lo probé

- Agregué una prueba para `enviarRecordatorios`. Pasa.
- Lo corrí en local con la base de pruebas y me llegaron los mensajes a mi número.

## Pendiente

- Nada. Está listo para unir.
