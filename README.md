# assas-license-api

Simple Vercel API endpoint to validate a WordPress plugin license.

## Deploy

1) Deploy this repo to Vercel.
2) Add Environment Variable: `LICENSE_MASTER`
3) Endpoint: `/api/validate` (POST JSON)

### Request body

```json
{ "licenseKey": "xxx", "domain": "example.com" }
```

### Response

```json
{ "valid": true }
```

