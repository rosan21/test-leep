# Token generation helper

This folder contains a small token generator used during local development.

- Do NOT commit `utils.js` to version control. Instead copy the sample and keep your local private key secure.

Quick steps:

1. Copy the sample into a local file:

```
cp src/extras/tokenGeneration/utils.sample.js src/extras/tokenGeneration/utils.js
```

1. Edit `src/extras/tokenGeneration/utils.js` to set `SAMPLE_USERS` (or set `SAMPLE_USER_ID` / `SAMPLE_USER_EMAIL` env vars).

2. Ensure your `.env` (or `.env.dev`) contains `JWT_PRIVATE_KEY` (base64 PEM) and `JWT_KEYS_BASE64=true` if keys are base64-encoded.

3. Generate tokens:

```
node src/extras/tokenGeneration/generateToken.js
```

Why this approach:

- Keeps private keys and local test tokens out of source control.
- Encourages developers to use their own local credentials when testing.
