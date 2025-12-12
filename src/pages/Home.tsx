import { HeroSection } from "../components/Hero/HeroSection";
import type { Manuscript } from "../components/Manuscripts/Cards";
import { ManuscriptSection } from "../components/Manuscripts/ManuscriptSection";
import { Newsletter } from "../components/Newsletter/Newsletter";

const manuscripts: Manuscript[] = [
  {
    id: "1",
    title: "Fragments d’une idée",
    author: "Wandrille Ballereau",
    description: "Un texte court sur la discipline, l’écriture et la façon dont une pensée devient un système.",
    coverUrl: "https://picsum.photos/800/1000?random=11",
    publishedAt: "2025-12-01",
    status: "published",
    slug: "fragments-dune-idee",
  },
  {
    id: "1",
    title: "Fragments d’une idée",
    author: "Wandrille Ballereau",
    description: "Un texte court sur la discipline, l’écriture et la façon dont une pensée devient un système.",
    coverUrl: "https://picsum.photos/800/1000?random=11",
    publishedAt: "2025-12-01",
    status: "published",
    slug: "fragments-dune-idee",
  },{
    id: "1",
    title: "Fragmesdfsdfsdfsdfsdfsdnts d’une idée",
    author: "Wandrille Ballereau",
    description: "Un texte court sur la discipline, l’écriture et la façon dont une pensée devient un système.",
    coverUrl: "https://picsum.photos/800/1000?random=11",
    publishedAt: "2025-12-01",
    status: "published",
    slug: "fragments-dune-idee",
  },{
    id: "1",
    title: "Fragments d’une idée",
    author: "Wandrille Ballereau",
    description: "Un texte court sur la discipline, l’écriture et la façon dont une pensée devient un système.",
    coverUrl: "https://picsum.photos/800/1000?random=11",
    publishedAt: "2025-12-01",
    status: "published",
    slug: "fragments-dune-idee",
  },
]

export function Home() {
  return (
    <div>
      <HeroSection />
      <ManuscriptSection manuscripts={manuscripts} />
      <Newsletter onSubmitEmail={(email) => console.log("newsletter:", email)} />
    </div>
  )
}
