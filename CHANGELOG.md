# Changelog

## 1.13.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.13.0 — work-in-progress checkpoint

### Fixed
- LLMExplanationLog now logs the `context` field from explanation requests, completing the audit trail for skill explanation requests.

### Verified
- All 60 existing backend tests pass.
- LLM service explanation logging includes context field.
- No breaking changes to existing APIs or behavior.## 1.12.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.11.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.10.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.9.0 — work-in-progress checkpoint
## 1.9.1 — work-in-progress checkpoint
### Fixed
- Fixed `_parse_markdown_frontmatter` robustness: explicitly validate that YAML frontmatter parses to a dict, preventing type errors when frontmatter YAML evaluates to a string or list (valid YAML types not handled by the previous `or {}` idiom).

### Verified
- All 58 backend tests pass
- All 41 frontend tests pass

Partial code published for continued development. Known issues: STATUS.md.

## 1.8.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.
### Fixed
- LLM adapter framework: disclaimer field now explicitly set in _build_advisory_response method (backend/app/models/llm.py).

## 1.7.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.6.1 — work-in-progress checkpoint

### Fixed
- Improved _parse_markdown_frontmatter robustness for invalid YAML edge cases

### Verified
- All 57 backend tests pass (including new invalid YAML edge case test)
- All 40 frontend tests pass

Partial code published for continued development. Known issues: STATUS.md.

## 1.5.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.5.0 — work-in-progress checkpoint

### Fixed
- Frontend Docker healthcheck: added `/health` endpoint to satisfy Docker healthcheck
- Excluded `.vite/` directory from git to prevent test artifacts being published

### Verified
- All 57 backend tests pass
- All 40 frontend tests pass
## 1.4.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.3.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.3.0 — 2026-11-02

### Added
- OIDC authentication with Keycloak (PKCE flow)
- Backend JWT token validation and user management
- Frontend login/logout flow with AuthContext
- Protected API endpoints with role-based access control (viewer/operator/admin)
- Role-based access tests for plugins API
- Test fixtures for authenticated users

### Changed
- Plugins API endpoints now require authentication
- Sync endpoint requires operator role
- Read endpoints require viewer role

### Fixed
- Auth dependency now fetches user from database
- Test fixtures create test users in database

## 1.2.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## 1.0.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-10-21

### Added
- Initial release of Cobalt Pilot
- FastAPI backend with plugin discovery API
- React + TypeScript + Vite frontend
- Plugin listing with search, filter, and pagination
- Plugin detail view with skills, commands, connectors, and README tabs
- Skill stability filtering (experimental/stable/deprecated)
- Sync from reference repository (anthropics/knowledge-work-plugins)
- SQLite persistent storage with SQLAlchemy
- Docker Compose with backend, frontend, and Keycloak
- Keycloak realm configuration with viewer/operator/admin roles
- Backend tests (12+ meaningful tests)
- Frontend tests (3+ meaningful tests)
- CI/CD workflow with GitHub Actions

### AI/ML Features
- Plugin discovery for AI/ML developer tools (bio-research, data, etc.)
- Structured access to skills with stability lifecycle
- Foundation for LLM adapter framework (planned)
