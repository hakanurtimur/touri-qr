import Link from "next/link";
import type { ReactNode } from "react";
import { TouriQRLogo } from "../../components/brand/TouriQRLogo";
import type {
  OnboardingAction,
  OnboardingScreen,
  OnboardingState,
} from "./onboarding-machine";
import type {
  GeneratedKaleiciPlan,
  OnboardingAnswers,
} from "./onboarding-types";
import {
  BUDGET_OPTIONS,
  COMPANION_OPTIONS,
  EXPERIENCE_MODE_OPTIONS,
  EXPERIENCE_STYLE_OPTIONS,
  FOOD_OPTIONS,
  INTEREST_OPTIONS,
  NEED_OPTIONS,
  PACE_OPTIONS,
  START_OPTIONS,
  STOP_NAMES,
  TIME_OPTIONS,
  TRANSPORT_OPTIONS,
  WALKING_OPTIONS,
  type OnboardingOption,
} from "./onboarding-content";
import styles from "./onboarding.module.css";

interface OnboardingViewProps {
  state: OnboardingState;
  plan: GeneratedKaleiciPlan | null;
  onAction: (action: OnboardingAction) => void;
  onGenerate: () => void;
}

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={back ? styles.arrowBack : undefined}
      focusable="false"
      viewBox="0 0 20 20"
    >
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

function Check() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 20 20">
      <path d="m5 10 3 3 7-7" />
    </svg>
  );
}

function OptionButton<T extends string>({
  option,
  selected,
  index,
  onSelect,
  compact = false,
}: {
  option: OnboardingOption<T>;
  selected: boolean;
  index: number;
  onSelect: (value: T) => void;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      className={styles.option}
      data-selected={selected}
      data-compact={compact}
      aria-pressed={selected}
      onClick={() => onSelect(option.value)}
    >
      <span className={styles.optionIndex} aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className={styles.optionCopy}>
        <strong>{option.label}</strong>
        {option.description && <small>{option.description}</small>}
      </span>
      <span className={styles.optionCheck} aria-hidden="true">
        <Check />
      </span>
    </button>
  );
}

function OptionGrid<T extends string>({
  options,
  selected,
  onSelect,
  compact = false,
}: {
  options: readonly OnboardingOption<T>[];
  selected: readonly T[];
  onSelect: (value: T) => void;
  compact?: boolean;
}) {
  return (
    <div className={styles.optionGrid} data-compact={compact}>
      {options.map((option, index) => (
        <OptionButton
          key={option.value}
          option={option}
          selected={selected.includes(option.value)}
          index={index}
          onSelect={onSelect}
          compact={compact}
        />
      ))}
    </div>
  );
}

function QuestionGroup({
  legend,
  helper,
  children,
}: {
  legend: string;
  helper?: string;
  children: ReactNode;
}) {
  return (
    <fieldset className={styles.questionGroup}>
      <legend>{legend}</legend>
      {helper && <p className={styles.helper}>{helper}</p>}
      {children}
    </fieldset>
  );
}

function ScreenHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className={styles.screenHeader}>
      <p>{eyebrow}</p>
      <h1 data-onboarding-title tabIndex={-1}>
        {title}
      </h1>
      <span>{description}</span>
    </header>
  );
}

function WelcomeScreen() {
  return (
    <section className={styles.welcome} aria-labelledby="onboarding-welcome-title">
      <p className={styles.kicker}>Antalya · İlk canlı deneyim Kaleiçi</p>
      <h1 id="onboarding-welcome-title" data-onboarding-title tabIndex={-1}>
        Antalya’ya hoş geldin.
      </h1>
      <p>
        Zamanına, ilgi alanlarına ve gezi ritmine göre kişisel bir Kaleiçi
        deneyimi hazırlayalım.
      </p>
      <ul className={styles.welcomeProofs}>
        <li>
          <span>01</span>
          Yaklaşık 1 dakika
        </li>
        <li>
          <span>02</span>
          Hesap gerekmez
        </li>
        <li>
          <span>03</span>
          3B hikâyeli duraklar
        </li>
      </ul>
    </section>
  );
}

function ContextScreen({
  answers,
  onAction,
}: {
  answers: OnboardingAnswers;
  onAction: (action: OnboardingAction) => void;
}) {
  return (
    <>
      <ScreenHeader
        eyebrow="1 / 5 · Bugünkü planın"
        title="Antalya’yı bugün nasıl keşfediyorsun?"
        description="İki kısa seçim, rotanın süresini ve ritmini belirleyecek."
      />
      <QuestionGroup legend="Kiminle geziyorsun?">
        <OptionGrid
          options={COMPANION_OPTIONS}
          selected={answers.companion ? [answers.companion] : []}
          onSelect={(companion) =>
            onAction({ type: "SET_COMPANION", companion })
          }
        />
      </QuestionGroup>
      <QuestionGroup legend="Ne kadar zamanın var?">
        <OptionGrid
          options={TIME_OPTIONS}
          selected={answers.availableTime ? [answers.availableTime] : []}
          onSelect={(availableTime) =>
            onAction({ type: "SET_AVAILABLE_TIME", availableTime })
          }
        />
      </QuestionGroup>
    </>
  );
}

function InterestsScreen({
  answers,
  onAction,
}: {
  answers: OnboardingAnswers;
  onAction: (action: OnboardingAction) => void;
}) {
  return (
    <>
      <ScreenHeader
        eyebrow="2 / 5 · Deneyim karakteri"
        title="Nasıl bir Antalya deneyimi yaşamak istersin?"
        description="Sana benzeyen bir rota için merak ettiklerini seç."
      />
      <QuestionGroup
        legend="İlgi alanların"
        helper={`En az iki seçenek · ${answers.interests.length} seçildi`}
      >
        <OptionGrid
          options={INTEREST_OPTIONS}
          selected={answers.interests}
          onSelect={(interest) =>
            onAction({ type: "TOGGLE_INTEREST", interest })
          }
          compact
        />
      </QuestionGroup>
      <QuestionGroup legend="Deneyim nasıl hissettirsin?">
        <OptionGrid
          options={EXPERIENCE_STYLE_OPTIONS}
          selected={[answers.experienceStyle]}
          onSelect={(style) =>
            onAction({ type: "SET_EXPERIENCE_STYLE", style })
          }
          compact
        />
      </QuestionGroup>
    </>
  );
}

function MobilityScreen({
  answers,
  onAction,
}: {
  answers: OnboardingAnswers;
  onAction: (action: OnboardingAction) => void;
}) {
  return (
    <>
      <ScreenHeader
        eyebrow="3 / 5 · Tempo ve hareket"
        title="Rotanın ritmini birlikte ayarlayalım."
        description="Dengeli seçenekleri senin için önceden işaretledik."
      />
      <QuestionGroup legend="Gezi tempon">
        <OptionGrid
          options={PACE_OPTIONS}
          selected={[answers.pace]}
          onSelect={(pace) => onAction({ type: "SET_PACE", pace })}
        />
      </QuestionGroup>
      <QuestionGroup legend="Yürüyüş tercihin">
        <OptionGrid
          options={WALKING_OPTIONS}
          selected={[answers.walking]}
          onSelect={(walking) => onAction({ type: "SET_WALKING", walking })}
          compact
        />
      </QuestionGroup>
      <QuestionGroup
        legend="Kaleiçi’ne nasıl ulaşalım?"
        helper="Süre ve yaklaşık maliyeti rotaya ekleyeceğiz."
      >
        <OptionGrid
          options={TRANSPORT_OPTIONS}
          selected={[answers.transport]}
          onSelect={(transport) =>
            onAction({ type: "SET_TRANSPORT", transport })
          }
          compact
        />
      </QuestionGroup>
    </>
  );
}

function PersonalScreen({
  answers,
  onAction,
}: {
  answers: OnboardingAnswers;
  onAction: (action: OnboardingAction) => void;
}) {
  const foodEnabled = answers.interests.includes("local-food");

  return (
    <>
      <ScreenHeader
        eyebrow="4 / 5 · Kişisel ihtiyaçlar"
        title="Rotayı sana daha uygun hâle getirelim."
        description="Bu tercihler yalnızca bugünkü planını kişiselleştirmek için kullanılır."
      />
      <QuestionGroup legend="Bilmemiz gereken bir şey var mı?">
        <OptionGrid
          options={NEED_OPTIONS}
          selected={answers.needs}
          onSelect={(need) => onAction({ type: "TOGGLE_NEED", need })}
          compact
        />
      </QuestionGroup>
      <QuestionGroup legend="Kişi başı bütçe tercihin">
        <OptionGrid
          options={BUDGET_OPTIONS}
          selected={[answers.budget]}
          onSelect={(budget) => onAction({ type: "SET_BUDGET", budget })}
          compact
        />
        {answers.budget === "custom" && (
          <label className={styles.textField}>
            <span>Günlük bütçe</span>
            <span className={styles.currencyField}>
              <input
                type="number"
                min="1"
                inputMode="numeric"
                value={answers.customBudget}
                onChange={(event) =>
                  onAction({
                    type: "SET_CUSTOM_BUDGET",
                    value: event.currentTarget.value,
                  })
                }
              />
              <em>TL</em>
            </span>
          </label>
        )}
      </QuestionGroup>
      {foodEnabled && (
        <QuestionGroup
          legend="Yemek tercihin"
          helper="Yerel lezzet önerilerini buna göre filtreleyeceğiz."
        >
          <OptionGrid
            options={FOOD_OPTIONS}
            selected={answers.foodPreferences}
            onSelect={(food) => onAction({ type: "TOGGLE_FOOD", food })}
            compact
          />
          <label className={styles.textField}>
            <span>Alerji veya özellikle istemediğin bir şey var mı?</span>
            <input
              type="text"
              value={answers.foodNote}
              placeholder="İsteğe bağlı"
              onChange={(event) =>
                onAction({
                  type: "SET_FOOD_NOTE",
                  value: event.currentTarget.value,
                })
              }
            />
          </label>
        </QuestionGroup>
      )}
    </>
  );
}

function StartScreen({
  answers,
  onAction,
}: {
  answers: OnboardingAnswers;
  onAction: (action: OnboardingAction) => void;
}) {
  return (
    <>
      <ScreenHeader
        eyebrow="5 / 5 · Başlangıç ve dönüş"
        title="Rotan nereden başlasın?"
        description="QR’ın ait olduğu oteli senin için başlangıç noktası yaptık."
      />
      <div className={styles.hotelCard}>
        <p>TouriQR Demo Hotel</p>
        <strong>Antalya · Misafir deneyimi noktası</strong>
        <span>Otel konumu QR bağlantısından otomatik geldi.</span>
      </div>
      <QuestionGroup legend="Başlangıç noktası">
        <OptionGrid
          options={START_OPTIONS}
          selected={[answers.startPoint]}
          onSelect={(startPoint) =>
            onAction({ type: "SET_START_POINT", startPoint })
          }
        />
        {answers.startPoint === "custom" && (
          <label className={styles.textField}>
            <span>Başlangıç konumunu yaz</span>
            <input
              type="text"
              value={answers.customStart}
              placeholder="Örn. Cumhuriyet Meydanı"
              onChange={(event) =>
                onAction({
                  type: "SET_CUSTOM_START",
                  value: event.currentTarget.value,
                })
              }
            />
          </label>
        )}
      </QuestionGroup>
      <label className={styles.returnToggle}>
        <input
          type="checkbox"
          checked={answers.returnToHotel}
          onChange={(event) =>
            onAction({
              type: "SET_RETURN_TO_HOTEL",
              value: event.currentTarget.checked,
            })
          }
        />
        <span className={styles.toggleMark} aria-hidden="true">
          <Check />
        </span>
        <span>
          <strong>Rotayı otelde bitir</strong>
          <small>Rota sonuna dönüş seçeneğini de ekle.</small>
        </span>
      </label>
      <QuestionGroup
        legend="Deneyimini nasıl açmak istersin?"
        helper="Hafif rota, sınırlı veriyle veya cihazın üç boyutlu görüntüyü desteklemediği durumlarda daha rahat çalışır."
      >
        <OptionGrid
          options={EXPERIENCE_MODE_OPTIONS}
          selected={[answers.experienceMode]}
          onSelect={(experienceMode) =>
            onAction({ type: "SET_EXPERIENCE_MODE", experienceMode })
          }
        />
      </QuestionGroup>
    </>
  );
}

function ValidationMessage({ screen }: { screen: OnboardingScreen }) {
  const messages: Partial<Record<OnboardingScreen, string>> = {
    1: "Devam etmek için gezi arkadaşını ve zamanını seç.",
    2: "Devam etmek için en az iki ilgi alanı seç.",
    4: "Özel bütçe seçtiysen geçerli bir tutar gir.",
    5: "Başlangıç için en az iki karakterlik bir konum yaz.",
  };

  return (
    <p className={styles.validation} role="alert">
      {messages[screen] ?? "Seçimlerini kontrol edip yeniden dene."}
    </p>
  );
}

function QuestionScreen({
  state,
  onAction,
}: {
  state: OnboardingState;
  onAction: (action: OnboardingAction) => void;
}) {
  switch (state.screen) {
    case 0:
      return <WelcomeScreen />;
    case 1:
      return <ContextScreen answers={state.answers} onAction={onAction} />;
    case 2:
      return <InterestsScreen answers={state.answers} onAction={onAction} />;
    case 3:
      return <MobilityScreen answers={state.answers} onAction={onAction} />;
    case 4:
      return <PersonalScreen answers={state.answers} onAction={onAction} />;
    case 5:
      return <StartScreen answers={state.answers} onAction={onAction} />;
  }
}

function GeneratingScreen() {
  return (
    <section className={styles.generating} role="status" aria-live="polite">
      <p>TouriQR AI rota simülasyonu</p>
      <div className={styles.generatingMark} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <h1 data-onboarding-title tabIndex={-1}>
        Rotan hazırlanıyor.
      </h1>
      <ol>
        <li>
          <Check />
          Tercihlerin eşleştiriliyor
        </li>
        <li>
          <Check />
          Uygun duraklar seçiliyor
        </li>
        <li>
          <Check />
          Seçtiğin deneyim biçimine göre hazırlanıyor
        </li>
      </ol>
    </section>
  );
}

function ResultScreen({
  plan,
  answers,
}: {
  plan: GeneratedKaleiciPlan;
  answers: OnboardingAnswers;
}) {
  const startLabel =
    answers.startPoint === "hotel"
      ? "TouriQR Demo Hotel"
      : answers.customStart.trim();
  const routeContext = [
    ...answers.interests.map(
      (interest) =>
        INTEREST_OPTIONS.find((option) => option.value === interest)?.label ??
        interest,
    ),
    {
      economic: "Ekonomik bütçe",
      balanced: "Dengeli bütçe",
      premium: "Konforlu bütçe",
      custom: "Dengeli bütçe",
    }[answers.budget],
    answers.experienceMode === "simple" ? "Hafif rota" : "3B sürükleyici",
  ];

  return (
    <section className={styles.result} aria-labelledby="onboarding-result-title">
      <div className={styles.resultStatus}>
        <Check />
        Kişisel rotan hazır
      </div>
      <h1 id="onboarding-result-title" data-onboarding-title tabIndex={-1}>
        {plan.title}
      </h1>
      <p className={styles.resultReason}>{plan.reason}</p>
      <div className={styles.routeContext}>
        <strong>Rotayı etkileyen tercihler</strong>
        <span>{routeContext.join(" · ")}</span>
      </div>
      <dl className={styles.resultMeta}>
        <div>
          <dt>Süre</dt>
          <dd>{plan.duration}</dd>
        </div>
        <div>
          <dt>Durak</dt>
          <dd>{plan.stopIds.length}</dd>
        </div>
        <div>
          <dt>Tempo</dt>
          <dd>{plan.effort}</dd>
        </div>
      </dl>
      <div className={styles.routePreview}>
        <div className={styles.routeOrigin}>
          <span>Başlangıç</span>
          <strong>{startLabel}</strong>
        </div>
        <ol aria-label="Kişisel Kaleiçi rotası">
          {plan.stopIds.map((stopId, index) => (
            <li key={stopId}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <strong>{STOP_NAMES[stopId]}</strong>
                {index === 0 && <small>İlk 3B hikâye</small>}
              </div>
            </li>
          ))}
        </ol>
        {answers.returnToHotel && (
          <div className={styles.routeReturn}>
            <Check />
            Otele dönüş plana eklendi
          </div>
        )}
      </div>
      <Link className={styles.resultAction} href={plan.experienceHref}>
        <span>İlk durağı aç</span>
        <Arrow />
      </Link>
      <p className={styles.resultNote}>
        İlk durak: Hadrian Kapısı · 3B deneyim tarayıcıda açılır.
      </p>
    </section>
  );
}

function Progress({ screen }: { screen: OnboardingScreen }) {
  if (screen === 0) {
    return null;
  }

  const progress = (screen / 5) * 100;

  return (
    <div
      className={styles.progress}
      role="progressbar"
      aria-label="Onboarding ilerlemesi"
      aria-valuemin={1}
      aria-valuemax={5}
      aria-valuenow={screen}
    >
      <span>
        Adım {screen} / 5
      </span>
      <div aria-hidden="true">
        <i style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
    </div>
  );
}

export function OnboardingView({
  state,
  plan,
  onAction,
  onGenerate,
}: OnboardingViewProps) {
  const questionsVisible = state.phase === "questions";

  return (
    <main className={styles.shell} data-onboarding-phase={state.phase}>
      <aside className={styles.brandRail} aria-label="Otel deneyimi bilgisi">
        <Link href="/" className={styles.wordmark} aria-label="TouriQR ana sayfa">
          <TouriQRLogo surface="light" compact />
        </Link>
        <div className={styles.railStatement}>
          <p>Hotel Edition · Antalya</p>
          <h2>Misafirin şehri, kendi ritminde.</h2>
        </div>
        <div className={styles.railHotel}>
          <span>Deneyim noktası</span>
          <strong>TouriQR Demo Hotel</strong>
          <small>QR · Lobi</small>
        </div>
        <div className={styles.railFigure} aria-hidden="true">
          <span>01</span>
          <i />
          <i />
          <i />
        </div>
        <p className={styles.railFoot}>
          İlk canlı bölge
          <strong>Kaleiçi · 6 modellenmiş durak</strong>
        </p>
      </aside>

      <section className={styles.experience}>
        <header className={styles.mobileHeader}>
          <Link href="/" aria-label="TouriQR ana sayfa">
            <TouriQRLogo surface="light" compact />
          </Link>
          <span>TouriQR Demo Hotel</span>
        </header>

        {questionsVisible && <Progress screen={state.screen} />}

        <div
          className={styles.screen}
          data-screen={state.screen}
          data-direction={state.direction}
        >
          {questionsVisible && (
            <QuestionScreen state={state} onAction={onAction} />
          )}
          {state.phase === "generating" && <GeneratingScreen />}
          {state.phase === "result" && plan && (
            <ResultScreen plan={plan} answers={state.answers} />
          )}
        </div>

        {questionsVisible && (
          <footer className={styles.actions}>
            {state.validationVisible && (
              <ValidationMessage screen={state.screen} />
            )}
            <div>
              {state.screen > 0 && (
                <button
                  type="button"
                  className={styles.backAction}
                  onClick={() => onAction({ type: "BACK" })}
                >
                  <Arrow back />
                  Geri
                </button>
              )}
              {state.screen < 5 ? (
                <button
                  type="button"
                  className={styles.primaryAction}
                  onClick={() => onAction({ type: "NEXT" })}
                >
                  <span>{state.screen === 0 ? "Başlayalım" : "Devam et"}</span>
                  <Arrow />
                </button>
              ) : (
                <button
                  type="button"
                  className={styles.primaryAction}
                  onClick={onGenerate}
                >
                  <span>Kişisel rotamı oluştur</span>
                  <Arrow />
                </button>
              )}
            </div>
          </footer>
        )}
      </section>
    </main>
  );
}
