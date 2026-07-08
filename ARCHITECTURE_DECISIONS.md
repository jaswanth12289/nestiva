# Architecture Decision Records (ADRs) — Nestiva

---

## ADR-001: Use Turborepo for Monorepo Management
- **Status**: Accepted
- **Context**: Nestiva consists of Next.js 15 (`apps/web`), NestJS (`apps/api`), and shared packages (`packages/shared`).

---

## ADR-002: Use Clerk for Authentication & User Identity
- **Status**: Accepted
- **Context**: OAuth (Google, GitHub), OTP verification, session management, and NestJS JWT guard.

---

## ADR-003: Use Prisma ORM with Repository Pattern in NestJS
- **Status**: Accepted
- **Context**: Decouples database access logic (`Controller -> Service -> Repository -> Prisma`).

---

## ADR-004: Use Zustand for Client State & TanStack Query for Server State
- **Status**: Accepted
- **Context**: Client-only UI state vs server-fetched data with 5-minute `staleTime` caching rules.

---

## ADR-005: Use Tailwind CSS v4 for Neo-Minimal Design System
- **Status**: Accepted
- **Context**: Monochrome luxury palette, 28px card radius, glassmorphism, shimmer loading animation.

---

## ADR-006: AsyncLocalStorage for Request Context
- **Status**: Accepted
- **Context**: Thread-safe access to request metadata (`RequestContext.currentUserId()`) without parameter passing.

---

## ADR-007: Functional Result Pattern (`Result<T, E>`)
- **Status**: Accepted
- **Context**: Predictable domain response wrappers (`Result.ok`, `Result.fail`).

---

## ADR-008: Event-Driven Architecture with NestJS EventEmitter
- **Status**: Accepted
- **Context**: Typed domain events (`BookingCompletedEvent`, `JourneyStepUpdatedEvent`).

---

## ADR-009: Runtime Feature Flag Engine
- **Status**: Accepted
- **Context**: Dynamic feature toggles (`AI_ASSISTANT`, `ROOMMATE_MATCHING`) with env override support.

---

## ADR-010: Health Probes & Readiness Diagnostics (`/health`, `/ready`, `/live`)
- **Status**: Accepted
- **Context**: Zero-downtime deployment readiness probes with DB pings (`SELECT 1`).

---

## ADR-011: API Versioning & Deprecation Policy
- **Status**: Accepted
- **Context**: `/api/v1/` backward compatibility guarantee, 12-month deprecation lifecycle.

---

## ADR-012: Domain Error Hierarchy & Exception Filter
- **Status**: Accepted
- **Context**: `DomainError` base class (`ValidationError`, `PropertyUnavailableError`, `PermissionDeniedError`) mapped to HTTP exceptions via a global ExceptionFilter.

---

## ADR-013: Strategy-Based Weighted Recommendation Pipeline
- **Status**: Accepted
- **Context**: Calculating composite match scores (0.0 → 1.0) for stays and jobs.
- **Decision**: Use Strategy Pattern (`RecommendationPipeline` combining `BudgetScorer`, `DistanceScorer`, `CommuteScorer`, `FoodScorer`, `LifestyleScorer`, `PopularityScorer`).

---

## ADR-014: Map Service Adapter Abstraction
- **Status**: Accepted
- **Context**: Maps and geocoding vendor independence.
- **Decision**: `MapService` interface with `GoogleMapsAdapter` implementation, allowing pluggable Mapbox/OSM fallback.
