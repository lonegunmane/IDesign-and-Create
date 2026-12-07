/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect} from 'react';
import {HashRouter, Route, Routes, useLocation} from 'react-router-dom';
import {Layout} from './components/Layout.tsx';
import {About} from './pages/About.tsx';
import {Contact} from './pages/Contact.tsx';
import {GraphicDesign} from './pages/GraphicDesign.tsx';
import {Home} from './pages/Home.tsx';
import {NotFound} from './pages/NotFound.tsx';
import {Services} from './pages/Services.tsx';

function ScrollToTop() {
  const {pathname} = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/graphic-design" element={<GraphicDesign />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
