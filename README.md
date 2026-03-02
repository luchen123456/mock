# Mock TikTok Shop Seller Center

A React-based mock application designed for testing RPA (Robotic Process Automation) scripts, specifically for "Create Listing" workflows. This project mimics the TikTok Shop Seller Center interface with stable selectors and simulated behaviors.

## Features

- **Stable Selectors**: All interactive elements have fixed `id` and `data-testid` attributes.
- **Validation Simulation**: Enforces rules like character limits and required fields.
- **Network Simulation**: Simulates API latency (800ms) and loading states.
- **Error Injection**: "RPA Test Panel" allows forcing failures to test bot error handling.
- **Logging**: Tracks submissions and allows JSON export for verification.
- **No Backend**: Fully client-side logic, deployable to Vercel/Netlify.

## Quick Start

### Local Development

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Start the development server:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) (or the port shown in terminal).

### Vercel Deployment

1.  Push this repository to GitHub/GitLab/Bitbucket.
2.  Import the project into Vercel.
3.  Framework Preset: **Vite**.
4.  Build Command: `npm run build`.
5.  Output Directory: `dist`.
6.  Deploy!

## RPA Selector Guide

Use these selectors in your RPA tool (e.g., YingDao/ShadowBot, UiPath, Selenium).

### Inputs

| Field | Selector Type | Value | Notes |
| :--- | :--- | :--- | :--- |
| **Title** | `id` | `title` | Max 80 chars |
| **Category** | `id` | `category` | Searchable input |
| **Price** | `id` | `price` | Number > 0 |
| **Stock** | `id` | `stock` | Integer >= 0 |
| **Bullet 1** | `id` | `bullet1` | Max 60 chars |
| **Bullet 2** | `id` | `bullet2` | Max 60 chars |
| **Bullet 3** | `id` | `bullet3` | Max 60 chars |
| **Bullet 4** | `id` | `bullet4` | Max 60 chars |
| **Bullet 5** | `id` | `bullet5` | Max 60 chars |
| **Image** | `id` | `image1` | File input (hidden), use `data-testid="image1-input"` if needed |

### Buttons

| Action | Selector Type | Value | Notes |
| :--- | :--- | :--- | :--- |
| **Submit** | `id` | `submit` | Disabled during loading |
| **Reset** | `id` | `reset` | Clears form |
| **Fill Sample** | `id` | `fillSample` | Populates valid data |
| **Export Log** | `id` | `exportLog` | Downloads JSON |

### Feedback / Validation

| State | Element | ID | Data Test ID | Content |
| :--- | :--- | :--- | :--- | :--- |
| **Success** | Toast Container | `successToast` | `success-toast` | "Product Published Successfully" |
| **Success** | Product ID | `productId` | `product-id` | e.g. "TTS-2026..." |
| **Failure** | Toast Container | `errorToast` | `error-toast` | "Validation Error" or "Submission Failed" |
| **Failure** | Error Message | `errorMessage` | `error-message` | Specific error details |

### Testing Scenarios

1.  **Happy Path**:
    *   Click `fillSample`.
    *   Upload an image to `#image1`.
    *   Click `#submit`.
    *   Wait for `#successToast`.
    *   Extract text from `#productId`.

2.  **Validation Error**:
    *   Leave Title empty.
    *   Click `#submit`.
    *   Wait for `#errorToast`.
    *   Verify `#errorMessage` contains "Title is required".

3.  **Forced Failure (Server Error)**:
    *   Check `#forceFail` checkbox.
    *   Click `#submit`.
    *   Wait for `#errorToast`.
    *   Verify `#errorMessage` contains "Simulated Server Error".
