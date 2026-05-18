import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/layout";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { AnimatePresence, motion } from "framer-motion";
import { pageTransition } from "@/lib/motion-presets";
import { ScrollToTop } from "@/components/scroll-to-top";

import Home from "@/pages/home";
import About from "@/pages/about";
import Services from "@/pages/services";
import Projects from "@/pages/projects";
import Contact from "@/pages/contact";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/projects" component={Projects} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AnimatedRouter() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={location} {...pageTransition} className="h-full">
        <Router />
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  const rawBase = (import.meta.env.BASE_URL || "/").replace(/\/$/, "") || "/";
  const routerBase = rawBase === "." ? "/" : rawBase;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={routerBase}>
          <ScrollToTop />
          <Layout>
            <AnimatedRouter />
          </Layout>
          <WhatsAppButton />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
