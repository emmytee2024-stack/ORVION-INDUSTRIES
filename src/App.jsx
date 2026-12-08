import { useEffect } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import { Footer } from './components/Sections';
import {
  AboutPage,
  ApiDocsPage,
  ContactPage,
  DevelopersPage,
  McpDocsPage,
  PricingPage,
  SignupPage,
  SelfHostedPage,
} from './pages/CorePages';
import { ROUTES } from './config/siteLinks';
import Home from './pages/Home';
import './App.css';

function RouteScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView?.({ behavior: 'smooth' });
    } else if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="not-found-page">
      <div className="container">
        <span className="eyebrow"><i />404 · PAGE NOT FOUND</span>
        <h1>This page isn&apos;t part of the current ORVION site.</h1>
        <Link className="button button-primary" to={ROUTES.home}>Return to the homepage</Link>
      </div>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <RouteScrollManager />
      <div id="top" className="site-shell min-h-screen">
        <Navbar />
        <main>
          <Routes>
            <Route path={ROUTES.home} element={<Home />} />
            <Route path={ROUTES.about} element={<AboutPage />} />
            <Route path={ROUTES.pricing} element={<PricingPage />} />
            <Route path={ROUTES.selfHosting} element={<SelfHostedPage />} />
            <Route path={ROUTES.legacySelfHosted} element={<Navigate to={ROUTES.selfHosting} replace />} />
            <Route path={ROUTES.developers} element={<DevelopersPage />} />
            <Route path={ROUTES.contact} element={<ContactPage />} />
            <Route path={ROUTES.signup} element={<SignupPage />} />
            <Route path={ROUTES.apiDocs} element={<ApiDocsPage />} />
            <Route path={ROUTES.mcpDocs} element={<McpDocsPage />} />
            <Route path={ROUTES.sales} element={<Navigate to={ROUTES.salesForm} replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
