# AI intake notes

## Prompt

The assistant sends a structured prompt that instructs the model to extract exactly:

- `service_type`
- `crop`
- `area_acres`
- `village`
- `preferred_dates` (`startDate`, `endDate`)

The prompt uses a fixed current date, lists supported villages and services, and instructs the model not to invent missing values. JSON object response mode is requested from `gpt-4o-mini`.

## Validation

The API validates that:

- the response is valid JSON;
- `area_acres` is a positive number or becomes `null`;
- string fields are strings or become `null`;
- date fields exist inside a date object or become `null`.

The UI then lets the farmer review and edit all values before submission.

## Failure behavior

If the API key is absent, the request fails with HTTP 503 and a visible setup error. Transport/API failures return HTTP 502 and instruct the farmer to enter details manually. In all failures, no draft values are generated or submitted.
