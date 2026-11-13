import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6 animate-fade-in canopy-glass p-8 rounded-2xl border border-emerald-500/15 shadow-sm">
        <div className="space-y-2">
          <p className="text-7xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
            404
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Page Not Found
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            ขออภัย ไม่พบหน้าที่คุณกำลังค้นหา หน้าดังกล่าวอาจถูกย้าย หรือ URL ไม่ถูกต้อง
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Button asChild className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium cursor-pointer">
            <Link href="/">
              <Home className="h-4 w-4" />
              กลับหน้าหลัก (Back to Home)
            </Link>
          </Button>
          <Button
            variant="outline"
            asChild
            className="gap-2 bg-transparent border-emerald-500/20 hover:border-emerald-500/40 hover:bg-emerald-500/5 cursor-pointer text-foreground"
          >
            <Link href="/projects">
              <ArrowLeft className="h-4 w-4" />
              ดูผลงานทั้งหมด
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
