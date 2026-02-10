import { useAuth } from "@/hooks/use-auth";
import logo from "@assets/logo1_1770744080254.png";
import { Button } from "@/components/ui/button";
import { Github, LogOut, User as UserIcon } from "lucide-react";
import { Link } from "wouter";

export function Navbar() {
  const { user, logout, isLoggingOut } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <Link
              href="https://techapollos.com"
              className="flex items-center gap-2 group cursor-pointer"
            >
              <img
                src={logo}
                alt="Apollo Technology Logo"
                className="h-10 w-auto transition-transform group-hover:scale-105"
              />
              <span className="font-display font-bold text-xl tracking-tight text-gray-900 hidden sm:block">
                Radical Transparency
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/sostenesapollo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-900 transition-colors hidden sm:block"
            >
              <Github className="w-5 h-5" />
            </a>

            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 text-sm font-medium text-gray-700">
                  <UserIcon className="w-4 h-4" />
                  <span className="max-w-[100px] truncate">
                    {user.firstName || user.email}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => logout()}
                  disabled={isLoggingOut}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <a href="/api/login">
                <Button
                  variant="outline"
                  size="sm"
                  className="font-medium rounded-full px-6 border-primary/20 text-primary hover:bg-primary/5"
                >
                  Log In
                </Button>
              </a>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
