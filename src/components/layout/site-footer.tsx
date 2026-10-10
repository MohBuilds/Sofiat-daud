import { site } from "@/content/site";
import { Adire } from "@/components/ui/adire";

export function SiteFooter() {
  return <footer className="footer" data-field="indigo">
    <Adire cols={16} rows={1} seed={1} className="footer-band" />
    <div className="footer-inner">
      <span>© {new Date().getFullYear()} {site.name}</span>
      <span>London · Nigeria</span>
      <a href="#top">Back to top</a>
    </div>
  </footer>;
}
