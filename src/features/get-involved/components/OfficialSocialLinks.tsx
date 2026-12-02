import { ExternalLink } from "lucide-react";
import { siteContactConfig } from "@/components/navigation/navigation-config";

export function OfficialSocialLinks() {
  const links = siteContactConfig.socialLinks.filter((link) => link.isVerified);
  return <ul className="flex flex-wrap gap-x-5 gap-y-2">{links.map((link) => <li key={link.platform}><a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.ariaLabel} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-dark-blue underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{link.platform}<ExternalLink size={14} aria-hidden="true" /></a></li>)}</ul>;
}
