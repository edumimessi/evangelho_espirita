import { CosmicLayout } from "@/components/CosmicLayout";
import { Link } from "wouter";

// Texto tradicional em português. Referência: https://sites.poli.usp.br/p/luiz.terron/termo/Deus.htm
const paragraphs = [
  "Deus, nosso Pai, que sois todo poder e bondade, dai a força àquele que passa pela provação, dai a luz àquele que procura a verdade; ponde no coração do homem a compaixão e a caridade!",
  "Deus, dai ao viajor a estrela-guia, ao aflito a consolação, ao doente o repouso.",
  "Pai, dai ao culpado o arrependimento, ao espírito a verdade, à criança o guia, e ao órfão o pai!",
  "Senhor, que a Vossa bondade se estenda sobre tudo o que criastes. Piedade, Senhor, para aquele que Vos não conhece, esperança para aquele que sofre. Que a Vossa bondade permita aos espíritos consoladores derramarem por toda a parte a paz, a esperança e a fé.",
  "Deus! Um raio, uma faísca do Vosso amor pode abrasar a Terra; deixai-nos beber nas fontes dessa bondade fecunda e infinita, e todas as lágrimas secarão, todas as dores se acalmarão.",
  "E um só coração, um só pensamento subirá até Vós, como um grito de reconhecimento e de amor.",
  "Como Moisés sobre a montanha, nós Vos esperamos com os braços abertos, ó Poder! ó Bondade! ó Beleza! ó Perfeição! e queremos de alguma sorte merecer a Vossa divina misericórdia.",
  "Deus, dai-nos a força de ajudar o progresso a fim de subirmos até Vós; dai-nos a caridade pura; dai-nos a fé e a razão; dai-nos a simplicidade que fará de nossas almas o espelho onde se deve refletir a Vossa santa e pura imagem.",
  "Que assim seja!"
];

export default function PreceCaritas() {
  return (
    <CosmicLayout>
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <Link href="/" className="inline-flex min-h-11 items-center text-cyan-300 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-cyan-300">
          ← Voltar ao início
        </Link>
        <header className="text-center space-y-3">
          <p className="text-sm uppercase tracking-widest text-cyan-300">Um momento de oração</p>
          <h1 id="prece-titulo" className="font-cinzel text-3xl md:text-4xl text-amber-200">Prece de Cáritas</h1>
          <p className="text-white/70">Recolha os pensamentos e leia com serenidade.</p>
        </header>
        <article aria-labelledby="prece-titulo" className="cosmic-card p-6 md:p-10 space-y-6 font-serif text-xl leading-relaxed text-white/90">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className={index === paragraphs.length - 1 ? "text-center font-semibold text-amber-200" : undefined}>
              {paragraph}
            </p>
          ))}
        </article>
        <p className="text-center text-sm leading-relaxed text-white/70">
          Prece atribuída ao espírito Cáritas, pela médium Madame W. Krell.
          <br />Texto tradicional em português.{' '}
          <a href="https://sites.poli.usp.br/p/luiz.terron/termo/Deus.htm" target="_blank" rel="noopener noreferrer" className="text-cyan-300 underline underline-offset-4">Referência da prece</a>
        </p>
      </div>
    </CosmicLayout>
  );
}
