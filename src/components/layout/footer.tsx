import { CobaltLogo } from "@/components/icons";

export default function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-8 px-4 md:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <CobaltLogo className="h-6" />
        </div>
        <p className="text-center text-sm text-muted-foreground md:text-left">
          &copy; {new Date().getFullYear()} Cobalt Cinema. All Rights Reserved.
        </p>
        <p className="text-center text-sm text-muted-foreground">
          Movie data provided by{' '}
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-primary"
          >
            TMDB
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
