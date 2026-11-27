# Security Specification: Whiteout Survival OST

## 1. Data Invariants
- Every document under `/players/{userId}` belongs strictly to the authenticated, email-verified user with `uid == userId`.
- `/players/{userId}` is private to the owner (`get` only, no `list`, no cross-user reads).
- `/leaderboard/{userId}` contains zero PII (no email, phone, address) and requires `isPublic == true`.
- `createdAt` and `uid` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
- `masteredIds` is strictly bounded (`<= 120` items) and string-validated.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Return PERMISSION_DENIED)
1. Unauthenticated read/write to `/players/user1`
2. Authenticated user `user2` reading `/players/user1`
3. Authenticated user `user1` creating `/players/user1` with `uid: "user2"` (Identity Spoofing)
4. Creating `/players/user1` with unverified email (`email_verified: false`)
5. Creating `/players/user1` with a ghost field `{ "isAdmin": true }` (Shadow Update)
6. Creating `/players/user1` with `displayName` > 80 characters (Resource Poisoning)
7. Creating `/players/user1` with `masteredIds` > 120 items (Array Overflow)
8. Creating `/players/user1` with client-forged timestamp `createdAt != request.time`
9. Updating `/players/user1` attempting to mutate `uid` or `createdAt`
10. Updating `/leaderboard/user1` with `highScore: -500` or string type `"highScore": "999"`
11. Listing `/players` collection across all users
12. Listing `/leaderboard` without `isPublic == true` constraint
