## Package Purchase Business Logic (`/buy-packages`)

### Core Business Logic

1. **Active Package Value Calculation:**
   - The system checks the **total value of all active packages** the user owns, plus the value of the new package they want to buy.

2. **Payment Method Rules:**
   - If the **total value is $10,000 or less**:
     - The user can pay with **any method**: USDC, COMMISSION, or performance bonus.
   - If the **total value after the new purchase exceeds $10,000**:
     - The user can **only use their performance bonus** to buy more packages.
     - Payments with USDC or COMMISSION are **not allowed** above this limit.

3. **User Type:**
   - This rule applies equally to both **Participants and Builders**.
   - (Previously, Participants had a $2,500 limit, but now both have a $10,000 limit.)

---

**Summary:**
- **≤ $10,000 active package value:** Any payment method is allowed.
- **> $10,000 active package value:** Only performance bonus is allowed.

This ensures all users are treated the same and enforces a clear cap on regular payments (USDC or COMMISSION) for package purchases.
