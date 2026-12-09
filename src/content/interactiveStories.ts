import type { LocalizedText } from "./portfolio";

export interface TraceFact {
  label: LocalizedText;
  value: LocalizedText;
}

export interface TraceStep {
  nodeIndex: number;
  label: LocalizedText;
  detail: LocalizedText;
  status: "processing" | "accepted" | "waiting" | "ignored";
  facts: TraceFact[];
}

export interface TraceScenario {
  id: string;
  title: LocalizedText;
  nodes: LocalizedText[];
  steps: TraceStep[];
}

export interface TraceStory {
  id: "partner-events" | "trade-execution";
  title: LocalizedText;
  description: LocalizedText;
  scenarios: TraceScenario[];
}

export const traceStories: TraceStory[] = [
  {
    id: "partner-events",
    title: { en: "Partner event pipeline", uk: "Потік партнерських подій" },
    description: {
      en: "Tenant-scoped claims make delivery retries safe.",
      uk: "Claim у межах tenant робить повторну доставку безпечною.",
    },
    scenarios: [
      {
        id: "persist-event",
        title: { en: "Persist once", uk: "Зберегти один раз" },
        nodes: [
          { en: "Message stream", uk: "Потік повідомлень" },
          { en: "Tenant check", uk: "Перевірка tenant" },
          { en: "Redis claim", uk: "Claim у Redis" },
          { en: "Batch buffer", uk: "Буфер пакета" },
          { en: "Analytics store", uk: "Сховище аналітики" },
          { en: "Acknowledge", uk: "Підтвердження" },
        ],
        steps: [
          {
            nodeIndex: 0,
            label: { en: "Transaction event received", uk: "Отримано подію транзакції" },
            detail: { en: "The durable stream delivers a tenant-scoped transaction message.", uk: "Стійкий потік доставляє повідомлення транзакції з tenant-контекстом." },
            status: "processing",
            facts: [
              { label: { en: "SUBJECT", uk: "SUBJECT" }, value: { en: "events.tenant.*.transaction", uk: "events.tenant.*.transaction" } },
              { label: { en: "DELIVERY", uk: "ДОСТАВКА" }, value: { en: "At least once", uk: "Щонайменше один раз" } },
            ],
          },
          {
            nodeIndex: 1,
            label: { en: "Tenant boundary verified", uk: "Межу tenant перевірено" },
            detail: { en: "The tenant in the payload must match the tenant encoded in the authorized subject.", uk: "Tenant у payload має збігатися з tenant в авторизованому subject." },
            status: "accepted",
            facts: [
              { label: { en: "SUBJECT TENANT", uk: "TENANT У SUBJECT" }, value: { en: "tenant-42", uk: "tenant-42" } },
              { label: { en: "PAYLOAD TENANT", uk: "TENANT У PAYLOAD" }, value: { en: "tenant-42 · match", uk: "tenant-42 · збіг" } },
            ],
          },
          {
            nodeIndex: 2,
            label: { en: "Transaction claim acquired", uk: "Claim транзакції отримано" },
            detail: { en: "An atomic Redis NX claim is keyed by tenant and transaction ID.", uk: "Атомарний Redis claim із NX використовує tenant та ID транзакції." },
            status: "accepted",
            facts: [
              { label: { en: "CLAIM KEY", uk: "КЛЮЧ CLAIM" }, value: { en: "tenant-42 : tx-7081", uk: "tenant-42 : tx-7081" } },
              { label: { en: "STATE", uk: "СТАН" }, value: { en: "processing", uk: "processing" } },
            ],
          },
          {
            nodeIndex: 3,
            label: { en: "Event enters the batch buffer", uk: "Подію додано до буфера пакета" },
            detail: { en: "Rows accumulate until the batch reaches its limit or the flush interval fires.", uk: "Рядки накопичуються до межі пакета або наступного зливу буфера." },
            status: "waiting",
            facts: [
              { label: { en: "BUFFER", uk: "БУФЕР" }, value: { en: "1 / 1,000 events", uk: "1 / 1 000 подій" } },
              { label: { en: "FLUSH", uk: "ЗЛИВ" }, value: { en: "On limit or after 2 seconds", uk: "За лімітом або через 2 секунди" } },
            ],
          },
          {
            nodeIndex: 4,
            label: { en: "Batch write succeeds", uk: "Пакет успішно записано" },
            detail: { en: "The transaction row is stored before the claim moves from processing to done.", uk: "Рядок транзакції зберігається до зміни стану claim із processing на done." },
            status: "accepted",
            facts: [
              { label: { en: "ROW", uk: "РЯДОК" }, value: { en: "Stored", uk: "Збережено" } },
              { label: { en: "CLAIM", uk: "CLAIM" }, value: { en: "done", uk: "done" } },
            ],
          },
          {
            nodeIndex: 5,
            label: { en: "Message acknowledged", uk: "Повідомлення підтверджено" },
            detail: { en: "The stream receives an ACK only after the durable write and dedup confirmation.", uk: "Потік отримує ACK лише після запису даних і підтвердження дедуплікації." },
            status: "accepted",
            facts: [
              { label: { en: "ACK", uk: "ACK" }, value: { en: "Sent after write", uk: "Після запису" } },
              { label: { en: "RESULT", uk: "РЕЗУЛЬТАТ" }, value: { en: "One stored transaction", uk: "Одну транзакцію збережено" } },
            ],
          },
        ],
      },
      {
        id: "duplicate-event",
        title: { en: "Redelivery is skipped", uk: "Повторну доставку пропущено" },
        nodes: [
          { en: "Redelivery", uk: "Повторна доставка" },
          { en: "Tenant check", uk: "Перевірка tenant" },
          { en: "Redis claim", uk: "Claim у Redis" },
          { en: "Writer", uk: "Запис" },
          { en: "Acknowledge", uk: "Підтвердження" },
        ],
        steps: [
          {
            nodeIndex: 0,
            label: { en: "The same transaction is delivered again", uk: "Ту саму транзакцію доставлено повторно" },
            detail: { en: "At-least-once delivery can hand the same transaction identity to a worker again.", uk: "Доставка щонайменше один раз може знову передати worker той самий ID транзакції." },
            status: "processing",
            facts: [
              { label: { en: "TENANT", uk: "TENANT" }, value: { en: "tenant-42", uk: "tenant-42" } },
              { label: { en: "TRANSACTION", uk: "ТРАНЗАКЦІЯ" }, value: { en: "tx-7081 · repeated", uk: "tx-7081 · повтор" } },
            ],
          },
          {
            nodeIndex: 1,
            label: { en: "Tenant boundary passes again", uk: "Межу tenant перевірено повторно" },
            detail: { en: "The subject and payload still agree on the tenant scope.", uk: "Subject і payload знову збігаються за tenant-контекстом." },
            status: "accepted",
            facts: [
              { label: { en: "SCOPE", uk: "КОНТЕКСТ" }, value: { en: "tenant-42 · verified", uk: "tenant-42 · перевірено" } },
              { label: { en: "TRANSACTION", uk: "ТРАНЗАКЦІЯ" }, value: { en: "tx-7081", uk: "tx-7081" } },
            ],
          },
          {
            nodeIndex: 2,
            label: { en: "Claim is already done", uk: "Claim уже має стан done" },
            detail: { en: "The tenant and transaction key resolves to done, so this is not a new write.", uk: "Ключ tenant і транзакції має стан done, тому новий запис не потрібен." },
            status: "ignored",
            facts: [
              { label: { en: "CLAIM", uk: "CLAIM" }, value: { en: "done", uk: "done" } },
              { label: { en: "ACTION", uk: "ДІЯ" }, value: { en: "Skip persistence", uk: "Пропустити запис" } },
            ],
          },
          {
            nodeIndex: 3,
            label: { en: "No second insert", uk: "Другого запису немає" },
            detail: { en: "The writer short-circuits the duplicate before it reaches the batch buffer.", uk: "Запис пропускає дублікат до потрапляння в буфер пакета." },
            status: "ignored",
            facts: [
              { label: { en: "STORED ROWS", uk: "ЗБЕРЕЖЕНІ РЯДКИ" }, value: { en: "1", uk: "1" } },
              { label: { en: "NEW ROW", uk: "НОВИЙ РЯДОК" }, value: { en: "None", uk: "Немає" } },
            ],
          },
          {
            nodeIndex: 4,
            label: { en: "Duplicate acknowledged", uk: "Дублікат підтверджено" },
            detail: { en: "The duplicate is acknowledged without inserting the transaction again.", uk: "Дублікат підтверджено без повторного запису транзакції." },
            status: "ignored",
            facts: [
              { label: { en: "ACK", uk: "ACK" }, value: { en: "Sent", uk: "Надіслано" } },
              { label: { en: "FINAL ROW COUNT", uk: "ПІДСУМОК РЯДКІВ" }, value: { en: "Still 1", uk: "Так само 1" } },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "trade-execution",
    title: { en: "Signed transaction route", uk: "Маршрут підписаної транзакції" },
    description: {
      en: "Try protected submission, then follow the configured fallback path.",
      uk: "Спершу захищене надсилання, далі — налаштований шлях резервування.",
    },
    scenarios: [
      {
        id: "bundle-success",
        title: { en: "Bundle accepted", uk: "Пакет прийнято" },
        nodes: [
          { en: "Signed transaction", uk: "Підписана транзакція" },
          { en: "Protected relay", uk: "Захищений relay" },
          { en: "Bundle result", uk: "Результат пакета" },
          { en: "Caller", uk: "Виклик" },
        ],
        steps: [
          {
            nodeIndex: 0,
            label: { en: "Signed transaction decoded", uk: "Підписану транзакцію декодовано" },
            detail: { en: "The base64 transaction is deserialized before submission.", uk: "Base64-транзакцію десеріалізовано перед надсиланням." },
            status: "processing",
            facts: [
              { label: { en: "INPUT", uk: "ВХІД" }, value: { en: "Signed transaction", uk: "Підписана транзакція" } },
              { label: { en: "ROUTE", uk: "МАРШРУТ" }, value: { en: "Protected bundle", uk: "Захищений пакет" } },
            ],
          },
          {
            nodeIndex: 1,
            label: { en: "Bundle submission succeeds", uk: "Пакет успішно надіслано" },
            detail: { en: "The protected path returns a bundle ID without an error.", uk: "Захищений шлях повертає ID пакета без помилки." },
            status: "accepted",
            facts: [
              { label: { en: "BUNDLE ID", uk: "ID ПАКЕТА" }, value: { en: "bundle-…", uk: "bundle-…" } },
              { label: { en: "ERROR", uk: "ПОМИЛКА" }, value: { en: "None", uk: "Немає" } },
            ],
          },
          {
            nodeIndex: 2,
            label: { en: "Bundle result returned", uk: "Результат пакета повернуто" },
            detail: { en: "The result carries the transaction signature and bundle ID.", uk: "Результат містить підпис транзакції та ID пакета." },
            status: "accepted",
            facts: [
              { label: { en: "SIGNATURE", uk: "ПІДПИС" }, value: { en: "Returned", uk: "Повернуто" } },
              { label: { en: "FALLBACK USED", uk: "FALLBACK ВИКОРИСТАНО" }, value: { en: "No", uk: "Ні" } },
            ],
          },
          {
            nodeIndex: 3,
            label: { en: "Caller receives the result", uk: "Виклик отримує результат" },
            detail: { en: "The service returns the bundle signature and identifier to the caller.", uk: "Сервіс повертає виклику підпис та ідентифікатор пакета." },
            status: "accepted",
            facts: [
              { label: { en: "RESULT", uk: "РЕЗУЛЬТАТ" }, value: { en: "Signature + bundle ID", uk: "Підпис + ID пакета" } },
              { label: { en: "NEXT", uk: "ДАЛІ" }, value: { en: "Caller handles outcome", uk: "Виклик обробляє результат" } },
            ],
          },
        ],
      },
      {
        id: "bundle-fallback",
        title: { en: "Bundle error → RPC fallback", uk: "Помилка пакета → fallback на RPC" },
        nodes: [
          { en: "Signed transaction", uk: "Підписана транзакція" },
          { en: "Protected relay", uk: "Захищений relay" },
          { en: "Fallback setting", uk: "Налаштування fallback" },
          { en: "Regular RPC", uk: "Звичайний RPC" },
          { en: "Caller", uk: "Виклик" },
        ],
        steps: [
          {
            nodeIndex: 0,
            label: { en: "Signed transaction decoded", uk: "Підписану транзакцію декодовано" },
            detail: { en: "The original signed transaction is ready for either route.", uk: "Початкова підписана транзакція готова для обох маршрутів." },
            status: "processing",
            facts: [
              { label: { en: "INPUT", uk: "ВХІД" }, value: { en: "Signed transaction", uk: "Підписана транзакція" } },
              { label: { en: "RETRY", uk: "ПОВТОР" }, value: { en: "Same payload", uk: "Ті самі дані" } },
            ],
          },
          {
            nodeIndex: 1,
            label: { en: "Protected submission returns an error", uk: "Захищене надсилання повертає помилку" },
            detail: { en: "The bundle result contains an error, so the service checks its fallback setting.", uk: "Результат пакета містить помилку, тож сервіс перевіряє налаштування fallback." },
            status: "waiting",
            facts: [
              { label: { en: "BUNDLE", uk: "ПАКЕТ" }, value: { en: "Error returned", uk: "Повернуто помилку" } },
              { label: { en: "NEXT", uk: "ДАЛІ" }, value: { en: "Read configuration", uk: "Перевірити конфігурацію" } },
            ],
          },
          {
            nodeIndex: 2,
            label: { en: "Automatic fallback is enabled", uk: "Автоматичний fallback увімкнено" },
            detail: { en: "The user's auto-fallback setting allows submission through regular RPC.", uk: "Налаштування користувача дозволяє надсилання через звичайний RPC як fallback." },
            status: "accepted",
            facts: [
              { label: { en: "AUTO FALLBACK", uk: "AUTO FALLBACK" }, value: { en: "true", uk: "true" } },
              { label: { en: "TRANSACTION", uk: "ТРАНЗАКЦІЯ" }, value: { en: "Unchanged", uk: "Без змін" } },
            ],
          },
          {
            nodeIndex: 3,
            label: { en: "Regular RPC confirms the transaction", uk: "Звичайний RPC підтверджує транзакцію" },
            detail: { en: "The same signed transaction is sent through the regular send-and-confirm path.", uk: "Ту саму підписану транзакцію надіслано стандартним шляхом надсилання й підтвердження." },
            status: "accepted",
            facts: [
              { label: { en: "RPC", uk: "RPC" }, value: { en: "send + confirm", uk: "надсилання + підтвердження" } },
              { label: { en: "SIGNATURE", uk: "ПІДПИС" }, value: { en: "Returned", uk: "Повернуто" } },
            ],
          },
          {
            nodeIndex: 4,
            label: { en: "Caller sees the fallback result", uk: "Виклик бачить результат fallback" },
            detail: { en: "The result includes a signature and marks that fallback was used.", uk: "Результат містить підпис і позначку про використання fallback." },
            status: "accepted",
            facts: [
              { label: { en: "SIGNATURE", uk: "ПІДПИС" }, value: { en: "Returned", uk: "Повернуто" } },
              { label: { en: "FALLBACK USED", uk: "FALLBACK ВИКОРИСТАНО" }, value: { en: "Yes", uk: "Так" } },
            ],
          },
        ],
      },
    ],
  },
];
