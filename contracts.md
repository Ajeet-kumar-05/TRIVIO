# API Contracts & Integration Guide

## Authentication Endpoints

### POST /api/auth/register
**Request:**
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "role": "customer" | "creator" | "admin" (optional, default: customer)
}
```
**Response:**
```json
{
  "token": "jwt_token_string",
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "role": "customer | creator | admin",
    "wallet_balance": 0.0,
    "is_verified_creator": false
  }
}
```

### POST /api/auth/login
**Request:**
```json
{
  "email": "string",
  "password": "string"
}
```
**Response:** Same as register

### GET /api/auth/me
**Headers:** `Authorization: Bearer {token}`
**Response:** User object

---

## Product Endpoints

### GET /api/products
**Query Params:** `category`, `search`, `min_price`, `max_price`
**Response:** Array of products

### GET /api/products/{id}
**Response:** Single product object

### POST /api/products (Admin only)
### PUT /api/products/{id} (Admin only)
### DELETE /api/products/{id} (Admin only)

---

## OV2RS - Review Request Endpoints

### POST /api/review-requests
**Headers:** `Authorization: Bearer {token}`
**Request:**
```json
{
  "product_id": "string"
}
```
**Response:** ReviewRequest object

### GET /api/review-requests
**Headers:** `Authorization: Bearer {token}`
- Customers: See their own requests
- Creators: See pending + their assigned requests
- Admins: See all requests

### POST /api/creator/accept-task
**Headers:** `Authorization: Bearer {token}` (Creator/Admin)
**Request:**
```json
{
  "request_id": "string"
}
```
**Response:** Updated ReviewRequest with deadline (24h from now)

### GET /api/creator/tasks
**Headers:** `Authorization: Bearer {token}` (Creator/Admin)
**Response:** Array of assigned tasks

---

## Video Review Endpoints

### POST /api/creator/upload-review
**Headers:** `Authorization: Bearer {token}` (Creator/Admin)
**Request:**
```json
{
  "review_request_id": "string",
  "video_url": "string (mock URL for now)",
  "thumbnail_url": "string (optional)",
  "duration": 60
}
```
**Response:** VideoReview object
**Side Effects:**
- Marks request as completed
- Adds wallet reward if within 24h deadline
- Reduces creator rating if late

### GET /api/products/{id}/video-reviews
**Response:** Array of video reviews for product

---

## Wallet Endpoints

### GET /api/wallet/balance
**Headers:** `Authorization: Bearer {token}`
**Response:**
```json
{
  "balance": 50.0
}
```

### GET /api/wallet/transactions
**Headers:** `Authorization: Bearer {token}`
**Response:** Array of wallet transactions

---

## Order Endpoints

### POST /api/orders
**Headers:** `Authorization: Bearer {token}`
**Request:**
```json
{
  "items": [...],
  "subtotal": 100.0,
  "shipping": 9.99,
  "tax": 10.0,
  "wallet_credits_used": 20.0,
  "total": 99.99,
  "shipping_address": {...},
  "payment_method": "string"
}
```

### GET /api/orders
**Headers:** `Authorization: Bearer {token}`
**Response:** Array of user's orders

---

## Admin Endpoints

### GET /api/admin/review-requests
**Headers:** `Authorization: Bearer {token}` (Admin)
**Response:** All review requests

### GET /api/admin/stats
**Headers:** `Authorization: Bearer {token}` (Admin)
**Response:**
```json
{
  "total_requests": 10,
  "completed_requests": 7,
  "pending_requests": 2,
  "total_video_reviews": 7,
  "completion_rate": 70.0
}
```

---

## Frontend Integration Tasks

### Replace Mock Data:
1. **AuthContext**: Replace localStorage mock with API calls
2. **Home page**: Fetch products from `/api/products`
3. **ProductDetail**: Fetch product + video reviews
4. **Cart/Checkout**: Send order to `/api/orders`
5. **Orders page**: Fetch from `/api/orders`
6. **Admin panel**: Use real API endpoints

### New Components to Create:
1. **ReviewRequestButton** - On product detail page
2. **CreatorDashboard** - New page for creators
3. **VideoReviewSection** - Display video reviews on product page
4. **VideoUploader** - Upload review form for creators
5. **WalletDisplay** - Show balance in navbar
6. **CountdownTimer** - For 24h deadline

### Authentication Flow:
1. Store JWT token in localStorage
2. Add token to all API requests via axios interceptor
3. Handle token expiration (401 responses)
4. Redirect to login when unauthenticated

---

## Mock Video Storage Strategy

For now, creators will:
1. Paste a mock video URL (any public video URL)
2. System stores the URL reference
3. Video displays via `<video>` tag

**To migrate to Cloudinary later:**
1. Install `cloudinary` package
2. Replace video URL input with file upload
3. Upload to Cloudinary, get URL
4. Store Cloudinary URL in database
5. No frontend changes needed!
