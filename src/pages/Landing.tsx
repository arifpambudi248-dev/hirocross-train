import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Calendar,
  Dumbbell,
  Heart,
  PersonStanding,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import dashboardPreview from "@/assets/dashboard-preview.png";
import logo from "@/assets/hirocross-logo.png";

const features = [
  {
    icon: Calendar,
    title: "Periodisasi & Program",
    description: "Rencana tahunan, target mingguan, dan sesi latihan harian dalam satu alur.",
  },
  {
    icon: Zap,
    title: "VBT dengan HP",
    description: "Pantau kecepatan repetisi lewat kamera, video, sensor gerak, atau input manual.",
  },
  {
    icon: PersonStanding,
    title: "Pengukuran VJ & CMJ",
    description: "Tinjau waktu melayang dari video atau gunakan sensor HP sebagai estimasi eksperimental.",
  },
  {
    icon: Dumbbell,
    title: "Muscle Map",
    description: "Lihat distribusi beban tiap kelompok otot dan bandingkan periode latihan.",
  },
  {
    icon: Target,
    title: "Tes & Readiness",
    description: "Satukan hasil tes fisik, komposisi tubuh, dan pemantauan kesiapan atlet.",
  },
  {
    icon: Users,
    title: "Analisis Pelatih",
    description: "Pantau load, readiness, tren kecepatan, power, dan capaian target atlet.",
  },
];

const trainingFlow = ["Rencana Tahunan", "Sesi Latihan", "Pengukuran", "Evaluasi Performa"];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <nav className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6" aria-label="Navigasi utama">
          <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="HIROCROSS TRAIN beranda">
            <img src={logo} alt="" className="h-9 w-auto shrink-0" />
            <span className="truncate font-display text-base font-bold sm:text-lg">HIROCROSS_TRAIN</span>
          </Link>
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <a href="#fitur" className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex">Fitur</a>
            <Link to="/auth">
              <Button variant="ghost" size="sm">Masuk</Button>
            </Link>
            <Link to="/auth">
              <Button size="sm" className="gap-2">
                Mulai
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="border-b border-border">
          <div className="container mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 sm:pb-12 sm:pt-16 lg:pt-20">
            <div className="mx-auto max-w-4xl text-center">
              <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase text-primary sm:text-sm">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Sistem latihan dan performa atlet
              </p>
              <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                HIROCROSS <span className="text-primary">TRAIN</span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
                Dari periodisasi dan latihan harian hingga pengukuran VBT, VJ, dan CMJ langsung dengan HP.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Link to="/auth">
                  <Button size="lg" className="w-full gap-2 sm:w-auto">
                    Masuk ke HIROCROSS
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="#fitur">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    Jelajahi fitur
                  </Button>
                </a>
              </div>
            </div>

            <figure className="mt-10 overflow-hidden border border-border sm:mt-12">
              <img
                src={dashboardPreview}
                alt="Tampilan dashboard HIROCROSS untuk pemantauan performa tim"
                className="aspect-[16/9] w-full object-cover object-top sm:aspect-[16/8]"
              />
            </figure>
          </div>
        </section>

        <section className="border-b border-border bg-secondary/30" aria-label="Alur pemantauan latihan">
          <div className="container mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:grid-cols-4 sm:px-6 sm:py-7">
            {trainingFlow.map((step, index) => (
              <div key={step} className="flex items-center gap-3">
                <span className="font-display text-sm text-primary">0{index + 1}</span>
                <span className="text-sm font-semibold sm:text-base">{step}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="fitur" className="scroll-mt-8 py-14 sm:py-20">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-8 max-w-2xl sm:mb-10">
              <p className="mb-2 text-xs font-semibold uppercase text-primary sm:text-sm">Ruang kerja atlet dan pelatih</p>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">Rencana, pengukuran, dan hasil latihan</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="h-full border-border bg-card">
                  <CardContent className="flex h-full gap-4 p-5 sm:p-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <feature.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold">{feature.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card">
          <div className="container mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-12">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-2 text-primary">
                <BarChart3 className="h-5 w-5" />
                <span className="text-sm font-semibold">Data latihan tersusun</span>
              </div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">Bawa hasil pengukuran ke program latihan.</h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                Simpan riwayat sesi dan pantau perkembangan bersama pelatih dalam satu platform.
              </p>
            </div>
            <Link to="/auth" className="shrink-0">
              <Button size="lg" className="w-full gap-2 sm:w-auto">
                Buka HIROCROSS
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="container mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <img src={logo} alt="" className="h-7 w-auto" />
          <span className="font-display text-sm font-bold">HIROCROSS_TRAIN</span>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 HIROCROSS_TRAIN · Sistem periodisasi dan pemantauan performa atlet.</p>
      </footer>
    </div>
  );
}