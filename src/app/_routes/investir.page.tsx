import { useState, useRef } from 'react';
import { PageComponent, Link } from 'rasengan';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Coins,
  Factory,
  FileCheck2,
  HeartHandshake,
  HelpCircle,
  Loader2,
  Lock,
  PieChart,
  Send,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
  Tv,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  submitCapitalApplication,
  type CapitalProfileType,
} from '@/services/capital';

const SHARE_OPTIONS = [1, 2, 3, 5, 10] as const;

const PROFILE_TYPES: { value: CapitalProfileType; label: string; desc: string }[] = [
  { value: 'particulier', label: 'Particulier', desc: 'Investissement personnel' },
  { value: 'entrepreneur', label: 'Entrepreneur', desc: 'Apport financier + réseau' },
  { value: 'entreprise', label: 'Entreprise / B2B', desc: 'Partenariat corporate' },
  { value: 'diaspora', label: 'Diaspora', desc: 'Soutien depuis l’étranger' },
];

const COURSE_MODULES = [
  {
    step: '01',
    icon: PieChart,
    color: '#3F6D4E',
    title: "C'est quoi le capital d'une entreprise ?",
    summary: 'Imaginez FYS comme un grand gâteau divisé en 100 parts égales.',
    points: [
      "Posséder 1 % ou 5 % du capital, c'est devenir officiellement copropriétaire d'une partie de l'entreprise FYS.",
      'Vous ne prêtez pas simplement de l’argent : vous détenez des parts réelles de la marque, de ses recettes, de son IA NutriFYS et de son futur local.',
      'Plus FYS grandit et vend de jus, plus la valeur de vos parts augmente.',
    ],
  },
  {
    step: '02',
    icon: Store,
    color: '#F2694A',
    title: 'Pourquoi ouvrir 10 % pour un atelier de production ?',
    summary: 'Un cadre conforme aux normes pour obtenir le Certificat ANOR et valider nos marchés.',
    points: [
      "Aménager un atelier de production conforme aux normes d'hygiène et de qualité afin d'obtenir le Certificat de Conformité de l'ANOR.",
      'Recevoir les descentes sur le terrain exigées par de grandes institutions (CDEC, CFC, CAA, DGI, ANTIC, OAPI) avant d’accorder leurs commandes officielles.',
      'Augmenter notre capacité de production pour honorer des contrats B2B et livrer plus efficacement.',
    ],
  },
  {
    step: '03',
    icon: TrendingUp,
    color: '#E0982E',
    title: 'À quoi pouvez-vous vous attendre ?',
    summary: 'Des retombées claires, proportionnelles à votre participation.',
    points: [
      'Partage des bénéfices (dividendes) : chaque année, une part des bénéfices nets est distribuée selon votre pourcentage.',
      'Transparence totale : accès à un point financier régulier sur l’activité du local et les ventes.',
      'Avantages Fondateurs VIP : dégustations exclusives, tarifs préférentiels à vie et invitation à l’inauguration.',
    ],
  },
  {
    step: '04',
    icon: ShieldCheck,
    color: '#3F6D4E',
    title: "Qu'est-ce que ça implique pour l'avenir ?",
    summary: 'Un cadre juridique sain, sans charge de gestion au quotidien.',
    points: [
      'Tout est formalisé par un contrat écrit conforme au droit OHADA : vos droits sont protégés.',
      "Vous n'avez pas à gérer le local ni les employés : l'équipe fondatrice (90 %) pilote les opérations.",
      'Vision long terme : vous pouvez conserver vos parts pour les revenus annuels ou les revendre plus cher lorsque FYS prendra de la valeur.',
    ],
  },
];

const FAQS = [
  {
    q: "Je n'y connais rien en finance ni en jus, est-ce fait pour moi ?",
    a: "Oui, absolument. Vous n'avez besoin d'aucune compétence technique. Notre équipe gère la production, le marketing, la technologie NutriFYS et la gestion du local. Votre rôle est d'accompagner la croissance en tant que partenaire.",
  },
  {
    q: 'Pourquoi le montant en FCFA n’est-il pas affiché publiquement ?',
    a: "Parce que chaque partenariat est étudié sérieusement en privé selon la part souhaitée et ce que le partenaire souhaite apporter (financement, réseau, emplacement, expertise). Après votre inscription, nous vous transmettons le dossier complet.",
  },
  {
    q: 'Que se passe-t-il après avoir rempli le formulaire ?',
    a: "Votre demande est enregistrée dans notre espace sécurisé. L'équipe fondatrice vous contacte sous 24 à 48h (par WhatsApp ou téléphone) pour un échange confidentiel et la présentation des modalités.",
  },
];

const INSTITUTIONS = [
  {
    abbr: 'ANOR',
    name: 'Agence des Normes et de la Qualité',
    role: 'Descente pour le Certificat de Conformité',
    logo: '/logos/institutions/anor.jpeg',
    highlight: true,
  },
  {
    abbr: 'CDEC',
    name: 'Caisse des Dépôts et Consignations',
    role: 'Descente terrain · Demande de prestation officielle',
    logo: '/logos/institutions/cdec.png',
  },
  {
    abbr: 'CFC',
    name: 'Crédit Foncier du Cameroun',
    role: 'Descente terrain · Demande de prestation officielle',
    logo: '/logos/institutions/cfc.png',
  },
  {
    abbr: 'CAA',
    name: "Caisse Autonome d'Amortissement",
    role: 'Descente terrain · Demande de prestation officielle',
    logo: '/logos/institutions/caa.png',
  },
  {
    abbr: 'DGI',
    name: 'Direction Générale des Impôts',
    role: 'Descente terrain · Demande de prestation officielle',
    logo: '/logos/institutions/dgi.png',
  },
  {
    abbr: 'ANTIC',
    name: "Agence Nationale des TIC",
    role: 'Descente terrain · Demande de prestation officielle',
    logo: '/logos/institutions/antic.png',
  },
  {
    abbr: 'OAPI',
    name: 'Organisation Africaine de la Propriété Intellectuelle',
    role: 'Descente terrain · Demande de prestation officielle',
    logo: '/logos/institutions/oapi.svg',
  },
];

const InvestirPage: PageComponent = () => {
  const formRef = useRef<HTMLElement>(null);
  const courseRef = useRef<HTMLElement>(null);

  // Interactive share selector state
  const [selectedShare, setSelectedShare] = useState<number>(2);

  // Form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [profileType, setProfileType] = useState<CapitalProfileType>('particulier');
  const [desiredSharePercent, setDesiredSharePercent] = useState<number>(2);
  const [motivation, setMotivation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const scrollToForm = (share?: number) => {
    if (typeof share === 'number') {
      setSelectedShare(share);
      setDesiredSharePercent(share);
    }
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToCourse = () => {
    courseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectShare = (pct: number) => {
    setSelectedShare(pct);
    setDesiredSharePercent(pct);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg('Veuillez renseigner votre nom complet, votre numéro WhatsApp/téléphone et votre e-mail.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitCapitalApplication({
        fullName,
        phone,
        email,
        desiredSharePercent,
        profileType,
        motivation,
      });
      setSubmittedId(id);
    } catch (err) {
      console.error('Erreur lors de lenregistrement:', err);
      setErrorMsg("Une erreur est survenue lors de l'envoi. Veuillez réessayer dans un instant.");
    } finally {
      setSubmitting(false);
    }
  };

  // Visual bar heights inspired by the reference UI card
  const barData = [
    { label: '1%', value: 1, height: 34 },
    { label: '2%', value: 2, height: 50 },
    { label: '3%', value: 3, height: 64 },
    { label: '5%', value: 5, height: 82 },
    { label: '10%', value: 10, height: 100 },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-background text-foreground selection:bg-primary/20">
      {/* ── Top Navigation ─────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#FDFBF7]/85 dark:bg-background/85 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img
              src="/logos/Logo_fys.png"
              alt="FYS Logo"
              className="h-9 sm:h-11 w-auto object-contain dark:hidden"
            />
            <img
              src="/logos/Logo_fys_creme.png"
              alt="FYS Logo"
              className="h-9 sm:h-11 w-auto object-contain hidden dark:block"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-1 bg-card/80 border border-border/60 rounded-full px-2 py-1.5 shadow-xs">
            <button
              type="button"
              onClick={scrollToCourse}
              className="px-4 py-1.5 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors cursor-pointer"
            >
              Comprendre le capital
            </button>
            <a
              href="#repartition"
              className="px-4 py-1.5 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
            >
              Répartition (10%)
            </a>
            <a
              href="#faq"
              className="px-4 py-1.5 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
            >
              Questions
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className="hidden sm:inline-flex text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-2"
            >
              Accueil
            </Link>
            <Button
              onClick={() => scrollToForm()}
              className="rounded-full bg-[#111827] hover:bg-[#1f2937] dark:bg-primary dark:hover:bg-primary/90 text-white px-5 h-10 text-xs sm:text-sm font-bold shadow-sm cursor-pointer"
            >
              Participer
              <ArrowRight className="size-4 ml-1.5" />
            </Button>
          </div>
        </div>
      </header>

      {/* ── Hero Section (Inspired by Reference Image) ─────────────────────────── */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#3F6D4E]/10 blur-3xl" />
          <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-[#F2694A]/10 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Editorial Headline & CTAs */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3F6D4E]/10 text-[#3F6D4E] dark:text-emerald-400 text-xs font-bold uppercase tracking-wider border border-[#3F6D4E]/20">
                <Sparkles className="size-3.5" />
                Ouverture Privée · Atelier de Production Conforme
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.05] uppercase"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Investissez dans{' '}
                <span className="text-[#3F6D4E] dark:text-emerald-400">l&apos;avenir de FYS</span>{' '}
                en toute confiance.
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
                Nous ouvrons <strong className="text-foreground">10 % de notre capital</strong> à des
                partenaires stratégiques pour aménager notre{' '}
                <strong className="text-foreground">atelier de production conforme</strong> à
                Yaoundé, obtenir le <strong className="text-foreground">Certificat de Conformité ANOR</strong>{' '}
                et accueillir les descentes sur le terrain de nos futurs partenaires institutionnels.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Button
                  onClick={() => scrollToForm()}
                  className="h-12 sm:h-13 px-7 rounded-full bg-[#F2694A] hover:bg-[#e05a3b] text-white font-bold text-sm sm:text-base shadow-lg shadow-[#F2694A]/20 transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  Devenir Partenaire
                  <ArrowRight className="size-4 ml-2" />
                </Button>
                <Button
                  variant="outline"
                  onClick={scrollToCourse}
                  className="h-12 sm:h-13 px-6 rounded-full border-border bg-card/80 hover:bg-muted font-semibold text-sm sm:text-base cursor-pointer"
                >
                  Comprendre en 3 min
                </Button>
              </div>

              {/* Floating Trust Card (inspired by bottom-left card in reference) */}
              <div className="pt-4">
                <div className="inline-flex items-center gap-4 p-4 rounded-2xl bg-card/90 backdrop-blur-md border border-border/70 shadow-md max-w-md">
                  <div className="size-12 rounded-xl bg-[#3F6D4E]/12 text-[#3F6D4E] dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <FileCheck2 className="size-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-foreground">
                      Contrat Officiel &amp; Transparence
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Chaque part est encadrée juridiquement (OHADA) avec suivi régulier.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToForm()}
                    className="size-8 rounded-full bg-muted hover:bg-primary hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                    aria-label="Accéder au formulaire"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Percentage & Allocation Widget */}
            <div className="lg:col-span-5 space-y-5" id="repartition">
              {/* Top Metric Pill (inspired by "28K" badge in reference) */}
              <div className="flex items-center justify-between bg-card/90 backdrop-blur-md border border-border/70 rounded-2xl p-4 shadow-sm">
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#3F6D4E] dark:text-emerald-400 tracking-tight">
                    10 %
                  </div>
                  <div className="text-xs font-medium text-muted-foreground">
                    Capital ouvert aux partenaires
                  </div>
                </div>
                <div className="text-right">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E0982E]/15 text-[#b87614] dark:text-[#E0982E] text-xs font-bold">
                    <Users className="size-3.5" />
                    Places limitées
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    90 % conservés par les fondateurs
                  </p>
                </div>
              </div>

              {/* Interactive Allocation Card (inspired by bottom-right chart card in reference) */}
              <div className="bg-card/95 backdrop-blur-xl border border-border/80 rounded-3xl p-6 shadow-xl space-y-6">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-base text-foreground">
                      Simulateur de Part Interactive
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Cliquez sur un pourcentage pour voir votre place dans FYS
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
                    {selectedShare} % sélectionné{selectedShare > 1 ? 's' : ''}
                  </span>
                </div>

                {/* Interactive Bar Chart */}
                <div className="h-36 flex items-end justify-between gap-3 pt-4 px-2 border-b border-border/60 pb-3">
                  {barData.map((bar) => {
                    const isActive = selectedShare === bar.value;
                    return (
                      <button
                        key={bar.value}
                        type="button"
                        onClick={() => handleSelectShare(bar.value)}
                        className="flex-1 flex flex-col items-center gap-2 group cursor-pointer focus:outline-none"
                      >
                        <div className="w-full flex items-end justify-center h-24">
                          <div
                            className={`w-full max-w-[40px] rounded-t-xl transition-all duration-300 ${
                              isActive
                                ? 'bg-gradient-to-t from-[#3F6D4E] to-[#56946b] shadow-md scale-105'
                                : 'bg-muted group-hover:bg-[#3F6D4E]/40'
                            }`}
                            style={{ height: `${bar.height}%` }}
                          />
                        </div>
                        <span
                          className={`text-xs font-bold transition-colors ${
                            isActive ? 'text-[#3F6D4E] dark:text-emerald-400' : 'text-muted-foreground'
                          }`}
                        >
                          {bar.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Progress Bar: 90% Founders / 10% Partners */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-muted-foreground">Fondateurs FYS (90 %)</span>
                    <span className="text-[#F2694A]">Votre part : {selectedShare} % / 10 %</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-muted overflow-hidden flex">
                    <div className="h-full bg-[#3F6D4E]/35 w-[90%]" />
                    <div
                      className="h-full bg-[#F2694A] transition-all duration-300"
                      style={{ width: `${selectedShare}%` }}
                    />
                  </div>
                </div>

                {/* Dynamic Summary of Selected Share */}
                <div className="rounded-2xl bg-muted/50 border border-border/50 p-4 space-y-2 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 font-bold text-foreground">
                    <CheckCircle2 className="size-4 text-[#3F6D4E] shrink-0" />
                    <span>
                      Avec {selectedShare} % du capital FYS, vous bénéficiez de :
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-muted-foreground pl-6 list-disc">
                    <li>
                      <strong className="text-foreground">{selectedShare} %</strong> des bénéfices
                      distribués annuellement.
                    </li>
                    <li>
                      Un titre de propriété officiel enregistré sur{' '}
                      <strong className="text-foreground">{selectedShare} %</strong> de la société.
                    </li>
                    <li>
                      Accès aux bilans de performance et statut{' '}
                      <strong className="text-foreground">Membre Fondateur VIP</strong>.
                    </li>
                  </ul>
                </div>

                <Button
                  onClick={() => scrollToForm(selectedShare)}
                  className="w-full h-11 rounded-xl bg-[#3F6D4E] hover:bg-[#32583e] text-white font-bold text-sm cursor-pointer"
                >
                  Réserver cette intention ({selectedShare} %)
                  <ArrowRight className="size-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Educational Course Section ─────────────────────────────────────────── */}
      <section
        id="cours"
        ref={courseRef}
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-card/50 border-y border-border/50"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0982E]/15 text-[#b87614] dark:text-[#E0982E] text-xs font-bold uppercase tracking-wider">
              <Coins className="size-3.5" />
              Le Guide Simple · Zéro Jargon
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Tout comprendre avant d&apos;investir
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg">
              Nous voulons que chaque partenaire comprenne exactement comment fonctionne son
              investissement, ce qu&apos;il gagne et comment son argent est protégé.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {COURSE_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.step}
                  className="rounded-3xl bg-card border border-border/70 p-6 sm:p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div
                        className="size-12 rounded-2xl flex items-center justify-center"
                        style={{ backgroundColor: `${mod.color}18`, color: mod.color }}
                      >
                        <Icon className="size-6" />
                      </div>
                      <span className="text-xs font-extrabold uppercase tracking-widest text-muted-foreground/70">
                        Module {mod.step}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-foreground">{mod.title}</h3>
                      <p className="text-sm font-medium text-primary mt-1">{mod.summary}</p>
                    </div>

                    <ul className="space-y-3 pt-1">
                      {mod.points.map((pt, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
                          <CheckCircle2
                            className="size-4 shrink-0 mt-1"
                            style={{ color: mod.color }}
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Institutional Inspections & ANOR Certification ─────────────────────── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-border/50">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3F6D4E]/10 text-[#3F6D4E] dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="size-3.5" />
              Pourquoi cet atelier est décisif maintenant
            </div>
            <h2
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Descentes sur le terrain &amp; Certificat de Conformité
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Plusieurs grandes institutions publiques et parapubliques auxquelles nous avons soumis
              nos demandes de prestation officielle ont demandé à effectuer une{' '}
              <strong className="text-foreground">descente sur le terrain</strong>. Parallèlement,{' '}
              <strong className="text-foreground">l&apos;ANOR</strong> doit inspecter notre atelier
              pour nous délivrer le <strong className="text-foreground">Certificat de Conformité</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {INSTITUTIONS.map((inst) => (
              <div
                key={inst.abbr}
                className={`rounded-2xl border p-5 flex flex-col items-center text-center gap-3.5 transition-all hover:shadow-md ${
                  inst.highlight
                    ? 'bg-[#3F6D4E]/[0.06] border-[#3F6D4E]/40 dark:bg-[#3F6D4E]/15 sm:col-span-2 lg:col-span-1'
                    : 'bg-card border-border/70'
                }`}
              >
                <div className="w-full h-20 rounded-xl bg-white p-2.5 flex items-center justify-center border border-border/40 shadow-2xs">
                  <img
                    src={inst.logo}
                    alt={`Logo ${inst.abbr} - ${inst.name}`}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5">
                    <span className="font-extrabold text-sm text-foreground">{inst.abbr}</span>
                    {inst.highlight && (
                      <span className="px-2 py-0.5 rounded-full bg-[#3F6D4E] text-white text-[10px] font-bold uppercase">
                        Conformité
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-foreground/85">{inst.name}</p>
                  <p className="text-[11px] text-muted-foreground leading-snug">{inst.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vision Industrielle & Passage à la CRTV ────────────────────────────── */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-card/40 border-b border-border/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Vision Industrielle */}
          <div className="rounded-3xl bg-card border border-border/70 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3F6D4E]/10 text-[#3F6D4E] dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Factory className="size-3.5" />
              Vision Long Terme
            </div>
            <h3
              className="text-2xl font-extrabold text-foreground"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Une véritable vision industrielle
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              L&apos;atelier conforme ANOR n&apos;est que la première pierre. Notre ambition est de
              bâtir une <strong className="text-foreground">unité de production semi-industrielle</strong>{' '}
              au Cameroun : embouteillage standardisé, maîtrise complète de la chaîne du froid et
              capacité à approvisionner durablement les grandes institutions, entreprises et
              enseignes de distribution.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[#3F6D4E] shrink-0" />
                <span>Passage de la production artisanale à la cadence industrielle maîtrisée</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[#3F6D4E] shrink-0" />
                <span>Valorisation à grande échelle des fruits locaux camerounais</span>
              </li>
            </ul>
          </div>

          {/* Passage à la CRTV */}
          <div className="rounded-3xl bg-card border border-border/70 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2694A]/15 text-[#F2694A] text-xs font-bold uppercase tracking-wider">
              <Tv className="size-3.5" />
              Reconnaissance Nationale
            </div>
            <h3
              className="text-2xl font-extrabold text-foreground"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              FYS à l&apos;honneur sur la CRTV
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Notre démarche d&apos;innovation agroalimentaire et technologique (avec notre assistant
              nutritionniste <strong className="text-foreground">NutriFYS</strong>) a déjà retenu
              l&apos;attention des médias nationaux lors de notre{' '}
              <strong className="text-foreground">passage sur la CRTV</strong>. Une visibilité qui
              confirme la pertinence et la crédibilité du projet auprès du grand public et des
              décideurs.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[#F2694A] shrink-0" />
                <span>Notoriété nationale déjà amorcée auprès des institutions et du public</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[#F2694A] shrink-0" />
                <span>Un projet concret, visible et porté par une équipe identifiable</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ────────────────────────────────────────────────────────── */}
      <section id="faq" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-bold uppercase tracking-wider">
              <HelpCircle className="size-3.5" />
              Questions Fréquentes
            </div>
            <h2
              className="text-2xl sm:text-3xl font-extrabold text-foreground"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Vos questions, nos réponses franches
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((item, i) => (
              <div
                key={i}
                className="rounded-2xl bg-card border border-border/70 p-5 sm:p-6 shadow-xs space-y-2"
              >
                <h3 className="font-bold text-base text-foreground">{item.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Registration Form Section ──────────────────────────────────────────── */}
      <section
        id="formulaire"
        ref={formRef}
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#3F6D4E]/[0.05] dark:bg-[#3F6D4E]/10 border-t border-border/50"
      >
        <div className="max-w-3xl mx-auto">
          <div className="rounded-3xl bg-card border border-border/80 p-6 sm:p-10 shadow-xl space-y-8">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2694A]/15 text-[#F2694A] text-xs font-bold uppercase tracking-wider">
                <HeartHandshake className="size-3.5" />
                Manifestation d&apos;intérêt
              </div>
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-foreground"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Rejoindre l&apos;aventure FYS
              </h2>
              <p className="text-sm text-muted-foreground max-w-lg mx-auto">
                Remplissez ce formulaire sans engagement. Notre équipe vous contactera en privé
                pour vous présenter le dossier complet du local et les modalités.
              </p>
            </div>

            {submittedId ? (
              <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-6 sm:p-8 text-center space-y-4">
                <div className="size-14 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="size-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Demande enregistrée avec succès !
                </h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Merci <strong className="text-foreground">{fullName}</strong>. Votre intérêt
                  pour <strong className="text-foreground">{desiredSharePercent} %</strong> du
                  capital a bien été transmis à l&apos;équipe fondatrice de FYS. Nous vous
                  contacterons très rapidement.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <Link to="/">
                    <Button variant="outline" className="rounded-full">
                      Retour à l&apos;accueil
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {errorMsg && (
                  <div className="rounded-xl bg-destructive/10 border border-destructive/30 px-4 py-3 text-sm text-destructive font-medium">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Nom complet *</Label>
                    <Input
                      id="fullName"
                      placeholder="Ex: Jean-Paul Mbarga"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="h-11 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone / WhatsApp *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Ex: +237 6XX XX XX XX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="h-11 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Adresse e-mail *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="exemple@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-11 rounded-xl"
                  />
                </div>

                {/* Profile Type */}
                <div className="space-y-2.5">
                  <Label>Votre profil</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {PROFILE_TYPES.map((p) => {
                      const active = profileType === p.value;
                      return (
                        <button
                          key={p.value}
                          type="button"
                          onClick={() => setProfileType(p.value)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[#3F6D4E] bg-[#3F6D4E]/10 text-foreground shadow-xs'
                              : 'border-border bg-background/60 text-muted-foreground hover:border-border/80'
                          }`}
                        >
                          <div className="text-xs font-bold flex items-center gap-1.5">
                            <Building2 className="size-3.5 shrink-0" />
                            <span>{p.label}</span>
                          </div>
                          <div className="text-[11px] opacity-80 mt-0.5">{p.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Desired Share % */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <Label>Pourcentage de parts souhaité</Label>
                    <span className="text-xs font-bold text-[#3F6D4E] dark:text-emerald-400">
                      {desiredSharePercent} % sur les 10 % ouverts
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SHARE_OPTIONS.map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => handleSelectShare(pct)}
                        className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                          desiredSharePercent === pct
                            ? 'bg-[#3F6D4E] text-white border-[#3F6D4E] shadow-sm'
                            : 'bg-background border-border text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {pct} %
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="motivation">
                    Votre message / Questions (optionnel)
                  </Label>
                  <textarea
                    id="motivation"
                    rows={3}
                    placeholder="Dites-nous ce qui vous motive ou si vous souhaitez apporter un soutien particulier (réseau, lieu, conseil)..."
                    value={motivation}
                    onChange={(e) => setMotivation(e.target.value)}
                    className="w-full rounded-xl border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none"
                  />
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Lock className="size-3.5 shrink-0 text-primary" />
                  <span>
                    Vos informations restent strictement confidentielles et ne sont consultables
                    que par l&apos;équipe dirigeante de FYS.
                  </span>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 rounded-full bg-[#F2694A] hover:bg-[#e05a3b] text-white font-bold text-base shadow-lg cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="size-4 mr-2 animate-spin" />
                      Enregistrement en cours...
                    </>
                  ) : (
                    <>
                      <Send className="size-4 mr-2" />
                      Envoyer ma demande de partenariat
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────────────── */}
      <footer className="py-8 px-4 text-center text-xs text-muted-foreground border-t border-border/50">
        © {new Date().getFullYear()} FYS · For YourSelf · Yaoundé, Cameroun
      </footer>
    </div>
  );
};

InvestirPage.path = '/investir';
InvestirPage.metadata = {
  title: 'Devenir Partenaire FYS — Ouverture Privée de 10 % du Capital',
  description:
    "FYS ouvre 10 % de son capital à des partenaires stratégiques pour aménager son atelier de production conforme ANOR à Yaoundé et accueillir les descentes sur le terrain.",
  openGraph: {
    title: 'Devenir Partenaire FYS — Ouverture Privée de 10 % du Capital',
    description:
      "Comprendre le capital simplement et rejoindre l'aventure FYS (atelier conforme ANOR, marchés institutionnels, vision industrielle).",
    url: 'https://www.fys-app.com/investir',
    images: [
      {
        url: 'https://www.fys-app.com/og-investir.png',
        width: 1200,
        height: 675,
      },
    ],
  },
};

export default InvestirPage;
