# App API integration rules

- API-facing backend use cases return the standard `{ success, data?, message?, meta?, errors? }` envelope. Hooks must type Axios calls with `ApiResponseType<T>` and use `unwrapApiResponse` when returning the payload to the screen.
- Preserve compatibility with existing app versions. Do not change the response shape expected by legacy endpoints: `/reference` returns its raw object, `/unit` returns a raw array, `/ping` returns `{ success }`, `/store/set-theme` returns `{ success, theme }`, `/user/deduct-heart` returns `{ success, hearts }`, and `/user/history` returns `{ success, data, meta }`.
- When a backend controller adapts a use case to keep a legacy response, model that endpoint explicitly in its hook instead of assuming every endpoint has the new envelope.
- Keep API contract changes covered by backend tests and avoid running typecheck/lint/checks unless the user requests validation.
