import { Container, Section } from "@/components/ui";
import { AboutPageFrame, PageIntro } from "@/features/about/components/AboutLayout";

export const metadata = { title: "Our Story | About PRANYUS", description: "The documented beginnings of Pranam Narmada Yuva Sangh in Amarkantak." };

export default function OurStoryPage() {
  return <AboutPageFrame title="Our Story" intro="From a shared concern for the Narmada and the Maikal region to a sustained journey of community service.">
    <Section><Container size="narrow"><PageIntro title="A youth initiative in Amarkantak"><p>PRANYUS began in 2014 in Amarkantak, among students of Indira Gandhi National Tribal University and local youth. They shared concerns for the cleanliness of the Narmada, the region’s biodiversity, and the preservation of indigenous tribal culture.</p></PageIntro>
      <ol className="relative ml-2 border-l-2 border-primary/30 pl-7">
        <li className="pb-10"><span className="absolute -ml-[2.08rem] mt-1 h-4 w-4 rounded-full border-4 border-background bg-primary" /><p className="text-sm font-bold uppercase tracking-widest text-dark-blue">6 February 2014 · Narmada Janmotsav</p><h2 className="mt-2 text-xl font-bold text-navy">Formal establishment</h2><p className="mt-3 leading-relaxed text-muted-foreground">Pranam Narmada Yuva Sangh was formally established in Amarkantak. The small youth-led initiative set out to serve people and protect the natural and cultural heritage of the Maikal region.</p></li>
        <li className="pb-2"><span className="absolute -ml-[2.08rem] mt-1 h-4 w-4 rounded-full border-4 border-background bg-navy" /><p className="text-sm font-bold uppercase tracking-widest text-dark-blue">A continuing journey</p><h2 className="mt-2 text-xl font-bold text-navy">Service rooted in participation</h2><p className="mt-3 leading-relaxed text-muted-foreground">The organization’s source document describes guidance and association from educationist and social worker Dr. Prabir Sarkar, whose work focused on tribal education in the Maikal region. It also describes an approach in which communities take an active part in sustainable development.</p></li>
      </ol>
      <div className="mt-12 rounded-2xl bg-surface-subtle p-6 sm:p-8"><h2 className="text-xl font-bold">A philosophy of service</h2><p className="mt-3 leading-relaxed text-muted-foreground">Inspired by Swami Vivekananda, PRANYUS follows “Nar Seva, Narayan Seva”—service to humanity as service to the Divine. The source document says its experiences and initiatives have received attention in academic and research communities.</p></div>
    </Container></Section>
  </AboutPageFrame>;
}
