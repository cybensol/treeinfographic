import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Mountain } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-primary text-primary-foreground shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="#" className="flex items-center gap-2" prefetch={false}>
            <Mountain className="h-6 w-6" />
            <span className="text-lg font-semibold">College OS</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <Link
              href="#"
              className="hover:text-primary-foreground/80"
              prefetch={false}
            >
              Programs
            </Link>
            <Link
              href="#"
              className="hover:text-primary-foreground/80"
              prefetch={false}
            >
              About
            </Link>
            <Link
              href="#"
              className="hover:text-primary-foreground/80"
              prefetch={false}
            >
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="outline" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/apply">Apply Now</Link>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="grid gap-4 p-4">
                  <Link
                    href="#"
                    className="flex items-center gap-2 text-lg font-semibold"
                    prefetch={false}
                  >
                    <Mountain className="h-6 w-6" />
                    <span className="sr-only">College OS</span>
                  </Link>
                  <Link
                    href="#"
                    className="text-muted-foreground hover:text-foreground"
                    prefetch={false}
                  >
                    Programs
                  </Link>
                  <Link
                    href="#"
                    className="text-muted-foreground hover:text-foreground"
                    prefetch={false}
                  >
                    About
                  </Link>
                  <Link
                    href="#"
                    className="text-muted-foreground hover:text-foreground"
                    prefetch={false}
                  >
                    Contact
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="bg-primary/10 py-20 md:py-32">
          <div className="container mx-auto grid items-center gap-8 px-4 text-center md:px-6 lg:grid-cols-2 lg:text-left">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
                Unlock Your Potential at Acme University
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                Discover a world-class education that prepares you for success
                in the 21st century.
              </p>
              <div>
                <Button size="lg" asChild>
                  <Link href="/apply">Apply Now</Link>
                </Button>
              </div>
            </div>
            <img
              src="/placeholder.svg"
              alt="Hero"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover"
            />
          </div>
        </section>
        <section id="programs" className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tight text-center">
              Programs Offered
            </h2>
          </div>
        </section>
        <section id="why-us" className="bg-muted py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tight text-center">
              Why Choose Us
            </h2>
          </div>
        </section>
        <section id="testimonials" className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tight text-center">
              What Our Students Say
            </h2>
          </div>
        </section>
      </main>
      <footer className="bg-muted p-6 md:py-12 w-full">
        <div className="container mx-auto max-w-7xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-sm">
          <div className="grid gap-1">
            <h3 className="font-semibold">Company</h3>
            <Link href="#" prefetch={false}>
              About Us
            </Link>
            <Link href="#" prefetch={false}>
              Our Team
            </Link>
            <Link href="#" prefetch={false}>
              Careers
            </Link>
            <Link href="#" prefetch={false}>
              News
            </Link>
          </div>
          <div className="grid gap-1">
            <h3 className="font-semibold">Programs</h3>
            <Link href="#" prefetch={false}>
              Undergraduate
            </Link>
            <Link href="#" prefetch={false}>
              Graduate
            </Link>
            <Link href="#" prefetch={false}>
              Online
            </Link>
            <Link href="#" prefetch={false}>
              Certificates
            </Link>
          </div>
          <div className="grid gap-1">
            <h3 className="font-semibold">Admissions</h3>
            <Link href="#" prefetch={false}>
              Apply
            </Link>
            <Link href="#" prefetch={false}>
              Tuition & Fees
            </Link>
            <Link href="#" prefetch={false}>
              Financial Aid
            </Link>
            <Link href="#" prefetch={false}>
              Visit Us
            </Link>
          </div>
          <div className="grid gap-1">
            <h3 className="font-semibold">Resources</h3>
            <Link href="#" prefetch={false}>
              Library
            </Link>
            <Link href="#" prefetch={false}>
              Bookstore
            </Link>
            <Link href="#" prefetch={false}>
              Student Life
            </Link>
            <Link href="#" prefetch={false}>
              IT Support
            </Link>
          </div>
          <div className="grid gap-1">
            <h3 className="font-semibold">Legal</h3>
            <Link href="#" prefetch={false}>
              Privacy Policy
            </Link>
            <Link href="#" prefetch={false}>
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
