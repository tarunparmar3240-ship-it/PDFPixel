// App.jsx — root component: defines the ROUTE TABLE.
// WHY: Central place that maps URLs -> components. Keeping routes here (not scattered)
//      makes navigation predictable and easy to audit.
// HOW: <Routes> contains <Route> entries. A parent route with element={<Layout/>}
//      and nested children means Layout's <Outlet/> renders the matched child.
//      path="*" at the end catches everything else -> 404 page.
// WHEN: Rendered inside BrowserRouter (see main.jsx).

import { Routes, Route } from "react-router-dom";
import { Analytics } from '@vercel/analytics/react';
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import MergePDF from "./pages/MergePDF";
import NotFound from "./pages/NotFound";
import ToolPage from "./pages/ToolPage";
import SplitPDF from "./pages/SplitPDF";
import RotatePDF from "./pages/RotatePDF";
import DeletePages from "./pages/DeletePages";
import ReorderPages from "./pages/ReorderPages";
import PageNumbers from "./pages/PageNumbers";
import ImageToPDF from "./pages/ImageToPDF";
import PDFToImage from "./pages/PDFToImage";
import AboutUs from "./pages/AboutUs";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Contact from "./pages/Contact";
import Tools from "./pages/Tools";


function App() {
  return (
    <>
      <Routes>
        {/* Parent route: Layout wraps every child page (Navbar + Footer). */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/tools" element={<Tools />} />
          {/* Tool routes */}
          <Route path="/merge-pdf" element={<MergePDF />} />
          <Route path="/split-pdf" element={<SplitPDF />} />
          <Route path="/rotate-pdf" element={<RotatePDF />} />
          <Route path="/delete-pages" element={<DeletePages />} />
          <Route path="/reorder-pages" element={<ReorderPages />} />
          <Route path="/page-numbers" element={<PageNumbers />} />
          <Route path="/image-to-pdf" element={<ImageToPDF />} />
          <Route path="/pdf-to-image" element={<PDFToImage />} />
          {/* Fallback: any unmatched URL -> 404 */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <Analytics />
    </>
  );
}

export default App;
