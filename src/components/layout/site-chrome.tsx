import { CommandMenu } from "@/components/layout/command-menu";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SiteHeader } from "@/components/layout/site-header";

export function SiteChrome() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <CommandMenu />
    </>
  );
}
