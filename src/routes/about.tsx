import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Compass,
  ShieldCheck,
  Music2,
  Sparkles,
  Layers,
  ArrowRight,
  Clock,
  Award,
  Library,
  Flame,
} from "lucide-react";
import { ERAS } from "@/data/eras";
import { CertaintyBadge } from "@/components/certainty";
import { Button } from "@/components/ui/button";
import { JourneyButton } from "@/components/era-journey";
import { useAppStore } from "@/store/app-store";
import { useLocale, useT } from "@/i18n";

export const Route = createFileRoute("/about")({ component: AboutPage });

export function AboutPage() {
  const t = useT();
  const locale = useLocale();
  const hydrateEra = useAppStore((s) => s.hydrateEra);
  const currentEraId = useAppStore((s) => s.eraId);

  const isEn = locale === "en";

  return (
    <div className="page-pad pt-28 pb-24 max-w-5xl mx-auto">
      {/* 1. Header & Manifesto */}
      <header className="border-b border-border/70 pb-12">
        <p className="text-xs uppercase tracking-widest text-accent flex items-center gap-2">
          <Compass className="size-4" />
          <span>{t.aboutKicker}</span>
        </p>
        <h1 className="display mt-4 text-4xl text-parchment md:text-6xl lg:text-7xl font-normal leading-[1.05]">
          {t.aboutTitle}
        </h1>
        <p className="mt-6 max-w-3xl text-lg md:text-xl text-parchment/85 leading-relaxed font-light">
          {t.aboutLead}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link to="/world">
            <Button>{t.enterWorld}</Button>
          </Link>
          <JourneyButton />
        </div>
      </header>

      {/* 2. Core Philosophy */}
      <section className="py-16 border-b border-border/70">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-accent mb-3">
          <Sparkles className="size-4" />
          <span>{isEn ? "Philosophy" : "Философия цифрового музея"}</span>
        </div>
        <h2 className="display text-3xl md:text-5xl text-parchment">
          {isEn
            ? "Do not narrate history — let the visitor enter it"
            : "Не пересказывать историю — дать войти в неё"}
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-muted leading-relaxed">
          <div className="rounded-xl border border-border/60 bg-card/60 p-6">
            <div className="size-9 rounded-lg bg-raised flex items-center justify-center text-accent mb-4">
              <Clock className="size-5" />
            </div>
            <h3 className="display text-xl text-parchment mb-2">
              {isEn ? "12,000 Years Without Breaks" : "12 000 лет непрерывности"}
            </h3>
            <p>
              {isEn
                ? "History did not begin with modern industrial plants or 20th-century states. People built hearths, worked flint, grazed horses, and traded along the Seversky Donets across millennia."
                : "История края не началась с заводов Юзовки или границ XX века. Здесь разводили костры у ледника, кололи кремень, пасли коней и плавили сталь на протяжении сотен поколений."}
            </p>
          </div>

          <div className="rounded-xl border border-border/60 bg-card/60 p-6">
            <div className="size-9 rounded-lg bg-raised flex items-center justify-center text-accent mb-4">
              <ShieldCheck className="size-5" />
            </div>
            <h3 className="display text-xl text-parchment mb-2">
              {isEn ? "No Ideological Myths" : "Честность без стереотипов"}
            </h3>
            <p>
              {isEn
                ? "No fantasy tropes, no horned helmets, and no caricature 'barbarians'. Every scene is rooted in archaeological consensus, material culture finds, and climate reconstructions."
                : "Никаких фэнтези-штампов, рогатых шлемов и лубочных стереотипов. Мы показываем реальную материальную культуру, фасоны одежды и технологии каждого века."}
            </p>
          </div>

          <div className="rounded-xl border border-border/60 bg-card/60 p-6">
            <div className="size-9 rounded-lg bg-raised flex items-center justify-center text-accent mb-4">
              <Flame className="size-5" />
            </div>
            <h3 className="display text-xl text-parchment mb-2">
              {isEn ? "The River as the Eternal Axis" : "Северский Донец — вечная ось"}
            </h3>
            <p>
              {isEn
                ? "Rulers, confederations, and languages changed, but the river corridor remained the constant lifeline: from flint tool workshops to trade routes and modern reservoirs."
                : "Сменялись племенные союзы, языки и государства, но Северский Донец оставался неизменным коридором жизни: от мастерских кремня до казачьих зимовий и индустриальных водохранилищ."}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Scientific Methodology / 4 Certainty Tiers */}
      <section className="py-16 border-b border-border/70">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-accent mb-3">
          <Layers className="size-4" />
          <span>{isEn ? "Methodology" : "Научный метод"}</span>
        </div>
        <h2 className="display text-3xl md:text-5xl text-parchment">
          {isEn ? "Four Tiers of Archaeological Certainty" : "Шкала научной достоверности"}
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-muted leading-relaxed">
          {isEn
            ? "Every artifact, garment, and historical statement in our project carries an explicit transparency badge, distinguishing hard evidence from informed hypotheses."
            : "Каждый предмет, деталь костюма и утверждение на сайте снабжены прозрачной цветовой меткой. Мы честно отделяем находки из раскопов от научных гипотез."}
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border/60 bg-card/60 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <CertaintyBadge value="known" />
                <span className="text-xs uppercase tracking-wider text-muted">Tier 1</span>
              </div>
              <h3 className="display text-2xl text-parchment mt-4">
                {isEn ? "Documented & Proven (Known)" : "Доказано раскопками (Известно)"}
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                {isEn
                  ? "Direct archaeological finds in Donbas sites: intact flint blades, ceramic pots, bronze belt plaques, coins, mining pit gear, and authenticated archival documents."
                  : "Прямые находки из раскопок в бассейне Донца: кремнёвые нуклеусы, лепная керамика, бронзовые поясные наборы, монеты, шахтное оборудование и архивные документы."}
              </p>
            </div>
            <p className="mt-6 text-xs text-parchment/60 border-t border-border/40 pt-4">
              {isEn ? "Example: Anthracite samples, Saltovo bronze buckles, flint scrapers." : "Примеры: Сколы донецкого антрацита, салтовские поясные пряжки, кремнёвые скребки."}
            </p>
          </div>

          <div className="rounded-xl border border-border/60 bg-card/60 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <CertaintyBadge value="inferred" />
                <span className="text-xs uppercase tracking-wider text-muted">Tier 2</span>
              </div>
              <h3 className="display text-2xl text-parchment mt-4">
                {isEn ? "Academic Extrapolation (Inferred)" : "Научная гипотеза (Предполагается)"}
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                {isEn
                  ? "Logically deduced from neighboring contemporary sites, climate data, and material physics where direct local organic preservation is sparse."
                  : "Научно обоснованный вывод по синхронным памятникам соседних территорий, климатическим моделям и логике сырья, когда органика не сохраняется в земле."}
              </p>
            </div>
            <p className="mt-6 text-xs text-parchment/60 border-t border-border/40 pt-4">
              {isEn ? "Example: Leather boot seams, wooden handles, exact herd migration paths." : "Примеры: Швы кожаной обуви, деревянные рукояти ножей, сезонные миграции стад."}
            </p>
          </div>

          <div className="rounded-xl border border-border/60 bg-card/60 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <CertaintyBadge value="reconstruction" />
                <span className="text-xs uppercase tracking-wider text-muted">Tier 3</span>
              </div>
              <h3 className="display text-2xl text-parchment mt-4">
                {isEn ? "Visual Reconstruction (Model)" : "Художественная модель (Реконструкция)"}
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                {isEn
                  ? "Artistic and museum synthesis of complete figures, facial features, and village layouts. A composite archetype designed to convey lived atmosphere."
                  : "Обобщённый визуальный образ фигуры, лица или поселения. Композиционный архетип эпохи, созданный для погружения в атмосферу времени."}
              </p>
            </div>
            <p className="mt-6 text-xs text-parchment/60 border-t border-border/40 pt-4">
              {isEn ? "Example: Full clothing ensembles, reconstructed panorama views." : "Примеры: Полные силуэты костюмов, панорамные виды стоянок и слобод."}
            </p>
          </div>

          <div className="rounded-xl border border-border/60 bg-card/60 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <CertaintyBadge value="unknown" />
                <span className="text-xs uppercase tracking-wider text-muted">Tier 4</span>
              </div>
              <h3 className="display text-2xl text-parchment mt-4">
                {isEn ? "Honest Mystery (Unknown)" : "Честное белое пятно (Неизвестно)"}
              </h3>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                {isEn
                  ? "Questions science cannot currently answer: pre-literate spoken tongues, individual personal names, sacred rituals with no physical trace."
                  : "То, что наука на данный момент не может утверждать достоверно: бесписьменные языки палеолита, имена конкретных людей, ритуалы без материальных следов."}
              </p>
            </div>
            <p className="mt-6 text-xs text-parchment/60 border-t border-border/40 pt-4">
              {isEn ? "We state 'Unknown' plainly rather than inventing mythology." : "Мы открыто пишем «Неизвестно», не подменяя пробелы вымыслом."}
            </p>
          </div>
        </div>
      </section>

      {/* 4. The 14 Eras Timeline Journey */}
      <section className="py-16 border-b border-border/70">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-accent mb-3">
          <Clock className="size-4" />
          <span>{isEn ? "Chronicle" : "Хроника"}</span>
        </div>
        <h2 className="display text-3xl md:text-5xl text-parchment">
          {isEn ? "Fourteen Epochs of the Basin" : "Четырнадцать эпох Подонцовья"}
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-muted leading-relaxed">
          {isEn
            ? "Each era is a self-contained world with its own visual landscape, material vitrine, figures, spoken language traces, and acoustic backdrop."
            : "Каждая эпоха — это самостоятельный мир со своими панорамами, витриной находок, типами жителей, образцами речи и звуковой средой."}
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ERAS.map((e) => {
            const isSelected = e.id === currentEraId;
            return (
              <button
                key={e.id}
                type="button"
                onClick={() => hydrateEra(e.id)}
                className={`text-left p-5 rounded-xl border transition-all duration-200 ${
                  isSelected
                    ? "border-accent bg-raised shadow-md"
                    : "border-border/60 bg-card/40 hover:border-accent/60 hover:bg-raised/40"
                }`}
              >
                <p className="text-xs uppercase tracking-wider text-accent font-medium">{e.label}</p>
                <h3 className="display text-xl text-parchment mt-1.5">{e.title}</h3>
                <p className="mt-2 text-xs text-muted leading-relaxed line-clamp-2">{e.description}</p>
                <div className="mt-4 flex items-center gap-1 text-xs text-accent font-medium">
                  <span>{isSelected ? (isEn ? "Active Era" : "Выбрана сейчас") : (isEn ? "Explore" : "Исследовать")}</span>
                  <ArrowRight className="size-3" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 5. Soundscape DNA */}
      <section className="py-16 border-b border-border/70">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-accent mb-3">
          <Music2 className="size-4" />
          <span>{isEn ? "Acoustic Architecture" : "Музыкальная концепция"}</span>
        </div>
        <h2 className="display text-3xl md:text-5xl text-parchment">
          {isEn ? "The Sound of the Donets (D–C–A–G–D)" : "Звуковой код Северского Донца"}
        </h2>
        <div className="mt-8 rounded-xl border border-border/60 bg-card/60 p-8">
          <p className="text-sm md:text-base text-parchment/90 leading-relaxed font-light">
            {isEn
              ? "All 14 soundtrack compositions share a single harmonic DNA: the descending Dorian theme (D–C–A–G–D). As you travel through time, the melody transforms with historically calibrated instruments: bone flutes and frame drums in the Stone Age, bronze bells and steppe lutes in antiquity, psaltery and gusli in medieval times, cobza and bandura on the Cossack frontier, brass brass-bands and marimba in the industrial boom, and analog synthesis in modern cities."
              : "Все 14 саундтреков проекта выстроены на едином мелодическом коде: нисходящей теме в дорийском ладу (D–C–A–G–D). При переходе между веками мелодия плавно видоизменяется через аутентичные тембры: костяные флейты и бубны каменного века, колокольчики и скифские лютни, гусли и смычковые средневековья, бандуры казачьей степи, духовые заводские оркестры и аналоговые синты урбанизма."}
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs text-accent">
            <span className="bg-raised px-3 py-1 rounded-full border border-border/60">D Dorian Mode</span>
            <span className="bg-raised px-3 py-1 rounded-full border border-border/60">14 Acoustic Soundscapes</span>
            <span className="bg-raised px-3 py-1 rounded-full border border-border/60">Environmental Ambiences</span>
          </div>
        </div>
      </section>

      {/* 6. Archaeological Heritage & Scholars */}
      <section className="py-16">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-accent mb-3">
          <Library className="size-4" />
          <span>{isEn ? "Academic Foundation" : "Археологическое наследие"}</span>
        </div>
        <h2 className="display text-3xl md:text-5xl text-parchment">
          {isEn ? "Sources & Key Explorers" : "Источники и исследователи края"}
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-muted leading-relaxed">
          {isEn
            ? "The digital museum rests upon decades of fieldwork, excavation reports, and academic monographs on the Donets basin."
            : "Цифровой музей опирается на труды археологических экспедиций, отчёты раскопок и академические исследования Подонцовья."}
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-xl border border-border/60 bg-card/60 p-6">
            <h3 className="display text-xl text-parchment mb-2">
              {isEn ? "Key Archaeological Complexes" : "Опорные памятники Подонцовья"}
            </h3>
            <ul className="space-y-2 text-muted text-xs md:text-sm">
              <li>• <strong>Амвросиевка</strong> — позднепалеолитическое костище зубра и мастерская кремня.</li>
              <li>• <strong>Выдылиха и Сухая Каменка</strong> — кремнёвые мастерские бассейна Северского Донца.</li>
              <li>• <strong>Салтово-Маяцкая культура</strong> — катакомбные могильники и городища алано-болгарского круга.</li>
              <li>• <strong>Царино</strong> — поселение салтовского времени на Донце.</li>
              <li>• <strong>Бахмутские и Торские солеварни</strong> — очаги ранней колонизации края XVII–XVIII веков.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-border/60 bg-card/60 p-6">
            <h3 className="display text-xl text-parchment mb-2">
              {isEn ? "Referenced Scholars" : "Исследователи региона"}
            </h3>
            <ul className="space-y-2 text-muted text-xs md:text-sm">
              <li>• <strong>А. В. Колесник</strong> — фундаментальные труды по палеолиту и кремнёвым индустриям Донбасса.</li>
              <li>• <strong>Б. А. Шрамко</strong> — исследования древностей Северского Донца и скифской эпохи.</li>
              <li>• <strong>А. Е. Матюхин</strong> — исследования верхнепалеолитических стоянок региона.</li>
              <li>• <strong>О. Кротова</strong> — позднепалеолитические охотничьи комплексы степи.</li>
              <li>• <strong>В. А. Городцов</strong> — классические раскопки бронзового века и катакомбной культуры.</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link to="/world">
            <Button size="lg" className="px-8 py-6 text-base">
              <span>{isEn ? "Begin Journey Through Time" : "Войти в путешествие сквозь века"}</span>
              <ArrowRight className="size-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
