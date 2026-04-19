# vulnalyzer-demo-webstore

Demo-only vulnerable npm repository for scanner demonstrations.

This project intentionally pins old versions of:

- `lodash@4.17.11`
- `axios@0.21.1`

The source also includes intentionally unsafe request and object-merge patterns so dependency and code scanners have obvious findings to report. Do not deploy this service or copy these patterns into production code.

## Run

```bash
npm install
npm start
```

Example requests:

```bash
curl "http://localhost:3000/products?tag=clearance"
curl "http://localhost:3000/deal-preview?name=Camera&discount=25"
curl "http://localhost:3000/vendor-proxy?url=https://example.com"
```
