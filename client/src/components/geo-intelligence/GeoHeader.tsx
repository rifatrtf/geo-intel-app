import { Phone, Zap, Github } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';
import { Button } from '@/components/ui/button';

export default function GeoHeader() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/20 border-b border-border shadow-sm dark:shadow-md dark:border-border/50">
      {/* Subtle background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo Section */}
          <div className="flex items-center gap-5 group">
            {/* Logo Container */}
            <div className="relative">
              <div className="relative w-20 h-20 bg-card border border-border rounded-2xl p-3 shadow-sm group-hover:shadow-md transition-all duration-300">
                <img
                  src="https://i.postimg.cc/Wp01zBjP/IMG-20251007-202303.png"
                  alt="RTF GEO TOOL Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Title and Subtitle */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-4xl font-black bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                  RTF GEO
                </h1>
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <p className="text-sm text-muted-foreground font-medium">সেল টাওয়ার লোকেশন ট্র্যাকার</p>
            </div>
          </div>

          {/* Right Section - Developer Info & Controls */}
          <div className="flex items-center gap-4">
            {/* GitHub Link */}
            <Button
              onClick={() => window.open('https://github.com/rifatahmed/rtf-geo-tool', '_blank')}
              variant="outline"
              size="icon"
              className="rounded-lg border-border hover:bg-muted/50 transition-all duration-300 dark:border-border/50 dark:hover:bg-muted/30"
              title="View on GitHub"
            >
              <Github className="w-5 h-5 text-foreground" />
            </Button>

            {/* Theme Switcher */}
            <ThemeSwitcher />

            {/* Developer Info */}
            <div className="bg-card border border-border rounded-2xl px-6 py-4 shadow-sm hover:shadow-md transition-all duration-300 group dark:bg-card/80 dark:border-border/50 dark:hover:shadow-lg dark:hover:shadow-accent/20">
              <div className="text-right space-y-2">
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Developed by</div>
                <div className="text-lg font-black bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
                  RIFAT AHMED
                </div>
                <div className="flex items-center justify-end gap-2 text-muted-foreground group-hover:text-accent transition-colors duration-300">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm font-medium">01760502222</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"></div>
    </header>
  );
}
