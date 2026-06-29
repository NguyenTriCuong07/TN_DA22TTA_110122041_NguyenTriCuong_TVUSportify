# Render environment checklist

File `.env` is ignored by Git, so Render will not receive local SePay and bank
settings automatically. Add these variables in the Render dashboard for the
backend service:

```env
MONGO_URI=<MongoDB Atlas connection string>
JWT_SECRET=<strong random secret>
SEED_DEMO=false

PAYMENT_BANK_NAME=<bank display name>
PAYMENT_BANK_CODE=<VietQR bank code, for example VCB, BIDV, MB, ACB>
PAYMENT_BANK_ACCOUNT=<bank account number>
PAYMENT_BANK_ACCOUNT_NAME=TVU Sportify

SEPAY_WEBHOOK_API_KEY=<SePay webhook API key>
SEPAY_API_BASE_URL=https://userapi.sepay.vn/v2
SEPAY_API_BEARER_TOKEN=<SePay API bearer token>
SEPAY_AMOUNT_FALLBACK_TOLERANCE=10000
```

## Where to set them on Render

1. Open Render dashboard.
2. Open the backend Web Service, not the frontend static site.
3. Go to **Environment**.
4. Add every variable above.
5. Click **Save Changes**.
6. Redeploy or restart the backend service.

## Frontend variable

The frontend service only needs the backend API URL:

```env
VITE_API_BASE=https://<backend-service-name>.onrender.com/api
```

After changing this value, redeploy the frontend service.

## How to recognize missing variables

- `Chua cau hinh SEPAY_API_BEARER_TOKEN`: the backend service is missing
  `SEPAY_API_BEARER_TOKEN`.
- `Ngan hang dang cap nhat` or `Dang cap nhat`: the backend service is missing
  one or more `PAYMENT_BANK_*` variables.

Do not commit real `.env` files or real tokens to GitHub.
