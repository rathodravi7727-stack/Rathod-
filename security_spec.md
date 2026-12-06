# Security Specification — BRAVO FORGE Firestore Rules

## 1. Data Invariants

1. **Identity & Email Verification**: Every read and write requires an authenticated user with `request.auth.token.email_verified == true` and `request.auth.uid == userId`.
2. **PII Isolation**: Email, full name, date of birth, and personal background (`AspirantDossier`) live strictly in `/users/{userId}/dossier/profile`, never in `/users/{userId}`.
3. **Master Gate Relational Sync**: Neither `/users/{userId}/dossier/{docId}` nor `/users/{userId}/progress/{docId}` can be created unless the parent `/users/{userId}` account exists (`exists(...) || existsAfter(...)`).
4. **Immutable Ownership & Temporal Integrity**: `uid` and `createdAt` cannot be modified after creation; `createdAt` and `updatedAt` must equal `request.time`.
5. **Bounded Payloads**: All strings enforce `.size()` upper bounds, all arrays enforce `.size() <= MAX` limits, and document IDs match `^[a-zA-Z0-9_\-]+$` (`<= 128` chars).
6. **Zero Cross-User Listing**: Collection-wide `list` operations are disabled (`allow list: if false;`) across all collections because every client access targets deterministic owner document paths.

## 2. The "Dirty Dozen" Adversarial Payloads

| # | Target Path | Attack Vector | Malicious Payload | Expected Result |
|---|-------------|---------------|-------------------|-----------------|
| 1 | `/users/victimUid` | Identity Spoofing | `{ uid: "victimUid", displayName: "Attacker", onboardingComplete: false, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }` signed in as `attackerUid` | `PERMISSION_DENIED` |
| 2 | `/users/attackerUid` | Shadow Field Injection | `{ uid: "attackerUid", displayName: "A", onboardingComplete: true, isAdmin: true, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }` | `PERMISSION_DENIED` |
| 3 | `/users/attackerUid` | Unverified Email Bypass | Valid payload with `request.auth.token.email_verified == false` | `PERMISSION_DENIED` |
| 4 | `/users/attackerUid` | Client Timestamp Forgery | Valid payload with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time` | `PERMISSION_DENIED` |
| 5 | `/users/attackerUid` | Immutable `createdAt` Tampering | Update modifying `createdAt` or `uid` | `PERMISSION_DENIED` |
| 6 | `/users/attackerUid` | Oversized String DoS | `displayName` of 5,000 characters (`> 120`) | `PERMISSION_DENIED` |
| 7 | `/users/attackerUid/dossier/profile` | Orphaned Subcollection Write | Create dossier when `/users/attackerUid` does not exist | `PERMISSION_DENIED` |
| 8 | `/users/victimUid/dossier/profile` | Cross-User PII Read | `get` request on victim dossier as `attackerUid` | `PERMISSION_DENIED` |
| 9 | `/users/attackerUid/dossier/profile` | Invalid Doc ID / Path Poisoning | Write to `/users/attackerUid/dossier/bad$id` or docId other than `profile` | `PERMISSION_DENIED` |
| 10 | `/users/attackerUid/dossier/profile` | Enum Constraint Bypass | `gender: "invalid"` or `maritalStatus: "other"` | `PERMISSION_DENIED` |
| 11 | `/users/attackerUid/progress/state` | Unbounded Array Resource Exhaustion | `completedTopics` array with 500 items (`> 150`) | `PERMISSION_DENIED` |
| 12 | `/users` | Bulk User Scraping (`list`) | `getDocs(collection(db, "users"))` as authenticated user | `PERMISSION_DENIED` |
