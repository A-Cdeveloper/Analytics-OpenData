import { Button } from "../ui/button";
import { Link, useLocation } from "react-router";
import { navbarRoutes } from "@/providers/routes/routes";
import { cn } from "@/lib/utils";

interface NavbarProps {
  className?: string;
}

const Navbar = ({ className = "" }: NavbarProps) => {
  const location = useLocation();

  return (
    <nav className={className}>
      <ul className="space-y-2">
        {navbarRoutes.map(({ icon: Icon, label, href }) => {
          const isActive = location.pathname === href;

          return (
            <li key={href}>
              <Link to={href}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start cursor-pointer",
                    isActive &&
                      "bg-accent text-accent-foreground dark:bg-accent/50 dark:text-white"
                  )}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {label}
                </Button>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
export default Navbar;
