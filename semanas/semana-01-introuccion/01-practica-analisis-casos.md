# 📅 Semana 01: Fundamentos y Contexto de la Arquitectura de Software

> **Tema Central**: De las metodologías a la arquitectura - El panorama completo

## 🎯 Objetivos de Aprendizaje

- ✅ Comprender qué es la arquitectura de software y por qué es fundamental
- ✅ Diferenciar entre arquitectura y diseño de software
- ✅ Identificar consecuencias de decisiones arquitectónicas
- ✅ Reconocer diferencias entre metodologías tradicionales y ágiles
- ✅ Relacionar metodologías con decisiones arquitectónicas
- ✅ Aplicar criterios para seleccionar metodología y arquitectura


# Actividades

## Practica análisis de casos

#### Análisis individual

1. **¿Cuáles fueron las decisiones arquitectónicas clave?**

2. **¿Qué consecuencias tuvieron esas decisiones?**

3. **¿Qué habrías hecho diferente?**

4. **¿Qué lecciones extraes para tu proyecto?**



##### Caso 1: Healthcare.gov (2013)

1. Decisiones Arquitectónicas clave
- Crearon un sistema diseñado para 50.000 usuarios los cuales eran insuficientes para los 250.000 que entraron
- Mucho perosnal trabajando sin coordinacion
- No aprobaron el sistema completo antes de lanzarlo
- El Oracle RAC no configurado para alta disponibilidad

2. Consecuencias

- Colapso inmediato ante picos de trafico.
- Falla masivas en registro de usuarios.
- Costo adicionales de $1.7 mil millones.
- Daño reputacional al gobierno de United States Government.
- Proyecto convertido en ejemplo clásico de fracaso arquitectónico.

3. ¿Qué habría hecho diferente?

- Definir uprimero una arquitectura basada en servicios.
- Diseñar para escalamiento horizontal desde el inicio.
- Base de datos con alta disponibilidad real (replicación + failover aprobado) aun más sabiendo que seria una pagina gubernamental.

4. Lecciones aprendidas para mi proyecto

- Siempre probar sistema completo.
- Diseñar los módulos desacoplados.
- Siempre pensar en estabilidad asi tenga 10 usuarios


##### Caso 2: Knight Capital Group (2012)

1. Decisiones arquitectónicas clave


- Sin circuit breakers.
- Sin feature flags.
- Código legacy interactuando con código nuevo sin control.
- Sin canary deployments.
- Sin monitoreo efectivo en tiempo real.

2. Consecuencias

- $440 millones perdidos en 45 minutos.
- Casi quiebra inmediata.
- Pérdida de confianza en el mercado.
- Eventual adquisición tras crisis financiera.

La empresa era una de las más grandes en trading algorítmico en Wall Street: Knight Capital Group.

3. ¿Qué habría hecho diferente?

- Deploy automatizado con rollback inmediato.
- Feature flags para activar código progresivamente.
- Mejorar el testting en producción
- Observabilidad: logs estructurados + métricas en tiempo real.

4. Lecciones para tu proyecto

- Aunque mi API no mueva millones:
- No haria cambios directos en producción.
- Automatiza pruebas.
- Separa claramente lógica vieja de nueva.
- Implementa validaciones defensivas.
- Pensar en el camino malo

Muchas veces en sistemas de complejidad la falla no es el bug sino detenerlo

##### Caso 3: Netflix (2008-2016)

1. Decisiones arquitectónicas clave

- Migración gradual usando Strangler Fig Pattern.
- Arquitectura de microservicios.
- Chaos Engineering (Chaos Monkey).
- Event-Driven Architecture.

2. Consecuencias

- Escalabilidad global.
- 99.99% uptime.
- 200M+ usuarios.
- Capacidad de desplegar cientos de cambios diarios.

3. ¿Qué hicieron bien?

- No reescribieron todo de golpe.
- Diseñaron asumiendo fallos.
- Automatizaron despliegue y pruebas.
- Desacoplaron servicios.

4. Lecciones para tu proyecto

- Dividir responsabilidades (controladores, servicios, repositorios).
- Diseñar endpoints bien versionados (/api/v1/…).
- Piensar en desacoplamiento aunque sea en pequeño.

