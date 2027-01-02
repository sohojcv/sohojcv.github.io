import { useEffect } from 'react';
import { Route, Routes, useLocation, useParams } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import About from './pages/About.jsx';
import AtsTool from './pages/AtsTool.jsx';
import BannerEditor from './pages/BannerEditor.jsx';
import BannerTool from './pages/BannerTool.jsx';
import Contact from './pages/Contact.jsx';
import CoverLetterTool from './pages/CoverLetterTool.jsx';
import PassportTool from './pages/PassportTool.jsx';
import PhotoTool from './pages/PhotoTool.jsx';
import Privacy from './pages/Privacy.jsx';
import Services from './pages/Services.jsx';
import SummaryTool from './pages/SummaryTool.jsx';
import Support from './pages/Support.jsx';
import Gallery from './pages/Gallery.jsx';
import Templates from './pages/Templates.jsx';
import { toolAtAddress } from './core/tools.js';
import { trackPage } from './services/analytics.js';
import useSmoothLocation from './components/useSmoothLocation.js';
import Editor from './pages/Editor.jsx';
import MyCVs from './pages/MyCVs.jsx';

// Remounts the editor when the template or CV changes.
function EditorRoute() {
  const { templateId, cvId } = useParams();
  const { key, state } = useLocation();
  // A new CV keeps the same key after its first save, so typing is not interrupted.
  const draftKey = state?.draft || (cvId ? `${templateId}/${cvId}` : `${templateId}/new-${key}`);
  return <Editor key={draftKey} draftKey={draftKey} />;
}

export default function App() {
  const location = useSmoothLocation();

  useEffect(() => {
    trackPage(location.pathname);
  }, [location.pathname]);

  // Leaving a tool's own address: drop its name, so the next page is not /tool-name/#/page.
  const raw = useLocation();
  useEffect(() => {
    if (window.location.hash && toolAtAddress({ pathname: window.location.pathname, hash: '' })) {
      window.history.replaceState(window.history.state, '', `${import.meta.env.BASE_URL}${window.location.hash}`);
    }
  }, [raw]);

  return (
    <>
      <Header />
      <main>
        {/* The key replays the fade-in on browsers without View Transitions. */}
        <div className="page-in" key={location.pathname.split('/')[1]}>
          <Routes location={location}>
            <Route path="/" element={<Gallery />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/editor/:templateId/:cvId?" element={<EditorRoute />} />
            <Route path="/my-cvs" element={<MyCVs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/support" element={<Support />} />
            <Route path="/tools/photo" element={<PhotoTool />} />
            <Route path="/tools/passport" element={<PassportTool />} />
            <Route path="/tools/ats" element={<AtsTool />} />
            <Route path="/tools/summary" element={<SummaryTool />} />
            <Route path="/tools/cover-letter" element={<CoverLetterTool />} />
            <Route path="/tools/banner" element={<BannerTool />} />
            <Route path="/tools/banner/edit" element={<BannerEditor />} />
            <Route path="*" element={<Gallery />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </>
  );
}
