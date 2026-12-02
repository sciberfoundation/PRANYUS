import { Container, Section } from "@/components/ui";
import { AboutPageFrame, PageIntro } from "@/features/about/components/AboutLayout";

export const metadata = { title: "Founder | About PRANYUS", description: "The documented profile of PRANYUS founder Dr. Vikas Chandel." };

export default function FounderPage() {
  return <AboutPageFrame title="Founder" intro="Dr. Vikas Chandel, founder and president of PRANYUS, is a social development professional, academician, and community leader.">
    <Section><Container size="narrow"><PageIntro title="Dr. Vikas Chandel"><p>The source document states that Dr. Chandel was born in a village in Dindori district, Madhya Pradesh, and pursued higher education at Indira Gandhi National Tribal University (IGNTU), Amarkantak. It lists his qualifications as B.Ed., Master of Social Work, and Ph.D. in Social Work. He serves as an Assistant Professor at IGNTU.</p><p>As a student, he and a group of friends established PRANYUS in 2014, inspired by Swami Vivekananda’s philosophy “Nar Seva, Narayan Seva.”</p></PageIntro>
      <div className="space-y-8 border-t border-border pt-8"><section><h2 className="text-xl font-bold text-navy">Community work</h2><p className="mt-3 leading-relaxed text-muted-foreground">The profile documents his involvement in Narmada river cleanliness and conservation, education, clothing support through the Kapda Bank, menstrual health and hygiene, snakebite awareness, environmental protection, and tribal community development.</p></section><section><h2 className="text-xl font-bold text-navy">A participatory approach</h2><p className="mt-3 leading-relaxed text-muted-foreground">The source describes his work as grounded in direct community engagement and practical, participatory initiatives. It highlights his role in bringing together young people, volunteers, students, community members, and other stakeholders.</p></section><aside className="rounded-xl border-l-4 border-primary bg-ice-blue p-5"><p className="text-sm font-semibold text-dark-blue">Source note</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">The PDF says Dr. Chandel has devoted “nearly 13 years” to social work. Since the document also dates PRANYUS’s establishment to 2014, that duration may require review; this page does not calculate or update it.</p></aside></div>
    </Container></Section>
  </AboutPageFrame>;
}
