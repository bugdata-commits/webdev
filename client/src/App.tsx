import { Route, Router, Switch } from "wouter";
import { About, Contact, Digital, Growth, Legal, Operations, Pricing, Products, Resources, Solutions, Support, Work } from "@/pages/Sections";
import Home from "@/pages/Home";
import EventPage from "@/pages/EventPage";
import BlogPage from "@/pages/BlogPage";
import VIPToolsPage from "@/pages/VIPToolsPage";
import NotFound from "@/pages/NotFound";
import { Shell } from "@/components/Site";
export { ButtonLink, Eyebrow, PillarCard, ProjectCard, Rail, pillars, projects } from "@/components/Site";

type AppProps = { ssrPath?: string };
function Wrap({ component: Component }: { component: React.ComponentType }) {
  return <Shell><Component /></Shell>;
}

export default function App({ ssrPath }: AppProps = {}) {
  const routeBase = import.meta.env.BASE_URL.replace(/\/$/, "");
  return (
    <Router base={routeBase} ssrPath={ssrPath}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/events/build-launch-automate-2027" component={EventPage} />
        <Route path="/solutions" component={() => <Wrap component={Solutions} />} />
        <Route path="/solutions/operations" component={() => <Wrap component={Operations} />} />
        <Route path="/solutions/digital" component={() => <Wrap component={Digital} />} />
        <Route path="/solutions/growth" component={() => <Wrap component={Growth} />} />
        <Route path="/work-about" component={() => <Wrap component={Work} />} />
        <Route path="/work" component={() => <Wrap component={Work} />} />
        <Route path="/work/:slug" component={() => <Wrap component={Work} />} />
        <Route path="/about" component={() => <Wrap component={About} />} />
        <Route path="/pricing" component={() => <Wrap component={Pricing} />} />
        <Route path="/resources" component={() => <Wrap component={Resources} />} />
        <Route path="/blog-vip" component={BlogPage} />
        <Route path="/blog" component={BlogPage} />
        <Route path="/contact" component={() => <Wrap component={Contact} />} />
        <Route path="/support" component={() => <Wrap component={Support} />} />
        <Route path="/vip-tools" component={BlogPage} />
        <Route path="/products" component={() => <Wrap component={Products} />} />
        <Route path="/privacy" component={() => <Wrap component={() => <Legal kind="privacy" />} />} />
        <Route path="/terms" component={() => <Wrap component={() => <Legal kind="terms" />} />} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Router>
  );
}
