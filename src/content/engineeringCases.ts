import type { LocalizedText } from "./portfolio";

export type EngineeringVisualization = "payment-flow" | "partner-events" | "trade-execution" | "map-discovery";

export interface EngineeringCase {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  capabilities: LocalizedText[];
  evidence: LocalizedText;
  visualization: EngineeringVisualization;
}

export const engineeringCases: EngineeringCase[] = [
  {
    id: "transactional-ledger",
    title: {
      en: "Money movement, with a ledger that holds",
      uk: "Рух коштів із надійним ledger",
    },
    summary: {
      en: "Normalize different payment events, verify what arrived, and commit the ledger entry with the balance change as one transaction.",
      uk: "Нормалізувати різні платіжні події, перевірити їх і зафіксувати запис ledger разом зі зміною балансу в одній транзакції.",
    },
    capabilities: [
      { en: "Normalize provider events", uk: "Нормалізація подій провайдерів" },
      { en: "Verify webhook signatures", uk: "Перевірка підписів webhook" },
      { en: "Commit ledger and balance atomically", uk: "Атомарне оновлення ledger і балансу" },
      { en: "Reject duplicate deliveries", uk: "Захист від повторної доставки" },
    ],
    evidence: {
      en: "One event. One ledger entry. One balance change.",
      uk: "Одна подія. Один запис ledger. Одна зміна балансу.",
    },
    visualization: "payment-flow",
  },
  {
    id: "tenant-event-pipeline",
    title: {
      en: "Events that stay in their tenant",
      uk: "Події залишаються у своєму tenant",
    },
    summary: {
      en: "At-least-once delivery makes repeats normal. Scope each claim to its tenant, batch the writes, and acknowledge only after storage succeeds.",
      uk: "Доставка щонайменше один раз робить повтори звичним випадком. Обмежити claim конкретним tenant, групувати записи й підтверджувати подію після успішного збереження.",
    },
    capabilities: [
      { en: "Validate tenant against the message subject", uk: "Звіряти tenant із subject повідомлення" },
      { en: "Claim tenant and transaction ID atomically", uk: "Атомарно резервувати tenant та ID транзакції" },
      { en: "Batch analytics writes", uk: "Групувати записи аналітики" },
      { en: "Release claims and retry failed writes", uk: "Звільняти claim і повторювати невдалий запис" },
    ],
    evidence: {
      en: "Up to 1,000 events per batch · 2-second buffer flush",
      uk: "До 1 000 подій у пакеті · злив буфера кожні 2 секунди",
    },
    visualization: "partner-events",
  },
  {
    id: "trade-execution",
    title: {
      en: "Trade execution with a defined fallback",
      uk: "Виконання угод із передбаченим fallback",
    },
    summary: {
      en: "Try the protected transaction path first. When it fails, a configured fallback can submit the same signed transaction through regular RPC.",
      uk: "Спершу використати захищений шлях транзакції. Якщо він не спрацьовує, налаштований fallback може надіслати ту саму підписану транзакцію через звичайний RPC.",
    },
    capabilities: [
      { en: "Submit signed transactions as protected bundles", uk: "Надсилати підписані транзакції захищеними пакетами" },
      { en: "Switch to regular RPC when configured", uk: "За налаштуванням переходити на звичайний RPC" },
      { en: "Return a signature or a structured error", uk: "Повертати підпис або структуровану помилку" },
      { en: "Keep fallback visible to the caller", uk: "Повідомляти виклику про використаний fallback" },
    ],
    evidence: {
      en: "Order execution time reduced by about 30%",
      uk: "Час виконання ордерів скоротився приблизно на 30%",
    },
    visualization: "trade-execution",
  },
  {
    id: "map-discovery",
    title: {
      en: "Discovery that starts broad, then gets personal",
      uk: "Пошук від загальної карти до конкретного профілю",
    },
    summary: {
      en: "Keep a city view compact, expand a selected cluster to its bounds, then focus the map on one profile and open its preview.",
      uk: "Тримати огляд міста компактним, наближати межі вибраного кластера, а потім зосередити карту на профілі й відкрити його попередній перегляд.",
    },
    capabilities: [
      { en: "Refresh compact map metadata", uk: "Оновлювати компактні дані карти" },
      { en: "Cluster nearby markers", uk: "Групувати близькі маркери" },
      { en: "Fit the map to a selected cluster", uk: "Підлаштовувати карту під вибраний кластер" },
      { en: "Open a focused profile preview", uk: "Відкривати попередній перегляд профілю" },
    ],
    evidence: {
      en: "Map metadata refreshes every 5 minutes",
      uk: "Метадані карти оновлюються кожні 5 хвилин",
    },
    visualization: "map-discovery",
  },
];
