import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <SiteLayout>
      <section className="container py-32 text-center">
        <p className="font-display text-9xl md:text-[12rem] font-bold text-gradient-gold leading-none">404</p>
        <h1 className="mt-6 font-display text-3xl md:text-4xl font-bold">Page Not Found</h1>
        <p className="mt-4 text-muted-foreground max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <Button asChild className="mt-8 bg-gradient-gold text-primary-foreground font-semibold shadow-gold">
          <Link to="/"><Home className="mr-2 h-4 w-4" /> Back to Home</Link>
        </Button>
      </section>
    </SiteLayout>
  );
};

export default NotFound;
