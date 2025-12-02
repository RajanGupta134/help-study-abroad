# HELP STUDY ABROAD - Frontend Assessment

This is a Next.js frontend application for the HELP STUDY ABROAD technical assessment. It features authentication, users listing, product catalog, and detailed views using the DummyJSON public API. State management is handled with Zustand, UI components with Material UI, and authentication by NextAuth.

---

## Setup Instructions

1. **Clone the repository**
git clone https://github.com/RajanGupta134/help-study-abroad.git
cd help-study-abroad
2. **Install dependencies**

Using npm:
3. **Set up environment variables**

Create a `.env.local` file in the project root and add the following:
NEXT_PUBLIC_DUMMYJSON_API_BASE=https://dummyjson.com
NEXTAUTH_SECRET=your_nextauth_secret_key
NEXTAUTH_URL=http://localhost:3000

Replace `your_nextauth_secret_key` with a strong secret string. You can generate one with Node.js:
4. **Run the development server**

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Features

- Admin login via DummyJSON API (default credentials: `emilys / emilyspass`)
- Protected dashboard and routes using NextAuth and Zustand
- List and search users with pagination
- List and filter products by category with pagination
- Detailed user and product views with responsive UI built with Material UI
- Client-side caching using Zustand to reduce API calls
- Responsive, mobile-first design and performance optimizations

---

## Token Storage

- User authentication token is managed using NextAuth session and synced with Zustand store.
- Zustand store persists token and user session to `localStorage` for session persistence across page reloads.

---

## Repository Link

[https://github.com/RajanGupta134/help-study-abroad](https://github.com/RajanGupta134/help-study-abroad)

---

## Contact

Share this GitHub repository link via email or message as required for your assessment submission.
