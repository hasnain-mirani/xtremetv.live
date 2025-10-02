import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export const SiteFooter: React.FC = () => {
  return (
    <footer className="mt-20 border-t">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <p className="text-lg font-semibold">StreamX</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Ultra-fast IPTV for live TV, sports and VOD. Anywhere, any device.
            </p>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">Product</p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li><Link href="/channels">Channels</Link></li>
              <li><Link href="/vod">VOD</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">Company</p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li><a href="#">About</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Status</a></li>
            </ul>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium">Legal</p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li><a href="#">Terms</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Refunds</a></li>
            </ul>
          </div>
        </div>
        <Separator className="my-6" />
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} StreamX</span>
          <span>Built with Next.js + shadcn/ui</span>
        </div>
      </div>
    </footer>
  );
};
