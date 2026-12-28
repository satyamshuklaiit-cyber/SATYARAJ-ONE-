# SatyaRaj ONE Security Specification

## Data Invariants
1. A student profile at `/users/{uid}` is strictly private to `uid` or an authenticated verified admin.
2. Self-registration cannot assign `role: "admin"`. Every newly created user profile must have `role == "student"`.
3. Every subcollection document under `/users/{uid}/*` requires `ownerId == uid` and `ownerId == request.auth.uid` (unless admin).
4. Shared educational content (`/topicContents`, `/questionBank`, `/academicConfig`) is publicly readable for verified/approved guest browsing, while all writes require `isAdmin()`.
5. Unverified admin email claims (`email_verified == false`) are strictly rejected.
6. Completed test attempts (`status in ['submitted', 'auto_submitted']`) are terminal and locked from student modification to protect report card integrity.
7. All document IDs are validated against `^[a-zA-Z0-9_\-]+$` with maximum length `<= 128`.
8. All timestamps (`createdAt`, `updatedAt`) are verified against `request.time`.

## The Dirty Dozen Payloads (Must Return PERMISSION_DENIED)
1. Self-assigned admin role on `/users/{uid}` create (`role: "admin"`).
2. Ghost shadow field on `/users/{uid}` update (`isVerified: true`).
3. Cross-user profile read (`GET /users/victimUid` as attacker).
4. Unauthenticated student directory list (`LIST /users` as student).
5. Modifying an immutable `ownerId` on `/users/{uid}/bookmarks/{id}`.
6. Editing a submitted test attempt (`status: "submitted"` -> score tampering).
7. Non-admin write to `/topicContents/{contentId}`.
8. Non-admin write to `/questionBank/{questionId}`.
9. Spoofed admin email with `email_verified: false`.
10. Over-sized string injection (`displayName` > 100 chars or `personalNote` > 1200 chars).
11. Invalid ID poisoning (`docId` containing spaces or > 128 chars).
12. Fake client timestamp on `/supportTickets/{ticketId}` (`createdAt != request.time`).
