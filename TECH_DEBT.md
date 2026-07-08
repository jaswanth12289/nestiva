# Nestiva Technical Debt Register (TECH_DEBT.md)

This log tracks non-blocking improvements and future optimizations. Development continues without pausing for these items.

---

## Technical Debt Items

### TD-001: Machine-Learned Dynamic Recommendation Weights
- **Description**: RecommendationPipeline uses configurable weights per persona. Future ML models can dynamically compute personalized weight vectors per user based on clickstream history.
- **Category**: AI / Data Engine
- **Priority**: Low

---

### TD-002: Map Marker Clustering & Canvas Rendering
- **Description**: For 500+ properties in a single view, add marker clustering (Supercluster) to Google Maps adapter.
- **Category**: Frontend / Maps
- **Priority**: Medium

---

### TD-003: Redis Caching for Recommendation Calculations
- **Description**: Cache heavy recommendation score calculations in Redis for popular cities & personas (1-hour TTL).
- **Category**: Performance / Backend
- **Priority**: Medium

---

### TD-004: Push Notification Queue (BullMQ)
- **Description**: Move push notification dispatch from synchronous execution to background Redis job queues (BullMQ).
- **Category**: Infra / Asynchronous
- **Priority**: Low

---

### TD-005: Recently Viewed Properties & Searches Widget
- **Description**: Implement a local/cached "Recently Viewed" properties strip on homepage and explore page.
- **Category**: Marketplace UX
- **Priority**: Low

---

### TD-006: PostgreSQL Synchronization for Favorites
- **Description**: Move bookmark state from client-only Zustand storage to PostgreSQL `Favorite` table via API endpoint.
- **Category**: Backend / Data Sync
- **Priority**: Medium
