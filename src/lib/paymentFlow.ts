import type { Locale } from "../content/portfolio";

export type PaymentScenarioId = "successful-deposit" | "duplicate-webhook" | "fiat-onramp" | "withdrawal";
export type PaymentNodeId = "user" | "provider" | "adapter" | "orchestrator" | "ledger" | "balance";
export type EventStatus = "processing" | "accepted" | "queued" | "waiting" | "posted" | "ignored" | "reserved";
export type LedgerKind = "credit" | "debit" | "reserve";

export interface LocalizedCopy {
  en: string;
  uk: string;
}

export interface PaymentStep {
  id: string;
  node: PaymentNodeId;
  source?: LocalizedCopy;
  label: LocalizedCopy;
  detail: LocalizedCopy;
  status: EventStatus;
  balanceDeltaCents?: number;
  reservedDeltaCents?: number;
  ledgerEntry?: {
    id: string;
    label: LocalizedCopy;
    kind: LedgerKind;
    amountCents: number;
  };
}

export interface PaymentScenario {
  id: PaymentScenarioId;
  title: LocalizedCopy;
  description: LocalizedCopy;
  eventSource: LocalizedCopy;
  initialBalanceCents: number;
  steps: PaymentStep[];
}

export interface PaymentLedgerEntry {
  id: string;
  label: string;
  kind: LedgerKind;
  amountCents: number;
}

export interface PaymentScenarioSnapshot {
  currentStep: PaymentStep;
  currentStepIndex: number;
  totalSteps: number;
  currentNode: PaymentNodeId;
  events: Array<PaymentStep & { localizedLabel: string; localizedDetail: string }>;
  ledgerEntries: PaymentLedgerEntry[];
  balanceCents: number;
  reservedCents: number;
  availableCents: number;
  isComplete: boolean;
}

export const paymentScenarios: PaymentScenario[] = [
  {
    id: "successful-deposit",
    title: { en: "Successful deposit", uk: "Успішний депозит" },
    description: { en: "A deposit request becomes one verified ledger credit.", uk: "Запит на депозит стає одним перевіреним зарахуванням у ledger." },
    eventSource: { en: "Payment provider", uk: "Платіжний провайдер" },
    initialBalanceCents: 124000,
    steps: [
      {
        id: "deposit-initiated",
        node: "user",
        source: { en: "User", uk: "Користувач" },
        label: { en: "Deposit initiated", uk: "Депозит ініційовано" },
        detail: { en: "A deposit request enters the payment workflow.", uk: "Запит на депозит надходить до платіжного процесу." },
        status: "processing",
      },
      {
        id: "deposit-received",
        node: "provider",
        label: { en: "Deposit webhook received", uk: "Отримано webhook депозиту" },
        detail: { en: "The payment provider sends a simulated deposit event.", uk: "Платіжний провайдер надсилає симульовану подію депозиту." },
        status: "processing",
      },
      {
        id: "deposit-normalized",
        node: "adapter",
        label: { en: "Provider event normalized", uk: "Подію провайдера нормалізовано" },
        detail: { en: "The adapter maps provider fields and status to the internal format.", uk: "Адаптер зіставляє поля й статус провайдера з внутрішнім форматом." },
        status: "accepted",
      },
      {
        id: "deposit-validated",
        node: "orchestrator",
        label: { en: "Signature and payment validated", uk: "Підпис і платіж перевірено" },
        detail: { en: "The orchestrator validates the event before settlement.", uk: "Оркестратор перевіряє подію перед розрахунком." },
        status: "accepted",
      },
      {
        id: "deposit-posted",
        node: "ledger",
        label: { en: "Ledger credit posted", uk: "Зарахування записано в ledger" },
        detail: { en: "A single transactional entry credits USD 24.99.", uk: "Один транзакційний запис зараховує USD 24,99." },
        status: "posted",
        balanceDeltaCents: 2499,
        ledgerEntry: {
          id: "deposit-credit",
          label: { en: "Confirmed deposit", uk: "Підтверджений депозит" },
          kind: "credit",
          amountCents: 2499,
        },
      },
      {
        id: "deposit-balance",
        node: "balance",
        label: { en: "User balance updated", uk: "Баланс користувача оновлено" },
        detail: { en: "The balance reflects the committed ledger entry.", uk: "Баланс відображає зафіксований запис ledger." },
        status: "posted",
      },
    ],
  },
  {
    id: "duplicate-webhook",
    title: { en: "Duplicate webhook", uk: "Повторний webhook" },
    description: { en: "The second delivery cannot post a second credit.", uk: "Повторна доставка не створює другого зарахування." },
    eventSource: { en: "Payment provider", uk: "Платіжний провайдер" },
    initialBalanceCents: 124000,
    steps: [
      {
        id: "deposit-initiated",
        node: "user",
        source: { en: "User", uk: "Користувач" },
        label: { en: "Deposit initiated", uk: "Депозит ініційовано" },
        detail: { en: "A deposit request enters the payment workflow.", uk: "Запит на депозит надходить до платіжного процесу." },
        status: "processing",
      },
      {
        id: "first-webhook",
        node: "provider",
        label: { en: "First webhook received", uk: "Отримано перший webhook" },
        detail: { en: "The payment provider delivers the simulated deposit event.", uk: "Платіжний провайдер доставляє симульовану подію депозиту." },
        status: "processing",
      },
      {
        id: "first-normalized",
        node: "adapter",
        label: { en: "Event normalized", uk: "Подію нормалізовано" },
        detail: { en: "The provider adapter produces the common event shape.", uk: "Адаптер провайдера формує спільний формат події." },
        status: "accepted",
      },
      {
        id: "first-validated",
        node: "orchestrator",
        label: { en: "First event accepted", uk: "Першу подію прийнято" },
        detail: { en: "Signature and payment checks pass.", uk: "Перевірки підпису й платежу пройдено." },
        status: "accepted",
      },
      {
        id: "first-credit",
        node: "ledger",
        label: { en: "One ledger credit posted", uk: "Записано одне зарахування" },
        detail: { en: "The first delivery credits USD 24.99.", uk: "Перша доставка зараховує USD 24,99." },
        status: "posted",
        balanceDeltaCents: 2499,
        ledgerEntry: {
          id: "duplicate-first-credit",
          label: { en: "First delivery", uk: "Перша доставка" },
          kind: "credit",
          amountCents: 2499,
        },
      },
      {
        id: "first-balance",
        node: "balance",
        label: { en: "Balance is USD 1,264.99", uk: "Баланс становить USD 1 264,99" },
        detail: { en: "The first delivery has settled.", uk: "Першу доставку проведено." },
        status: "posted",
      },
      {
        id: "duplicate-delivery",
        node: "provider",
        label: { en: "Same webhook delivered again", uk: "Той самий webhook доставлено повторно" },
        detail: { en: "The provider retries the same event with the same transaction identity.", uk: "Провайдер повторює ту саму подію з тим самим ідентифікатором транзакції." },
        status: "processing",
      },
      {
        id: "duplicate-detected",
        node: "orchestrator",
        label: { en: "Duplicate recognized", uk: "Дублікат розпізнано" },
        detail: { en: "The idempotency check finds the event was already settled.", uk: "Перевірка ідемпотентності знаходить уже проведену подію." },
        status: "ignored",
      },
      {
        id: "duplicate-not-posted",
        node: "ledger",
        label: { en: "No second ledger entry", uk: "Другого запису ledger немає" },
        detail: { en: "The duplicate is acknowledged without another balance mutation.", uk: "Дублікат підтверджено без повторної зміни балансу." },
        status: "ignored",
      },
      {
        id: "duplicate-balance",
        node: "balance",
        label: { en: "Balance unchanged at USD 1,264.99", uk: "Баланс не змінився: USD 1 264,99" },
        detail: { en: "One credit remains in the ledger; the duplicate adds none.", uk: "У ledger залишається одне зарахування; дублікат нічого не додає." },
        status: "ignored",
      },
    ],
  },
  {
    id: "fiat-onramp",
    title: { en: "Fiat-to-crypto on-ramp", uk: "Fiat-to-crypto on-ramp" },
    description: { en: "Fiat confirmation waits for a correlated crypto deposit.", uk: "Підтвердження fiat чекає на пов’язаний криптодепозит." },
    eventSource: { en: "Payment provider", uk: "Платіжний провайдер" },
    initialBalanceCents: 124000,
    steps: [
      {
        id: "fiat-started",
        node: "provider",
        label: { en: "Fiat payment initiated", uk: "Ініційовано fiat-платіж" },
        detail: { en: "The provider processes the simulated fiat payment.", uk: "Провайдер обробляє симульований fiat-платіж." },
        status: "processing",
      },
      {
        id: "fiat-acknowledged",
        node: "orchestrator",
        label: { en: "Fiat confirmation acknowledged", uk: "Підтвердження fiat отримано" },
        detail: { en: "The event is acknowledged and queued asynchronously; the balance is unchanged.", uk: "Подію підтверджено й поставлено в асинхронну чергу; баланс не змінюється." },
        status: "queued",
      },
      {
        id: "await-crypto",
        node: "orchestrator",
        label: { en: "Waiting for crypto deposit", uk: "Очікування криптодепозиту" },
        detail: { en: "A fiat confirmation alone does not credit the user.", uk: "Саме підтвердження fiat не зараховує кошти користувачу." },
        status: "waiting",
      },
      {
        id: "crypto-received",
        node: "provider",
        source: { en: "Crypto provider", uk: "Криптопровайдер" },
        label: { en: "Crypto deposit confirmed", uk: "Криптодепозит підтверджено" },
        detail: { en: "The crypto provider reports a confirmed on-chain deposit.", uk: "Криптопровайдер повідомляє про підтверджений on-chain депозит." },
        status: "accepted",
      },
      {
        id: "hash-correlated",
        node: "adapter",
        label: { en: "Deposit correlated by txHash", uk: "Депозит зіставлено за txHash" },
        detail: { en: "The crypto event is matched to the queued on-ramp transaction.", uk: "Криптоподію пов’язано з транзакцією on-ramp у черзі." },
        status: "accepted",
      },
      {
        id: "onramp-validated",
        node: "orchestrator",
        label: { en: "Correlated payment validated", uk: "Пов’язаний платіж перевірено" },
        detail: { en: "The orchestrator can now pass the confirmed deposit to settlement.", uk: "Тепер оркестратор може передати підтверджений депозит на розрахунок." },
        status: "accepted",
      },
      {
        id: "onramp-posted",
        node: "ledger",
        label: { en: "Crypto deposit credited", uk: "Криптодепозит зараховано" },
        detail: { en: "The ledger posts the simulated USD 120.00 credit.", uk: "Ledger записує симульоване зарахування USD 120,00." },
        status: "posted",
        balanceDeltaCents: 12000,
        ledgerEntry: {
          id: "onramp-credit",
          label: { en: "Confirmed crypto deposit", uk: "Підтверджений криптодепозит" },
          kind: "credit",
          amountCents: 12000,
        },
      },
      {
        id: "onramp-balance",
        node: "balance",
        label: { en: "User balance updated", uk: "Баланс користувача оновлено" },
        detail: { en: "Credit occurs only after crypto confirmation and txHash correlation.", uk: "Зарахування відбувається лише після підтвердження криптодепозиту та зіставлення за txHash." },
        status: "posted",
      },
    ],
  },
  {
    id: "withdrawal",
    title: { en: "Protected withdrawal", uk: "Захищене виведення" },
    description: { en: "OTP, reservation, payout, and duplicate protection.", uk: "OTP, резервування, виплата та захист від дублікатів." },
    eventSource: { en: "Payout provider", uk: "Провайдер виплат" },
    initialBalanceCents: 124000,
    steps: [
      {
        id: "withdrawal-requested",
        node: "orchestrator",
        source: { en: "User", uk: "Користувач" },
        label: { en: "Withdrawal requested", uk: "Запит на виведення створено" },
        detail: { en: "A simulated USD 180.00 withdrawal enters the workflow.", uk: "У процес надійшов симульований запит на USD 180,00." },
        status: "processing",
      },
      {
        id: "otp-verified",
        node: "orchestrator",
        source: { en: "OTP verification", uk: "Перевірка OTP" },
        label: { en: "OTP verified", uk: "OTP перевірено" },
        detail: { en: "The request is not reserved or paid before verification.", uk: "До перевірки кошти не резервуються й виплата не виконується." },
        status: "accepted",
      },
      {
        id: "funds-reserved",
        node: "ledger",
        source: { en: "Transactional ledger", uk: "Транзакційний ledger" },
        label: { en: "USD 180.00 reserved", uk: "Зарезервовано USD 180,00" },
        detail: { en: "Available funds decrease while the total balance remains unchanged.", uk: "Доступні кошти зменшуються, а загальний баланс не змінюється." },
        status: "reserved",
        reservedDeltaCents: 18000,
        ledgerEntry: {
          id: "withdrawal-reserve",
          label: { en: "Withdrawal reservation", uk: "Резерв виведення" },
          kind: "reserve",
          amountCents: 18000,
        },
      },
      {
        id: "payout-requested",
        node: "adapter",
        label: { en: "Payout sent to provider", uk: "Виплату передано провайдеру" },
        detail: { en: "The adapter sends the normalized payout request.", uk: "Адаптер надсилає нормалізований запит на виплату." },
        status: "processing",
      },
      {
        id: "payout-confirmed",
        node: "provider",
        label: { en: "Provider confirms payout", uk: "Провайдер підтверджує виплату" },
        detail: { en: "The payout provider returns a simulated confirmation.", uk: "Провайдер виплат повертає симульоване підтвердження." },
        status: "accepted",
      },
      {
        id: "payout-normalized",
        node: "orchestrator",
        label: { en: "Payout event normalized", uk: "Подію виплати нормалізовано" },
        detail: { en: "The provider result is validated before ledger settlement.", uk: "Результат провайдера перевіряється перед розрахунком у ledger." },
        status: "accepted",
      },
      {
        id: "withdrawal-settled",
        node: "ledger",
        source: { en: "Transactional ledger", uk: "Транзакційний ledger" },
        label: { en: "Withdrawal settled", uk: "Виведення проведено" },
        detail: { en: "The reserved amount is debited once from the total balance.", uk: "Зарезервовану суму списано із загального балансу один раз." },
        status: "posted",
        balanceDeltaCents: -18000,
        reservedDeltaCents: -18000,
        ledgerEntry: {
          id: "withdrawal-debit",
          label: { en: "Completed withdrawal", uk: "Завершене виведення" },
          kind: "debit",
          amountCents: 18000,
        },
      },
      {
        id: "withdrawal-balance",
        node: "balance",
        source: { en: "User balance", uk: "Баланс користувача" },
        label: { en: "Balance is USD 1,060.00", uk: "Баланс становить USD 1 060,00" },
        detail: { en: "The reservation is released into the completed debit.", uk: "Резерв переходить у завершене списання." },
        status: "posted",
      },
      {
        id: "duplicate-payout",
        node: "provider",
        label: { en: "Duplicate payout event arrives", uk: "Надходить повторна подія виплати" },
        detail: { en: "The provider retries the same completed payout event.", uk: "Провайдер повторює ту саму подію завершеної виплати." },
        status: "processing",
      },
      {
        id: "duplicate-payout-ignored",
        node: "orchestrator",
        label: { en: "Duplicate payout ignored", uk: "Повторну виплату проігноровано" },
        detail: { en: "The event cannot debit the balance a second time.", uk: "Подія не може списати кошти з балансу вдруге." },
        status: "ignored",
      },
    ],
  },
];

export const paymentNodeLabels: Record<PaymentNodeId, LocalizedCopy> = {
  user: { en: "User", uk: "Користувач" },
  provider: { en: "Provider", uk: "Провайдер" },
  adapter: { en: "Adapter", uk: "Адаптер" },
  orchestrator: { en: "Orchestrator", uk: "Оркестратор" },
  ledger: { en: "Ledger", uk: "Ledger" },
  balance: { en: "Balance", uk: "Баланс" },
};

export function getScenarioSnapshot(scenario: PaymentScenario, stepIndex: number, locale: Locale): PaymentScenarioSnapshot {
  const currentStepIndex = Math.max(0, Math.min(stepIndex, scenario.steps.length - 1));
  const visibleSteps = scenario.steps.slice(0, currentStepIndex + 1);
  const currentStep = scenario.steps[currentStepIndex];
  const balanceCents = scenario.initialBalanceCents + visibleSteps.reduce((total, step) => total + (step.balanceDeltaCents ?? 0), 0);
  const reservedCents = visibleSteps.reduce((total, step) => total + (step.reservedDeltaCents ?? 0), 0);

  return {
    currentStep,
    currentStepIndex,
    totalSteps: scenario.steps.length,
    currentNode: currentStep.node,
    events: visibleSteps.map((step) => ({
      ...step,
      localizedLabel: step.label[locale],
      localizedDetail: step.detail[locale],
    })),
    ledgerEntries: visibleSteps.flatMap((step) => step.ledgerEntry ? [{
      id: step.ledgerEntry.id,
      label: step.ledgerEntry.label[locale],
      kind: step.ledgerEntry.kind,
      amountCents: step.ledgerEntry.amountCents,
    }] : []),
    balanceCents,
    reservedCents,
    availableCents: balanceCents - reservedCents,
    isComplete: currentStepIndex === scenario.steps.length - 1,
  };
}
