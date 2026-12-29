import { useEffect, useState } from 'react';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { WhatsAppButton } from './components/ui/WhatsAppButton';
import { LanguageProvider } from './contexts/LanguageContext';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import { envoyer } from './envoi';

function ScrollToTop() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return null;
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pt-16 md:pt-20">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function App() {

  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  // @ts-ignore
    return (
    <LanguageProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <PageWrapper>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/a-propos" component={About} />
            <Route path="/services" component={Services} />
            <Route path="/contact" component={Contact} />
            <Route>
              <div className="min-h-[60vh] flex items-center justify-center flex-col">
                <h1 className="text-4xl font-heading font-bold text-primary mb-4">404</h1>
                <p className="text-muted-foreground">Page non trouvée / Page not found</p>
              </div>
            </Route>
          </Switch>
        </PageWrapper>
      </WouterRouter>
    </LanguageProvider>
  );
}

export default App;
