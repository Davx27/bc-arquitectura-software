# 📝 Práctica 02: Comparación de Metodologías

## 🎯 Objetivo

Aplicar criterios de selección de metodologías de desarrollo para diferentes contextos de proyectos reales.

## ⏱️ Duración

45 minutos

---

## 📋 Escenarios de Proyectos

### Escenario 1: Startup Fintech 🚀

**Contexto:**

- **Empresa**: Startup colombiana de pagos digitales
- **Equipo**: 8 personas (4 developers, 1 designer, 1 product owner, 1 QA, 1 CEO)
- **Financiamiento**: Ronda semilla de $500K USD
- **Timeline**: 6 meses para MVP, buscar product-market fit
- **Mercado**: Altamente competitivo, necesitan iterar rápido
- **Regulación**: Superintendencia Financiera (requisitos de seguridad)

**Requisitos técnicos**:

- Aplicación móvil (iOS + Android)
- Backend de procesamiento de pagos
- Integración con bancos colombianos (PSE, ACH)
- Dashboard administrativo

**Restricciones**:

- Presupuesto limitado
- Necesitan lanzar antes que competencia
- Requisitos cambiarán según feedback de usuarios
- Deben cumplir normas PCI-DSS

---

### Escenario 2: Sistema Gubernamental 🏛️

**Contexto:**

- **Entidad**: Ministerio de Salud - Colombia
- **Proyecto**: Sistema de historia clínica electrónica nacional
- **Equipo**: 50+ personas distribuidas (contractors + equipo interno)
- **Presupuesto**: $5 millones USD (licitación pública)
- **Timeline**: 24 meses de desarrollo + 6 meses de despliegue
- **Alcance**: 1,200 hospitales públicos en todo el país
- **Regulación**: Ley 1581 (protección de datos), Resolución 839 de 2017

**Requisitos técnicos**:

- Sistema web centralizado
- Almacenamiento de 50 millones de historias clínicas
- Disponibilidad 99.9%
- Respaldo y recuperación ante desastres
- Interoperabilidad con sistemas existentes

**Restricciones**:

- Contrato de precio fijo
- Requisitos completamente definidos desde el inicio
- Auditorías de seguridad obligatorias
- Documentación exhaustiva requerida
- Cambios requieren aprobación de comité técnico

---

### Escenario 3: Aplicación Móvil de Delivery 📱

**Contexto:**

- **Empresa**: Rappi, Uber Eats, o similar
- **Proyecto**: Nueva funcionalidad de "pedidos grupales"
- **Equipo**: Squad de 6 personas (3 mobile devs, 2 backend, 1 designer)
- **Timeline**: 4 sprints de 2 semanas (8 semanas total)
- **Usuarios**: 5 millones activos mensuales
- **Objetivo**: Aumentar ticket promedio en 30%

**Requisitos técnicos**:

- Feature en app existente (iOS + Android)
- Integración con sistema de pagos actual
- Notificaciones push en tiempo real
- Sincronización multi-usuario
- A/B testing para validar impacto

**Restricciones**:

- No puede afectar funcionalidades existentes
- Deploy gradual (feature flags)
- Métricas de éxito definidas desde inicio
- Necesitan validar hipótesis rápido

---

## 📝 Actividades

### Actividad 1: Análisis Individual 

Para **cada escenario**, completa la siguiente tabla:

| Aspecto | Escenario 1 – Fintech Startup | Escenario 2 – Sistema Gubernamental | Escenario 3 – App Delivery |
|----------|--------------------------------|--------------------------------------|----------------------------|
| **Metodología recomendada** | Scrum + XP + DevOps | Híbrido (Water-Scrum-Fall) | Kanban + Continuous Delivery |
| **Justificación** | Iteración rápida para MVP, adaptación al feedback del mercado y alta calidad técnica en pagos críticos. DevOps permite CI/CD continuo. | Proyecto de gran escala con contrato fijo y requisitos definidos. Se requiere fase predictiva inicial + desarrollo iterativo controlado. | Funcionalidad incremental en producto existente. Flujo continuo y validación rápida mediante métricas y feature flags. |
| **Riesgos principales** | Incumplimiento PCI-DSS, vulnerabilidades de seguridad, deuda técnica por presión de tiempo, agotamiento del equipo. | Sobrecostos por mala estimación, incumplimiento normativo (Ley 1581), fallas de disponibilidad nacional, problemas de escalabilidad. | Impactar funcionalidades actuales, degradar performance, hipótesis de negocio no validada, errores de sincronización multiusuario. |
| **Estrategia de testing** | TDD para pagos, pruebas de integración bancaria, E2E automatizadas, pruebas de seguridad periódicas. | Pruebas de carga masiva, auditorías externas de seguridad, pruebas documentadas formales, pruebas de recuperación ante desastres. | Canary releases, A/B testing, monitoreo en tiempo real, pruebas automatizadas de regresión y rollback automático. |
| **Frecuencia de deploy** | Backend diario (CI/CD), mobile semanal según revisión de stores. | Producción mensual con ventanas de mantenimiento; staging semanal. | Backend varias veces al día; mobile continuo con feature flags. |
| **Tipo de arquitectura** | Monolito modular evolutivo con posible transición a microservicios. | Arquitectura en capas (3-tier) con alta disponibilidad y replicación. | Microservicio independiente + arquitectura orientada a eventos + API Gateway. |