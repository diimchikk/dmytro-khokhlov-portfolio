import type { Locale, LocalizedText } from "./portfolio";

export interface EngineeringCase {
  id: string;
  title: LocalizedText;
  product: string;
  company: string;
  role: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  responsibilities: LocalizedText[];
  challenges: LocalizedText[];
  providers: string[];
  visualization: "payment-flow";
}

export const engineeringCases: EngineeringCase[] = [
  {
    id: "transactional-ledger",
    title: {
      en: "Transactional Ledger & Payment Orchestration",
      uk: "Транзакційний ledger та оркестрація платежів",
    },
    product: "ApeDex",
    company: "Digwex",
    role: {
      en: "Backend engineering",
      uk: "Backend-розробка",
    },
    summary: {
      en: "One payment path across six providers, with a transactional ledger as the source of truth for user balances.",
      uk: "Єдиний платіжний потік для шести провайдерів із транзакційним ledger як джерелом істини для балансів.",
    },
    problem: {
      en: "Deposits and withdrawals arrived through providers with different APIs, webhook payloads, statuses, and integration rules. Balance changes still needed to follow one consistent and safe process.",
      uk: "Депозити й виведення проходили через провайдерів із різними API, webhook-повідомленнями, статусами та правилами інтеграції. Зміни балансу мали відбуватися за єдиним і безпечним процесом.",
    },
    solution: {
      en: "Provider adapters translate external events into a common format. The orchestrator verifies and coordinates payment workflows, while the transactional ledger atomically records status changes, balance changes, and ledger entries.",
      uk: "Адаптери провайдерів перетворюють зовнішні події на спільний формат. Оркестратор перевіряє події та керує платіжними процесами, а транзакційний ledger атомарно зберігає статуси, зміни балансу й записи ledger.",
    },
    responsibilities: [
      {
        en: "Built provider-specific adapters that normalize APIs, responses, statuses, and webhooks.",
        uk: "Реалізував окремі адаптери, що нормалізують API, відповіді, статуси та webhooks провайдерів.",
      },
      {
        en: "Implemented orchestration for provider communication, signature verification, event normalization, deposits, and withdrawals.",
        uk: "Реалізував оркестрацію взаємодії з провайдерами, перевірки підписів, нормалізації подій, депозитів і виведень.",
      },
      {
        en: "Kept balance changes and their ledger records inside one transactional settlement path.",
        uk: "Звів зміни балансу та відповідні записи до одного транзакційного процесу розрахунку.",
      },
    ],
    challenges: [
      {
        en: "Idempotency prevents a repeated webhook from creating a second credit or debit.",
        uk: "Ідемпотентність не дозволяє повторному webhook створити друге зарахування чи списання.",
      },
      {
        en: "Fiat on-ramp confirmations are acknowledged asynchronously; credit waits until the crypto deposit is confirmed and correlated by txHash.",
        uk: "Підтвердження fiat on-ramp обробляються асинхронно; зарахування чекає на підтвердження криптодепозиту та зіставлення за txHash.",
      },
      {
        en: "Withdrawals verify OTP and reserve funds before payout processing, then ignore duplicate payout events.",
        uk: "Перед виплатою withdrawal перевіряє OTP і резервує кошти, а повторні події виплати ігноруються.",
      },
    ],
    providers: ["Fireblocks", "CCPayment", "PayControl", "Skinify", "Meld", "Mesh"],
    visualization: "payment-flow",
  },
];

export function getCaseCopy<T extends LocalizedText>(value: T, locale: Locale): string {
  return value[locale];
}
