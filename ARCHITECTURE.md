# PixelPDF — Architecture & Data Flow (Phase 1)

## 1. Tech Stack
- React 19 + Vite 8 (build/dev server)
- Tailwind CSS v4 + DaisyUI 5 (styling)
- react-router-dom v7 (client-side routing)
- pdf-lib, jsPDF (PDF manipulation — wired in Phase 2)

## 2. Folder Structure
```
src/
  main.jsx          -> entry point, wraps App in BrowserRouter
  App.jsx           -> route table (URL -> component)
  index.css         -> global styles (Tailwind import)
  App.css           -> leftover template styles (mostly unused)
  components/       -> reusable UI pieces
    Layout/         -> Navbar + Footer + <Outlet/>
    Navbar/         -> top nav (uses <Link>)
    Footer/         -> footer
    ConverterBox/   -> hero upload box
    ToolSection/    -> tool cards grid
    FAQ/            -> accordion
  pages/            -> route-level components
    Home.jsx        -> landing page body
    ToolPage.jsx    -> reusable tool placeholder
    NotFound.jsx    -> 404 page
```

## 3. Routing System (react-router-dom)
- BrowserRouter (in main.jsx) uses the browser History API -> clean URLs (/merge-pdf).
- App.jsx holds the route table. A parent route with element={<Layout/>} wraps all children;
  Layout renders <Outlet/> where the matched child page appears.
- path="*" is the catch-all -> NotFound (404).
- Navigation uses <Link to="..."> (client-side, no full reload) instead of <a href>.

## 4. Data Flow (Phase 1 — current state)
PixelPDF is a FRONTEND-ONLY app. There is no backend/API in Phase 1.
  Step 1: User types URL or clicks <Link> -> browser History API updates URL bar.
  Step 2: BrowserRouter reads new URL -> matches a <Route> in App.jsx.
  Step 3: React Router renders the matched page component into Layout's <Outlet/>.
  Step 4: Page renders UI. No data leaves the device (privacy-first design).

  Phase 2 (planned): File input -> FileReader/ArrayBuffer -> pdf-lib manipulates bytes
  in-memory -> Blob -> download link. Still no server, no API.

## 5. Key Concepts
- SPA (Single Page Application): one HTML file, JS swaps views.
- Outlet: slot for nested routes.
- Link vs <a>: Link = client nav (no reload); <a> = full reload.
- Wildcard route "*": fallback for unknown URLs.
- Component reuse: ToolPage is parameterized instead of 8 duplicate files.

## 6. What's NOT implemented yet
- No router was wired before Phase 1 (this phase adds it).
- No actual PDF processing (Phase 2).
- No backend/API (by design — privacy-first).
- No TypeScript, no tests, no error boundaries (Phase 4).

## 7. Phase 1 Changes Summary
- Added BrowserRouter in main.jsx.
- Created Layout (Navbar/Footer + Outlet), Home, ToolPage, NotFound pages.
- Rewrote App.jsx route table (8 tools + Home + 404).
- Switched Navbar & Tools from <a> to <Link> (client-side nav).
- Fixed Navbar label/route mismatches (e.g. "Image to PDF" -> /image-to-pdf).
- Removed fixed #root width (1126px -> 100%) for responsive layout.
- Added explanatory comments (WHY/HOW/WHEN) throughout.
