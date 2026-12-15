import { useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Navigate, Outlet, useLocation, useParams, useSearchParams } from "react-router-dom";
import "@fontsource-variable/manrope";
import "./app/styles";
import HomeScrollReset from "./components/HomeScrollReset";
import { lazy, Suspense } from "react";
import Loading from "./app/loading";
import { retiredWorkspaceDestination } from "./lib/workspaceRoutes";
import ErrorPage from "./app/error";
import NotFound from "./app/not-found";
import Home from "./app/page";
import About from "./app/about/page";
import Contact from "./app/contact/page";
import Guide from "./app/how-it-works/page";
import Terms from "./app/terms/page";
import Privacy from "./app/privacy/page";
import Ngos from "./app/ngos/page";
import Ngo from "./app/ngos/[email]/page";
import Receipt from "./app/donations/[id]/page";
import Login from "./app/login/page";
import Register from "./app/register/page";
import AdminLogin from "./app/admin/login/page";
import DonorLogin from "./app/donor/login/page";
import DonorSignup from "./app/donor/signup/page";
import NgoLogin from "./app/ngo/login/page";
import NgoSignup from "./app/ngo/signup/page";

const DashboardShell = lazy(() => import("./components/dashboard/DashboardShell"));

function Layout() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return <><HomeScrollReset /><Outlet /></>;
}

function Workspace() {
  const { role, section } = useParams();
  const [query] = useSearchParams();
  if (!["donor", "ngo", "admin"].includes(role)) return <NotFound />;
  const filters = {};
  for (const key of ["category", "query"]) {
    if (query.getAll(key).length === 1) filters[key] = query.get(key);
  }
  const destination = retiredWorkspaceDestination(role, section, filters);
  return destination ? <Navigate replace to={destination} /> :
    <Suspense fallback={<Loading />}><DashboardShell key={role + "/" + section} role={role} section={section} /></Suspense>;
}

const pages = [
  ["/", Home, "A little kindness. A brighter tomorrow."],
  ["/about", About, "About us"], ["/contact", Contact, "Contact us"],
  ["/how-it-works", Guide, "How it works"], ["/terms", Terms, "Terms of use"],
  ["/privacy", Privacy, "Privacy & data"], ["/ngos", Ngos, "Our NGO community"],
  ["/ngos/:email", Ngo, "NGO profile"], ["/donations/:id", Receipt, "Donation receipt"],
  ["/login", Login, "Log in"], ["/register", Register, "Register"],
  ["/admin/login", AdminLogin, "Administrator login"],
  ["/donor/login", DonorLogin, "Donor login"], ["/donor/signup", DonorSignup, "Donor signup"],
  ["/ngo/login", NgoLogin, "NGO login"], ["/ngo/signup", NgoSignup, "NGO signup"],
  ["/dashboard/:role/:section?", Workspace, "Dashboard"], ["*", NotFound, "Page not found"],
];

const router = createBrowserRouter([{
  element: <Layout />,
  errorElement: <ErrorPage reset={() => window.location.reload()} />,
  children: [
    { path: "/campaigns/:id?", element: <Navigate replace to="/ngos" /> },
    ...pages.map(([path, Page, title]) => ({
      path, element: <><title>{title + " | AllOFUs"}</title><Page /></>,
    })),
  ],
}]);

createRoot(document.getElementById("root")).render(<RouterProvider router={router} />);
