## 1. Schema

The `activity` table is separated from students and study group because activities are high-volume records and belong to a single student through a foreign key. The table stores only activity specific data such as type, and score, while student and group information remain in thier own tables. If this table had 10 million rows, I would add an index on `(student_id, created_at DESC)` because student activity queries are filtered by student and sorted by newest activity. I would also consider an index on `(student_id, type)` if filtering activities by type becomes frequent.

## 2. API

If a group had 100k activities and this endpoint was requested frequently, I would avoid calculating all the statistics from scratch every time. I would look at ways to reuse previous results, such as caching the response or storing commonly used summary data. The best approach would depend on how often the activity data changes and how quickly the statistics need to update.


## 3. Frontend

When the "Add activity" request fails, the user is shown a toast notification informing them that the activity could not be saved. The submit button becomes enabled again, allowing the user to retry the request. The entered data is preserved instead of being cleared, so the user can resubmit without having to enter the information again.


## 4. Bug hunt

The `useEffect` has no dependency array, causing the API request to run after every render and potentially creating unnecessary requests. It should include `[studentId]` as a dependency so it only runs when the student ID changes. Another issue is that there is no error handling for failed requests, so API failures are silently ignored; the component should handle loading, error, and success states separately.

## 5. Tradeoff & AI

To fit the time budget, I focused on implementing the core full-stack functionality and did not spend time on some Tier 3 improvements. With another day, I would add real-time updates and improve endpoint performance monitoring and optimization. I used AI assistance when working on the activity chart RPC; it suggested using nested subqueries within a single query, but I rejected that approach because I preferred a clearer and more maintainable SQL function using explicit joins and aggregation.
