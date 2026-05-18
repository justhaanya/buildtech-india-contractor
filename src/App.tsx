import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { useBrowserLocation } from "wouter/use-browser-location";
import type { BaseLocationHook } from "wouter";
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
const githubPagesBase =
  (import.meta.env.BASE_URL || "/").replace(/\/$/, "") === "."
    ? ""
    : (import.meta.env.BASE_URL || "/").replace(/\/$/, "");

function stripGithubPagesBase(path: string) {
  if (!githubPagesBase || githubPagesBase === "/") return path || "/";

  const lowerPath = path.toLowerCase();
  const lowerBase = githubPagesBase.toLowerCase();

  if (lowerPath === lowerBase || lowerPath === `${lowerBase}/`) return "/";
  if (lowerPath.startsWith(`${lowerBase}/`)) {
    return path.slice(githubPagesBase.length) || "/";
  }

  return path || "/";
}

function addGithubPagesBase(path: string) {
  if (!githubPagesBase || githubPagesBase === "/") return path;
  if (path.startsWith("http") || path.startsWith("#") || path.startsWith("?")) {
    return path;
  }

  const lowerPath = path.toLowerCase();
  const lowerBase = githubPagesBase.toLowerCase();

  if (lowerPath === lowerBase || lowerPath.startsWith(`${lowerBase}/`)) {
    return path;
  }

  return `${githubPagesBase}${path.startsWith("/") ? "" : "/"}${path}`;
}

const useGithubPagesLocation: BaseLocationHook = (options) => {
  const [location, navigate] = useBrowserLocation(options);

  return [
    stripGithubPagesBase(location),
    (to, navigationOptions) => navigate(addGithubPagesBase(to), navigationOptions),
  ];
};

useGithubPagesLocation.hrefs = (href) => addGithubPagesBase(href);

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
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter hook={useGithubPagesLocation}>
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
