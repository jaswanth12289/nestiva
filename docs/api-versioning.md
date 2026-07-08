# Nestiva API Versioning Policy

---

## 1. Overview
All Nestiva REST APIs are prefixed with `/api/v{version}/` (currently `/api/v1/`).

---

## 2. Rules & Guarantees

### Version 1 (`v1`) — Stable Production API
- **Backward Compatibility Guarantee**: No breaking changes will be introduced to `v1` endpoints.
- **Allowed Updates in v1**:
  - Adding optional request parameters / query parameters.
  - Adding new fields to response payloads.
  - Performance improvements & internal bug fixes.
- **Forbidden Updates in v1**:
  - Removing existing response fields.
  - Renaming fields or changing data types.
  - Making previously optional parameters mandatory.

---

## 3. Deprecation Policy
- When an API endpoint or version is marked for deprecation:
  - It will return a `Sunset` HTTP header specifying the end-of-life date.
  - Deprecated APIs are supported for **a minimum of 12 months** before removal.
  - Migration guides will be published in official documentation.

---

## 4. Breaking Changes (`v2`)
- Breaking changes require a major version bump to `/api/v2/`.
- `v1` and `v2` will run concurrently during transition periods.
