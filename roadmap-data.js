window.PMSE_ROADMAP = {
  title: 'Product-Minded Systems Engineer Roadmap',
  subtitle: 'От Go Backend Dev к инженеру, который с помощью ИИ закрывает историю под ключ (2026–2031)',
  lead:
    'Карта навыков на 5 лет вперёд для бэкенд-инженера, который берёт на себя полный цикл доставки фичи: от продуктового смысла, контрактов и БД до фронтенда, верификации (вместо ручного QA), безопасности, AI-компонентов и стабильности в продакшене.',

  courseExtensions: [
    {
      courseId: 'ux-ui-design-mastery',
      done: true,
      title: 'UX/UI Design Mastery (+3 урока — добавлены в Модуль 11 ✓)',
      why:
        'Курс уже закрывал Product Discovery, JTBD, интервью («Спроси маму»), CJM, B2B-интерфейсы, AI UX и метрики HEART/воронки (ур. 05–09, 34–38, 41–42). Добавили Модуль 11 из 3 плотных уроков — отдельный курс по PM теперь не нужен.',
      lessonIds: [
        '49-unit-economics-and-product-pnl',
        '50-prioritization-and-scope-cutting',
        '51-ab-testing-statistical-traps'
      ],
      addLessons: [
        '49. Юнит-экономика и P&L продукта: LTV, CAC, маржинальность и цена фичи',
        '50. Приоритизация и резка скоупа: RICE vs Cost of Delay и MVP в 3× дешевле ТЗ',
        '51. Статистические ловушки экспериментов: peeking, SRM, MDE, CUPED и почему A/B-тесты врут'
      ]
    },
    {
      courseId: 'system-design-mastery',
      done: true,
      title: 'System Design Mastery (+3 урока — добавлены в Модуль 06 ✓)',
      why:
        'В курсе уже были макроархитектура, AI-Native инфраструктура (ур. 39–42), аварии, resilience, DR и RFC/Staff Review (ур. 43–46). Три новых урока закрывают контракты API, техдолг и Staff-переговоры без отдельного курса «Soft Skills».',
      lessonIds: [
        '47-api-contracts-and-idempotency',
        '48-tech-debt-and-legacy-migration',
        '49-architectural-negotiations-and-adr'
      ],
      addLessons: [
        '47. Контракты API на масштабе: REST vs gRPC/Protobuf vs GraphQL, идемпотентность и Webhooks',
        '48. Управление техдолгом и миграция legacy: Strangler Fig, риски и язык бизнеса',
        '49. Архитектурные переговоры: влияние без власти, работа со стейкхолдерами и ADR'
      ]
    },
    {
      courseId: 'english-grammar-mastery',
      done: true,
      title: 'English Grammar Mastery (+2 урока — добавлены в Модуль 08 ✓)',
      why:
        'Курс уже включал регистры «от кофейни до RFC» (ур. 40), hedging на код-ревью (ур. 38) и топ-25 ловушек (ур. 41). Два новых урока закрывают техсобеседования и рабочую переписку инженера без отдельного курса Tech English.',
      lessonIds: [
        '45-tech-interviews-and-system-design-english',
        '46-engineering-writing-pr-rfc-incidents'
      ],
      addLessons: [
        '45. Английский на техсобеседованиях и System Design: рассуждаем вслух без ступора',
        '46. Рабочая переписка инженера: PR-ревью, RFC, постмортемы и чёткие апдейты в Slack'
      ]
    }
  ],

  plannedCourses: [
    {
      id: 'verification-testing-mastery',
      code: 'QA',
      priority: 'P1 · Ближайший',
      title: 'Verification, Testing & Quality Engineering',
      subtitle: 'Как заменить ручной QA с помощью ИИ и не уронить прод',
      lessonsEstimate: '~36 уроков',
      accent: '#059669',
      why:
        'Прямо отвечает на вашу цель «закрывать историю под ключ без отдельного QA»: тест-дизайн, интеграционные тесты с реальными БД/Kafka (Testcontainers), контрактные тесты, Playwright E2E без флейков, нагрузка, хаос и независимая верификация ИИ-сгенерированного кода.'
    },
    {
      id: 'frontend-for-backend-mastery',
      code: 'FE',
      priority: 'P1 · Ближайший',
      title: 'Frontend Architecture for Backend & AI Engineers',
      subtitle: 'Архитектура браузера, стейт, сеть и ревью ИИ-фронта без зубрёжки фреймворков',
      lessonsEstimate: '~36 уроков',
      accent: '#EA580C',
      why:
        'Закрывает вторую половину цели «заменить фронт с ИИ»: не синтаксис React/Vue, а места, где ИИ реально ломает клиент — гонки запросов, серверный кэш, оптимистичные обновления, типобезопасные контракты, рендеринг, производительность и клиентская безопасность.'
    },
    {
      id: 'ai-engineering-agents-mastery',
      code: 'AI',
      priority: 'P1 · Ближайший',
      title: 'AI Engineering & Agentic Systems Mastery',
      subtitle: 'Production LLM, Evals, RAG с ACL и Spec-Driven разработка с агентами',
      lessonsEstimate: '~40 уроков',
      accent: '#9333EA',
      why:
        'Не дублирует инференс из System Design (ур. 39–42) и HNSW из Databases (ур. 38–39): фокус на прикладных LLM-системах (structured outputs, tool calling, eval-driven development, стоимость/латентность, безопасность агентов) и на инженерном управлении кодинг-агентами.'
    },
    {
      id: 'go-production-architecture-mastery',
      code: 'GO',
      priority: 'P2 · Усиление ядра',
      title: 'Go Production, Concurrency & Service Architecture',
      subtitle: 'Runtime Go (GMP, GC, pprof) + архитектура сервисов (DDD, модульный монолит, рефакторинг)',
      lessonsEstimate: '~40 уроков',
      accent: '#0284C7',
      why:
        'Объединяет две близкие темы в один мощный курс для Go-разработчика: внутренности рантайма и конкурентности Go + проектирование кода внутри сервисов (границы доменов, тестируемость, контракты, устойчивый рефакторинг).'
    },
    {
      id: 'linux-k8s-sre-mastery',
      code: 'SR',
      priority: 'P2 · Надёжность прода',
      title: 'Linux, Networking, Kubernetes & SRE Observability',
      subtitle: 'От ядра Linux, TCP/TLS и Docker/K8s до OpenTelemetry, SLO и диагностики инцидентов',
      lessonsEstimate: '~42 урока',
      accent: '#475569',
      why:
        'Когда один инженер с агентами деплоит в 3–5× чаще, главным узким местом становится прод. Курс даёт практический контроль над сетями, контейнерами, K8s, телеметрией и расследованием деградаций.'
    },
    {
      id: 'appsec-crypto-mastery',
      code: 'SC',
      priority: 'P3 · Защитный ров',
      title: 'AppSec & Applied Cryptography for Full-Stack & AI',
      subtitle: 'Криптография, OAuth2/OIDC/ACL, OWASP Web/API/LLM и Threat Modeling ИИ-кода',
      lessonsEstimate: '~34 урока',
      accent: '#DC2626',
      why:
        'ИИ ускоряет генерацию не только фич, но и тихих уязвимостей (IDOR, SSRF, утечки данных через RAG/инструменты). Инженер, который умеет делать threat modeling и ловить дыры на ревью, незаменим.'
    }
  ],

  stages: [
    {
      id: 'stage-0',
      code: '00',
      title: 'Фундамент мышления: CS, железо, эволюция IT и рабочий английский',
      horizon: 'База · навсегда',
      summary:
        'То, что не устаревает при смене фреймворков и моделей ИИ: понимание, как работают память, сети, алгоритмы, почему появились современные технологии и как свободно читать первоисточники и писать RFC на английском.',
      nodes: [
        {
          id: 'cs-algorithms',
          title: 'Модель памяти, структуры данных и сложность (Go)',
          status: 'ready',
          priority: 'must',
          summary:
            'Оценка сложности O(N), кэш-локальность CPU, хеш-таблицы, деревья, графы, потоковые и вероятностные структуры — чтобы отличать нормальный алгоритм от скрытого O(N²), который нагенерил ИИ.',
          aiSplit: {
            delegateToAi: 'Написание рутинного кода обходов, сортировок, конвертаций и базовых структур.',
            ownYourself: 'Выбор асимптотики под ограничения N, проверка скрытых аллокаций, граничных случаев и инвариантов.'
          },
          courseLinks: [
            {
              courseId: 'algorithms-mastery',
              label: 'Алгоритмы и структуры данных (весь трек, ур. 01–42)',
              lessonIds: [
                '01-ram-model-and-big-o',
                '02-arrays-and-amortized-analysis',
                '06-hash-tables-and-collision-defense',
                '18-bst-and-balanced-trees',
                '23-graph-representations-bfs-dfs',
                '39-randomized-and-streaming-algorithms'
              ]
            }
          ]
        },
        {
          id: 'it-mental-models',
          title: 'Причинно-следственная карта IT: от CPU и UNIX до облаков и GPU',
          status: 'ready',
          priority: 'growth',
          summary:
            'Понимание, какую именно боль решало каждое поколение технологий (кэши, TCP/IP, SQL, Nginx, Kafka, Docker/K8s, CUDA/LLM), чтобы не вестись на хайп и видеть циклы индустрии.',
          aiSplit: {
            delegateToAi: 'Сбор исторических справок и сравнительных таблиц по новым инструментам.',
            ownYourself: 'Инженерная интуиция: отличать реальный технологический сдвиг от переупакованного старого решения.'
          },
          courseLinks: [
            {
              courseId: 'it-history-mastery',
              label: 'История современного IT (ключевые вехи)',
              lessonIds: [
                '02-memory-wall-and-cpu-cache',
                '08-tcp-ip-and-dns',
                '18-c10k-apache-to-nginx',
                '22-async-queues-and-kafka',
                '31-linux-namespaces-and-docker',
                '43-llm-era-rag-agents-and-inference',
                '44-recurring-cycles-of-it'
              ]
            }
          ]
        },
        {
          id: 'working-english',
          title: 'Рабочий английский C1: документация, RFC, код-ревью и интервью',
          status: 'ready',
          priority: 'must',
          summary:
            'Вся передовая документация, статьи по ИИ и международный рынок — на английском. В курсе закрыты и грамматика A1–C1, и прикладная практика техсобеседований, PR-ревью, RFC и постмортемов.',
          aiSplit: {
            delegateToAi: 'Быстрая полировка черновика письма, проверка тона и формулировок в длинных RFC.',
            ownYourself: 'Свободное чтение первоисточников без перевода, живое участие в созвонах и прохождение интервью.'
          },
          courseLinks: [
            {
              courseId: 'english-grammar-mastery',
              label: 'English Grammar Mastery (база + техсобеседования и рабочее письмо)',
              lessonIds: [
                '10-tense-aspect-matrix',
                '38-ellipsis-substitution-and-hedging',
                '40-register-spoken-vs-written',
                '41-russian-interference-top-traps',
                '44-self-editing-and-mastery-system',
                '45-tech-interviews-and-system-design-english',
                '46-engineering-writing-pr-rfc-incidents'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'stage-1',
      code: '01',
      title: 'Ядро бэкенда: Go Runtime, конкурентность и архитектура сервиса',
      horizon: '0–12 мес · твой базовый стек',
      summary:
        'Глубокий уровень в основном языке и архитектуре кода внутри сервисов: ИИ пишет хендлеры за секунды, а ты отвечаешь за отсутствие гонок, утечек памяти, кривых границ и ломающихся контрактов.',
      nodes: [
        {
          id: 'go-runtime-concurrency',
          title: 'Go изнутри: GMP-планировщик, GC, Memory Model, каналы и pprof',
          status: 'soon',
          priority: 'must',
          summary:
            'Как Go реально исполняет горутины, почему escape analysis выкидывает переменные в кучу, как ловить утечки горутин и блокировки, профилировать CPU/heap/mutex через pprof и trace и делать graceful shutdown.',
          aiSplit: {
            delegateToAi: 'Генерация воркер-пулов, бойлерплейт-клиентов, мапперов, бенчмарк-заготовок.',
            ownYourself: 'Диагностика race conditions, дедлоков, аллокаций под нагрузкой и анализ flamegraph в проде.'
          },
          plannedCourseId: 'go-production-architecture-mastery'
        },
        {
          id: 'service-architecture-ddd',
          title: 'Архитектура кода: модульный монолит, DDD без карго-культа и рефакторинг',
          status: 'soon',
          priority: 'growth',
          summary:
            'Где проводить границы доменов и пакетов, как не разнести код ИИ-агентами в нечитаемую кашу, когда модульный монолит лучше микросервисов и как безопасно распиливать legacy.',
          aiSplit: {
            delegateToAi: 'Механический рефакторинг по плану, перенос модулей, генерация адаптеров и тестов.',
            ownYourself: 'Выбор границ контекстов, доменные инварианты и контроль сложности кодовой базы.'
          },
          plannedCourseId: 'go-production-architecture-mastery',
          courseLinks: [
            {
              courseId: 'it-history-mastery',
              label: 'Контекст: монолиты vs микросервисы',
              lessonIds: ['33-monolith-soa-microservices']
            }
          ]
        },
        {
          id: 'api-contracts-idempotency',
          title: 'Контракты API (REST / gRPC / Protobuf), эволюция схем и идемпотентность',
          status: 'ready',
          priority: 'must',
          summary:
            'Строгие контракты — главный «предохранитель», когда бэк и фронт генерируются с помощью ИИ. Обратная совместимость, идемпотентные ключи, пагинация, коды ошибок, webhooks и rate limiting.',
          aiSplit: {
            delegateToAi: 'Генерация OpenAPI/Protobuf-спецификаций, клиентских SDK, серверных заглушек и валидаторов.',
            ownYourself: 'Проектирование устойчивых контрактов, политики идемпотентности и защита от ломающих изменений.'
          },
          courseLinks: [
            {
              courseId: 'system-design-mastery',
              label: 'System Design · Контракты API, идемпотентность и Rate Limiter',
              lessonIds: ['19-rate-limiter', '38-design-payment-system', '47-api-contracts-and-idempotency']
            }
          ]
        }
      ]
    },
    {
      id: 'stage-2',
      code: '02',
      title: 'Данные и распределённые системы (главный инженерный ров)',
      horizon: '0–12 мес · уже полностью закрыто курсами',
      summary:
        'Самый дорогой актив бэкенд-инженера: хранение данных, транзакции, выбор БД без маркетинга, очереди, кэши и проектирование отказоустойчивых систем. Обе ветки уже полностью готовы в Mastery Hub.',
      nodes: [
        {
          id: 'db-internals-oltp',
          title: 'Физика хранения, транзакции, PostgreSQL vs MySQL и масштабирование OLTP',
          status: 'ready',
          priority: 'must',
          summary:
            'RUM-гипотеза, B+Tree vs LSM, WAL/ARIES, MVCC в куче против Undo Log, Write Skew/изоляция, настройка Autovacuum, индексы и EXPLAIN ANALYZE, SQLite/Turso, облачный SQL и пулинг соединений.',
          aiSplit: {
            delegateToAi: 'Черновики SQL-запросов, миграций, генерация тестовых фикстур и базовый разбор EXPLAIN.',
            ownYourself: 'Выбор индексов под реальный трафик, уровни изоляции для денег/остатков, борьба с bloat и блокировками.'
          },
          courseLinks: [
            {
              courseId: 'databases-mastery',
              label: 'Современные БД · М01–М02 (ур. 01–13)',
              lessonIds: [
                '01-rum-and-storage-physics',
                '02-btree-and-page-layout',
                '05-mvcc-vs-undo-log',
                '06-isolation-anomalies-and-locks',
                '07-postgresql-architecture-and-vacuum',
                '08-postgresql-indexes-and-planner',
                '10-postgres-vs-mysql-duel',
                '13-oltp-scaling-read-replicas-sharding'
              ]
            }
          ]
        },
        {
          id: 'db-polyglot-duels',
          title: 'Современный ландшафт БД: NewSQL, Valkey/Scylla, ClickHouse/DuckDB, Search, TSDB, Vector',
          status: 'ready',
          priority: 'must',
          summary:
            'Честный выбор конкурентов в каждом классе, «Just Use Postgres» против зоопарка баз, CDC/Debezium и Outbox, zero-downtime миграции и бенчмаркинг без самообмана.',
          aiSplit: {
            delegateToAi: 'Конфиги Debezium, Docker Compose для стендов, шаблоны запросов ClickHouse/Elastic/Qdrant.',
            ownYourself: 'Архитектурный выбор хранилища, расчёт TCO, склейка консистентности между базами и план переезда.'
          },
          courseLinks: [
            {
              courseId: 'databases-mastery',
              label: 'Современные БД · М03–М08 (ур. 14–44)',
              lessonIds: [
                '15-cockroachdb-vs-yugabytedb',
                '19-redis-vs-valkey-dragonfly-memcached',
                '21-cassandra-vs-scylladb',
                '25-mongodb-vs-postgres-jsonb',
                '29-clickhouse-internals-mergetree',
                '32-clickhouse-vs-starrocks-doris',
                '35-elastic-opensearch-meili-paradedb',
                '39-pgvector-vs-qdrant-milvus-pinecone',
                '40-just-use-postgres-vs-polyglot',
                '41-cdc-debezium-and-outbox',
                '42-zero-downtime-migrations',
                '44-database-selection-case-studies'
              ]
            }
          ]
        },
        {
          id: 'distributed-system-design',
          title: 'System Design уровня Staff+: блоки, очереди, кэши, кейсы и отказоустойчивость',
          status: 'ready',
          priority: 'must',
          summary:
            'CAP/PACELC, расчёты на салфетке, репликация, консенсус, DNS/LB/CDN/Kafka/кэши/планировщики, 14 классических систем (от платежей и Uber до Google Docs) и паттерны живучести.',
          aiSplit: {
            delegateToAi: 'Отрисовка диаграмм, подсчёт черновых таблиц, генерация типовых конфигураций ретраев и очередей.',
            ownYourself: 'Поиск точек отказа, каскадных деградаций, защита от двойных списаний и выбор простого решения вместо переусложнённого.'
          },
          courseLinks: [
            {
              courseId: 'system-design-mastery',
              label: 'System Design Mastery (ур. 01–38, 43–45)',
              lessonIds: [
                '01-system-design-mindset',
                '03-non-functional-requirements',
                '04-back-of-the-envelope-math',
                '08-transactions-isolation',
                '16-distributed-cache',
                '17-distributed-messaging-queue',
                '37-design-ticketmaster',
                '38-design-payment-system',
                '43-spectacular-failures',
                '44-resilience-patterns'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'stage-3',
      code: '03',
      title: 'Фронтенд и продуктовый UX (закрываем клиентскую часть с ИИ)',
      horizon: '0–12 мес · выход в Full-Stack',
      summary:
        'Не нужно соревноваться с ИИ в вёрстке CSS и запоминании хуков. Нужно иметь сильный UX-вкус и понимать архитектуру браузера/стейта, чтобы быстро направлять агента и ловить типичные баги клиента.',
      nodes: [
        {
          id: 'ux-craft-and-states',
          title: 'UX-вкус, состояния интерфейса, сложные B2B-формы и доступность',
          status: 'ready',
          priority: 'must',
          summary:
            'Визуальная иерархия, формы и валидация, обязательные состояния (Empty, Loading, Skeleton, Optimistic UI, Error), плотные B2B-таблицы, дизайн-токены, доступность (клавиатура/фокус/ARIA) и AI-паттерны UI.',
          aiSplit: {
            delegateToAi: 'Генерация разметки, стилей, компонентов, адаптива и иконок по описанию.',
            ownYourself: 'Проработка edge-состояний, понятные сценарии и тексты ошибок, проверка удобства руками.'
          },
          courseLinks: [
            {
              courseId: 'ux-ui-design-mastery',
              label: 'UX/UI Design Mastery (инженерно-критичные уроки)',
              lessonIds: [
                '02-cognitive-psychology-ux-laws',
                '03-visual-hierarchy-layout-grids',
                '12-forms-inputs-validation',
                '13-states-edge-cases-errors',
                '17-data-visualization-dashboards',
                '19-complex-b2b-enterprise-ui',
                '29-accessibility-wcag-inclusive',
                '34-ai-ux-paradigm-shift',
                '38-vibe-prototyping-code-tools'
              ]
            }
          ]
        },
        {
          id: 'browser-platform-rendering',
          title: 'Платформа браузера: DOM, Event Loop, рендеринг, сеть и Core Web Vitals',
          status: 'soon',
          priority: 'must',
          summary:
            'Как браузер парсит и рисует страницу (Reflow/Repaint), почему «тормозит таблица», бандлы, HTTP-кэширование, WebSockets/SSE, утечки памяти в SPA и диагностика через DevTools.',
          aiSplit: {
            delegateToAi: 'Сборка компонентов, типовая настройка Vite/CSS/виртуализации списков.',
            ownYourself: 'Поиск лишних ре-рендеров, сетевых водопадов, утечек подписок и проблем с загрузкой.'
          },
          plannedCourseId: 'frontend-for-backend-mastery'
        },
        {
          id: 'frontend-state-and-contracts',
          title: 'Стейт-менеджмент, серверный кэш, гонки запросов и TypeScript-контракты',
          status: 'soon',
          priority: 'must',
          summary:
            'Главное место, где ИИ-сгенерированный фронт ломается в бою: разделение server state и UI state, отмена устаревших запросов (AbortController), инвалидация кэша, оптимистичные апдейты, генерация TS-типов из OpenAPI/Protobuf.',
          aiSplit: {
            delegateToAi: 'Написание форм, хуков/composables, сторов и типизированных API-клиентов.',
            ownYourself: 'Архитектура потоков данных, консистентность кэша клиента и строгий контракт с Go-бэкендом.'
          },
          plannedCourseId: 'frontend-for-backend-mastery'
        },
        {
          id: 'frontend-auth-and-ai-review',
          title: 'Клиентская безопасность и протокол ревью ИИ-сгенерированного фронтенда',
          status: 'soon',
          priority: 'growth',
          summary:
            'Хранение токенов (HttpOnly cookies vs localStorage), CORS/CSRF/XSS/CSP, разделение бизнес-логики и UI, чек-лист быстрой приёмки PR фронтенда, написанного агентом.',
          aiSplit: {
            delegateToAi: 'Первичная сборка экранов, подключение auth-клиента и фиксы по списку замечаний.',
            ownYourself: 'Аудит безопасности auth-потока, контроль доступа на уровне бэка и чистоты архитектуры клиента.'
          },
          plannedCourseId: 'frontend-for-backend-mastery'
        }
      ]
    },
    {
      id: 'stage-4',
      code: '04',
      title: 'Verification Engineering («новый QA» — заменяем ручное тестирование)',
      horizon: '0–12 мес · критично для работы под ключ',
      summary:
        'Главная ловушка разработки с ИИ — агент пишет тесты, которые подгоняются под его собственный баг. Чтобы закрывать роль QA надёжно, нужно проектировать независимый контур верификации.',
      nodes: [
        {
          id: 'test-design-and-strategy',
          title: 'Тест-дизайн и риск-ориентированная стратегия: что проверять, а что нет',
          status: 'soon',
          priority: 'must',
          summary:
            'Классы эквивалентности, граничные значения, таблицы переходов состояний, матрица бизнес-рисков: как за 10 минут выписать 12 сценариев, которые ловят 90% дорогих багов.',
          aiSplit: {
            delegateToAi: 'Генерация тест-матриц, табличных кейсов и мок-данных по заданным правилам.',
            ownYourself: 'Определение критических бизнес-инвариантов (деньги, права, статусы) и выбор глубины проверок.'
          },
          plannedCourseId: 'verification-testing-mastery'
        },
        {
          id: 'backend-integration-contract-tests',
          title: 'Интеграционные и контрактные тесты: реальные БД, Kafka, Testcontainers',
          status: 'soon',
          priority: 'must',
          summary:
            'Почему 100% unit-тестов на моках не ловят баги SQL, сериализации и гонок; функциональные тесты Go с реальным Postgres/Redis/Kafka, проверка конкурентности (`-race`) и контрактное тестирование API.',
          aiSplit: {
            delegateToAi: 'Написание фикстур, тест-хелперов, сценариев и ассертов по готовому контракту.',
            ownYourself: 'Проектирование герметчного тестового стенда, проверка реальных транзакций и несовместимости контрактов.'
          },
          plannedCourseId: 'verification-testing-mastery'
        },
        {
          id: 'e2e-playwright-and-visual',
          title: 'Сквозные E2E-тесты (Playwright): критические пути без флейков',
          status: 'soon',
          priority: 'must',
          summary:
            'Автоматизация пользовательских историй в браузере (логин, чекаут, формы, фильтры), стабильные локаторы, изоляция данных, борьба с flaky-тестами, трассировка падений и прогон в CI.',
          aiSplit: {
            delegateToAi: 'Генерация Page Objects и Playwright-спеков по пользовательским сценариям.',
            ownYourself: 'Выбор минимального набора E2E-путей, детерминированность тестовых данных и гигиена CI.'
          },
          plannedCourseId: 'verification-testing-mastery'
        },
        {
          id: 'verifying-ai-code',
          title: 'Верификация ИИ-кода: property-based, мутационные тесты и независимый аудит',
          status: 'soon',
          priority: 'moat',
          summary:
            'Паттерн «автор отдельно, верификатор отдельно»: как ловить галлюцинации edge cases, тестировать свойства (fuzzing / property-based) и проверять, что тесты реально падают при поломке кода.',
          aiSplit: {
            delegateToAi: 'Запуск второго агента-аудитора на поиск дыр, фаззинг входов и генерация негативных кейсов.',
            ownYourself: 'Финальный инженерный вердикт, проверка соответствия исходным требованиям, а не коду.'
          },
          plannedCourseId: 'verification-testing-mastery'
        }
      ]
    },
    {
      id: 'stage-5',
      code: '05',
      title: 'Продакшен, Linux, сети, SRE и безопасность (AppSec)',
      horizon: '1–2 года · зона высокой ответственности',
      summary:
        'Высокая скорость доставки фич без контроля продакшена и безопасности превращается в конвейер аварий. Эти навыки отделяют «кодера с ChatGPT» от инженера уровня Staff.',
      nodes: [
        {
          id: 'linux-networking-containers',
          title: 'Linux, ядро, сети (TCP/TLS/DNS/HTTP3) и устройство контейнеров',
          status: 'partial',
          priority: 'growth',
          summary:
            'Виртуальная память, page cache, epoll, namespaces/cgroups, TCP congestion control, TLS 1.3, DNS и базовый eBPF — фундамент для расследования странных тормозов сети и CPU.',
          aiSplit: {
            delegateToAi: 'Синтаксис флагов tcpdump/ss/perf/iptables, написание Dockerfile и скриптов диагностики.',
            ownYourself: 'Построение гипотезы по симптомам (CPU vs I/O vs сеть vs лимиты cgroups) и чтение метрик.'
          },
          courseLinks: [
            {
              courseId: 'it-history-mastery',
              label: 'База: ОС, TCP/IP, TLS и Docker',
              lessonIds: ['03-birth-of-operating-systems', '08-tcp-ip-and-dns', '10-cryptography-tls-and-trust', '31-linux-namespaces-and-docker']
            },
            {
              courseId: 'system-design-mastery',
              label: 'Сети на масштабе: DNS, LB, CDN',
              lessonIds: ['10-dns', '11-load-balancers', '13-cdn']
            }
          ],
          plannedCourseId: 'linux-k8s-sre-mastery'
        },
        {
          id: 'k8s-observability-sre',
          title: 'Kubernetes, CI/CD, OpenTelemetry, SLI/SLO и управление инцидентами',
          status: 'partial',
          priority: 'must',
          summary:
            'Устройство K8s (pods, probes, limits, HPA, graceful shutdown), метрики/логи/трейсы (OpenTelemetry), SLI/SLO и Error Budgets, canary/feature flags, быстрые откаты и постмортемы.',
          aiSplit: {
            delegateToAi: 'Манифесты K8s/Helm, дашборды Grafana, шаблоны алертов, черновики постмортемов.',
            ownYourself: 'Дизайн наблюдаемости новой фичи до релиза, расследование инцидентов и управление риском выкатки.'
          },
          courseLinks: [
            {
              courseId: 'system-design-mastery',
              label: 'База: мониторинг, логи, живучесть и DR',
              lessonIds: ['15-distributed-monitoring', '22-distributed-logging', '43-spectacular-failures', '44-resilience-patterns', '45-multi-region-dr']
            },
            {
              courseId: 'databases-mastery',
              label: 'Наблюдаемость на TSDB/логах (Victoria/ClickHouse)',
              lessonIds: ['36-timeseries-compression-and-cardinality', '37-timescaledb-victoriametrics-clickhouse']
            }
          ],
          plannedCourseId: 'linux-k8s-sre-mastery'
        },
        {
          id: 'appsec-auth-threat-modeling',
          title: 'AppSec, криптография, AuthN/AuthZ (OAuth2/OIDC/ACL) и Threat Modeling',
          status: 'soon',
          priority: 'must',
          summary:
            'Прикладная криптография, ловушки JWT и сессий, OAuth2/PKCE, модель прав доступа (RBAC/ABAC/ReBAC), OWASP Web/API Top 10 (IDOR, SSRF, SQLi, XSS), безопасность секретов и аудит ИИ-кода.',
          aiSplit: {
            delegateToAi: 'Автоматический первичный скан PR на известные паттерны уязвимостей и устаревшие пакеты.',
            ownYourself: 'Threat modeling (STRIDE), проверка границ авторизации и бизнес-логических дыр.'
          },
          plannedCourseId: 'appsec-crypto-mastery'
        }
      ]
    },
    {
      id: 'stage-6',
      code: '06',
      title: 'AI Engineering и Spec-Driven Agentic Development',
      horizon: '0–24 мес · главный мультипликатор',
      summary:
        'Два взаимосвязанных навыка эпохи 2026–2031: умение встраивать LLM в продукты надёжно и предсказуемо + умение системно управлять кодинг-агентами для кратного ускорения собственной работы.',
      nodes: [
        {
          id: 'llm-infra-and-vectors',
          title: 'Фундамент LLM-инфраструктуры и векторного поиска (HNSW, DiskANN, RAG)',
          status: 'ready',
          priority: 'growth',
          summary:
            'Как работают KV-кэш, Continuous Batching и PagedAttention, устройство ANN-индексов (IVF, HNSW, DiskANN), квантизация, гибридный поиск и выбор между pgvector и Qdrant/Milvus.',
          aiSplit: {
            delegateToAi: 'Скрипты индексации эмбеддингов, подбор базовых параметров HNSW и шаблоны пайплайнов.',
            ownYourself: 'Архитектура RAG с учётом прав доступа (ACL), свежести документов и расчёта памяти/цены.'
          },
          courseLinks: [
            {
              courseId: 'system-design-mastery',
              label: 'System Design · AI-Native (ур. 39–42)',
              lessonIds: ['39-vector-db-and-rag', '40-llm-serving-infra', '41-design-chatgpt', '42-design-ai-code-assistant']
            },
            {
              courseId: 'databases-mastery',
              label: 'Databases · Векторные БД (ур. 38–39)',
              lessonIds: ['38-vector-indexes-hnsw-ivf-diskann', '39-pgvector-vs-qdrant-milvus-pinecone']
            }
          ]
        },
        {
          id: 'production-llm-and-evals',
          title: 'Прикладной AI Engineering: Structured Outputs, Tool Calling, Evals и AI Security',
          status: 'soon',
          priority: 'must',
          summary:
            'Как превратить «демо с промптом» в надёжный продакшен: строгие JSON-схемы, агентные циклы с откатами, автоматические Evals (датасеты, LLM-as-a-Judge, регрессия), кэширование, контроль цены токенов и защита от prompt injection.',
          aiSplit: {
            delegateToAi: 'Генерация синтетических тест-кейсов, промпт-вариантов и первичной разметки eval-выборок.',
            ownYourself: 'Проектирование метрик качества, доменных ограничений, защиты инструментов и бюджета инференса.'
          },
          plannedCourseId: 'ai-engineering-agents-mastery',
          courseLinks: [
            {
              courseId: 'ux-ui-design-mastery',
              label: 'Смежное: Agentic UX и Human-in-the-Loop',
              lessonIds: ['35-generative-streaming-ui', '36-agentic-ux-trust-hitl']
            }
          ]
        },
        {
          id: 'spec-driven-agentic-dev',
          title: 'Spec-Driven разработка и оркестрация агентов (Skills, MCP, Rules, Review)',
          status: 'soon',
          priority: 'must',
          summary:
            'Инженерный процесс работы с агентами: точные спецификации до кода, декомпозиция на проверяемые шаги, контекст-инжиниринг репозитория (AGENTS.md, скиллы, MCP, локальные линтеры/хуки), параллельные воркеры и жёсткий аудит диффов.',
          aiSplit: {
            delegateToAi: 'Исполнение по шагам, исследование кодовой базы, генерация кода, миграций, UI и тестов.',
            ownYourself: 'Постановка однозначной спеки, контроль архитектуры и финальная ответственность за каждый коммит.'
          },
          plannedCourseId: 'ai-engineering-agents-mastery'
        }
      ]
    },
    {
      id: 'stage-7',
      code: '07',
      title: 'Продуктовое мышление, экономика и Staff+ лидерство',
      horizon: '1–5 лет · переход в высшую лигу',
      summary:
        'Когда кодинг стал товаром, главная ценность — понимание бизнеса, умение найти самое простое решение задачи пользователя и довести сложную инициативу до измеримого эффекта.',
      nodes: [
        {
          id: 'product-discovery-and-metrics',
          title: 'Product Discovery, JTBD, интервью, метрики и A/B-эксперименты',
          status: 'ready',
          priority: 'must',
          summary:
            'Как проверять гипотезу до написания кода, проводить проблемные интервью без искажений, строить воронки, Activation/Retention/HEART и оценивать эффект через A/B-тесты.',
          aiSplit: {
            delegateToAi: 'Транскрибация и первичный синтез интервью, SQL-запросы к аналитике, расчёт базовых воронок.',
            ownYourself: 'Формулировка гипотезы, общение с реальными пользователями и решение, стоит ли вообще строить фичу.'
          },
          courseLinks: [
            {
              courseId: 'ux-ui-design-mastery',
              label: 'UX/UI Design Mastery · Product Discovery и метрики',
              lessonIds: [
                '05-product-discovery-jtbd',
                '06-user-interviews-mom-test',
                '07-cjm-service-blueprints',
                '09-ai-research-synthesis',
                '41-product-metrics-heart-funnels',
                '42-ab-testing-experimentation'
              ]
            }
          ]
        },
        {
          id: 'unit-economics-and-scoping',
          title: 'Юнит-экономика (LTV/CAC/P&L), резка скоупа и статистика A/B без ошибок',
          status: 'ready',
          priority: 'growth',
          summary:
            'Связь инженерных решений с деньгами компании (стоимость инфраструктуры/AI vs маржа), умение урезать 3-месячную хотелку до 2-недельного эффекта и не обманываться на ложноположительных A/B-тестах.',
          aiSplit: {
            delegateToAi: 'Моделирование таблиц юнит-экономики и расчёт MDE / размера выборки.',
            ownYourself: 'Переговоры о скоупе с бизнесом и выбор решений с максимальным возвратом на вложенное время.'
          },
          courseLinks: [
            {
              courseId: 'ux-ui-design-mastery',
              label: 'UX/UI Design Mastery · Метрики и Модуль 11 (ур. 41–42, 49–51)',
              lessonIds: [
                '41-product-metrics-heart-funnels',
                '42-ab-testing-experimentation',
                '49-unit-economics-and-product-pnl',
                '50-prioritization-and-scope-cutting',
                '51-ab-testing-statistical-traps'
              ]
            }
          ]
        },
        {
          id: 'staff-rfc-and-influence',
          title: 'RFC / Design Docs, архитектурные ревью, защита техдолга и влияние без власти',
          status: 'ready',
          priority: 'moat',
          summary:
            'Письменная инженерная культура: короткие сильные RFC и ADR с альтернативами и exit triggers, Strangler Fig для legacy, фасилитация споров и защита инвестиций в качество на языке бизнеса.',
          aiSplit: {
            delegateToAi: 'Структурирование черновика RFC/ADR, поиск контраргументов и проверка слепых зон.',
            ownYourself: 'Выравнивание стейкхолдеров, принятие ответственности за компромиссы и доведение до результата.'
          },
          courseLinks: [
            {
              courseId: 'system-design-mastery',
              label: 'System Design · RFC, техдолг и архитектурные переговоры (ур. 46, 48–49)',
              lessonIds: [
                '46-rfc-and-staff-review',
                '48-tech-debt-and-legacy-migration',
                '49-architectural-negotiations-and-adr'
              ]
            },
            {
              courseId: 'ux-ui-design-mastery',
              label: 'UX/UI · Стейкхолдеры и Staff Leadership (ур. 44, 47)',
              lessonIds: ['44-design-critique-stakeholders', '47-staff-design-leadership']
            }
          ]
        }
      ]
    }
  ]
};

window.PMSE_LESSON_TITLES = {
  "ux-ui-design-mastery:49-unit-economics-and-product-pnl": "49. Юнит-экономика и P&L продукта: LTV, CAC, маржинальность и цена фичи",
  "ux-ui-design-mastery:50-prioritization-and-scope-cutting": "50. Приоритизация и резка скоупа: RICE vs Cost of Delay и MVP в 3× дешевле ТЗ",
  "ux-ui-design-mastery:51-ab-testing-statistical-traps": "51. Статистические ловушки экспериментов: peeking, SRM, MDE, CUPED и почему A/B-тесты врут",
  "system-design-mastery:47-api-contracts-and-idempotency": "47. Контракты API на масштабе: REST vs gRPC/Protobuf vs GraphQL, идемпотентность и Webhooks",
  "system-design-mastery:48-tech-debt-and-legacy-migration": "48. Управление техдолгом и миграция legacy: Strangler Fig, риски и язык бизнеса",
  "system-design-mastery:49-architectural-negotiations-and-adr": "49. Архитектурные переговоры: влияние без власти, работа со стейкхолдерами и ADR",
  "english-grammar-mastery:45-tech-interviews-and-system-design-english": "45. Английский на техсобеседованиях и System Design: рассуждаем вслух без ступора",
  "english-grammar-mastery:46-engineering-writing-pr-rfc-incidents": "46. Рабочая переписка инженера: PR-ревью, RFC, постмортемы и чёткие апдейты в Slack",
  "algorithms-mastery:01-ram-model-and-big-o": "01. Модель памяти, Big-O и бюджет операций",
  "algorithms-mastery:02-arrays-and-amortized-analysis": "02. Динамические массивы и амортизированный анализ",
  "algorithms-mastery:06-hash-tables-and-collision-defense": "06. Хеш-таблицы изнутри: коллизии, открытая адресация и SwissTable",
  "algorithms-mastery:18-bst-and-balanced-trees": "18. BST и балансировка: AVL, красно-чёрные и B-деревья",
  "algorithms-mastery:23-graph-representations-bfs-dfs": "23. Представление графов, BFS, DFS и поиск на сетках",
  "algorithms-mastery:39-randomized-and-streaming-algorithms": "39. Вероятностные и потоковые алгоритмы",
  "it-history-mastery:02-memory-wall-and-cpu-cache": "02. Стена памяти: зачем придумали кэши L1/L2/L3, конвейер и предсказание переходов",
  "it-history-mastery:08-tcp-ip-and-dns": "08. TCP/IP, BGP и DNS: как связали разные сети без единого хозяина",
  "it-history-mastery:18-c10k-apache-to-nginx": "18. Проблема C10K: почему Apache падал от 10 000 соединений и как появился Nginx",
  "it-history-mastery:22-async-queues-and-kafka": "22. От синхронного RPC к очередям и логу событий: зачем LinkedIn придумал Kafka",
  "it-history-mastery:31-linux-namespaces-and-docker": "31. «У меня на машине работает»: как Linux namespaces, cgroups и Docker изменили деплой",
  "it-history-mastery:43-llm-era-rag-agents-and-inference": "43. Эпоха LLM (2022–2026): новые бутылочные горлышки — KV-кэш, RAG и агентные системы",
  "it-history-mastery:44-recurring-cycles-of-it": "44. Вечные циклы IT: почему всё возвращается по спирали и как видеть следующую волну",
  "english-grammar-mastery:10-tense-aspect-matrix": "10. Матрица 3 × 4: как уложить все 12 времён в два вопроса",
  "english-grammar-mastery:38-ellipsis-substitution-and-hedging": "38. Эллипсис, короткие замены и дипломатия на код-ревью (hedging)",
  "english-grammar-mastery:40-register-spoken-vs-written": "40. От кофейни до RFC: как не написать клиенту «gonna» и коллеге «kindly»",
  "english-grammar-mastery:41-russian-interference-top-traps": "41. Топ-25 ловушек русскоязычных: от «actual problem» до «How do you call it?»",
  "english-grammar-mastery:44-self-editing-and-mastery-system": "44. Саморедактура за 3 минуты и личная система выхода на уверенный C1",
  "it-history-mastery:33-monolith-soa-microservices": "33. Маятник архитектуры: от монолитов к микросервисам и обратно к модульному монолиту",
  "system-design-mastery:19-rate-limiter": "19. Rate Limiter: алгоритмы и распределённые лимиты на миллионах RPS",
  "system-design-mastery:38-design-payment-system": "38. Проектируем платёжную систему и двойную запись (Ledger)",
  "databases-mastery:01-rum-and-storage-physics": "01. Физика диска, памяти и RUM-гипотеза: как выбирать БД без маркетинга",
  "databases-mastery:02-btree-and-page-layout": "02. B+Tree на диске: страницы, Page Split, Fillfactor и порядок ключей",
  "databases-mastery:05-mvcc-vs-undo-log": "05. MVCC в куче против Undo Log: почему UPDATE в Postgres и MySQL работают по-разному",
  "databases-mastery:06-isolation-anomalies-and-locks": "06. Уровни изоляции, Write Skew и блокировки: что БД реально гарантируют",
  "databases-mastery:07-postgresql-architecture-and-vacuum": "07. PostgreSQL изнутри: Heap, Bloat, Autovacuum, TOAST и Transaction ID Wraparound",
  "databases-mastery:08-postgresql-indexes-and-planner": "08. Индексы PostgreSQL (B-Tree, GIN, GiST, BRIN) и чтение EXPLAIN ANALYZE",
  "databases-mastery:10-postgres-vs-mysql-duel": "10. Дуэль: PostgreSQL vs MySQL в 2026 — где реально побеждает InnoDB, а где Postgres",
  "databases-mastery:13-oltp-scaling-read-replicas-sharding": "13. Масштабирование OLTP: PgBouncer/Odyssey, Read Replicas, Citus и Vitess",
  "databases-mastery:15-cockroachdb-vs-yugabytedb": "15. Дуэль: CockroachDB vs YugabyteDB — совместимость с Postgres, движки и лицензии",
  "databases-mastery:19-redis-vs-valkey-dragonfly-memcached": "19. Дуэль: Redis vs Valkey vs Dragonfly vs Memcached в 2026",
  "databases-mastery:21-cassandra-vs-scylladb": "21. Дуэль: Apache Cassandra vs ScyllaDB — JVM против C++ Seastar и shard-per-core",
  "databases-mastery:25-mongodb-vs-postgres-jsonb": "25. Дуэль: MongoDB vs PostgreSQL JSONB vs FerretDB — когда документная БД окупается",
  "databases-mastery:29-clickhouse-internals-mergetree": "29. ClickHouse изнутри: MergeTree, гранулы, сортировка, ReplacingMergeTree и мутации",
  "databases-mastery:32-clickhouse-vs-starrocks-doris": "32. Дуэль: ClickHouse vs StarRocks vs Apache Doris — джойны, мутации и real-time OLAP",
  "databases-mastery:35-elastic-opensearch-meili-paradedb": "35. Дуэль поиска: Elasticsearch vs OpenSearch vs Meilisearch/Typesense vs ParadeDB",
  "databases-mastery:39-pgvector-vs-qdrant-milvus-pinecone": "39. Дуэль векторных БД: pgvector/pgvectorscale vs Qdrant vs Milvus vs Pinecone",
  "databases-mastery:40-just-use-postgres-vs-polyglot": "40. «Just Use Postgres» против Polyglot Persistence: черта между прагматизмом и зоопарком",
  "databases-mastery:41-cdc-debezium-and-outbox": "41. Склейка нескольких БД: Transactional Outbox, CDC (Debezium / WAL) и консистентность",
  "databases-mastery:42-zero-downtime-migrations": "42. Миграции схем и переезд между БД без простоя: Expand-Contract и Dual-Write",
  "databases-mastery:44-database-selection-case-studies": "44. Финальный практикум: выбор стека БД для 6 реальных продуктов",
  "system-design-mastery:01-system-design-mindset": "01. Как устроен System Design и как мыслят Staff-инженеры",
  "system-design-mastery:03-non-functional-requirements": "03. Доступность, надёжность, консистентность: CAP, PACELC и модели согласованности",
  "system-design-mastery:04-back-of-the-envelope-math": "04. Расчёты на салфетке: QPS, память, диски, закон Литтла и хвостовые задержки",
  "system-design-mastery:08-transactions-isolation": "08. Транзакции, уровни изоляции и распределённые транзакции (2PC, Saga, Outbox)",
  "system-design-mastery:16-distributed-cache": "16. Распределённый кэш: стратегии, вытеснение, Cache Stampede и Hot Keys",
  "system-design-mastery:17-distributed-messaging-queue": "17. Распределённая очередь сообщений: RabbitMQ, SQS и Kafka изнутри",
  "system-design-mastery:37-design-ticketmaster": "37. Проектируем Ticketmaster / Flash Sales: бронирование без оверселлинга",
  "system-design-mastery:43-spectacular-failures": "43. Громкие аварии (Spectacular Failures): анатомия каскадных отказов",
  "system-design-mastery:44-resilience-patterns": "44. Паттерны живучести: Circuit Breaker, Bulkhead, Load Shedding и Cell Architecture",
  "ux-ui-design-mastery:02-cognitive-psychology-ux-laws": "02. Психология восприятия, когнитивная нагрузка и законы UX",
  "ux-ui-design-mastery:03-visual-hierarchy-layout-grids": "03. Визуальная иерархия, композиция, 8pt-сетка и ритм отступов",
  "ux-ui-design-mastery:12-forms-inputs-validation": "12. Проектирование форм, валидация, визарды и чекауты",
  "ux-ui-design-mastery:13-states-edge-cases-errors": "13. Все состояния интерфейса: Empty, Loading, Skeleton, Optimistic UI и Error",
  "ux-ui-design-mastery:17-data-visualization-dashboards": "17. Дашборды, таблицы и визуализация данных без визуального шума",
  "ux-ui-design-mastery:19-complex-b2b-enterprise-ui": "19. Сложные B2B и Enterprise-интерфейсы: плотность данных, bulk actions и шорткаты",
  "ux-ui-design-mastery:29-accessibility-wcag-inclusive": "29. Доступность (Accessibility) по-настоящему: клавиатура, фокус, ARIA и скринридеры",
  "ux-ui-design-mastery:34-ai-ux-paradigm-shift": "34. Почему чат-бокс — слабый интерфейс: от Intent-UI к AI-native паттернам",
  "ux-ui-design-mastery:38-vibe-prototyping-code-tools": "38. Прототипирование в живом коде с AI: v0, Lovable, Cursor и Claude Code",
  "it-history-mastery:03-birth-of-operating-systems": "03. Зачем придумали ОС: от перфокарт к разделению времени и виртуальной памяти",
  "it-history-mastery:10-cryptography-tls-and-trust": "10. Криптография, SSL/TLS и PKI: как научились платить картой в открытом интернете",
  "system-design-mastery:10-dns": "10. DNS: резолвинг, кэширование, Anycast и GeoDNS",
  "system-design-mastery:11-load-balancers": "11. Балансировщики нагрузки: L4 vs L7, алгоритмы и отказоустойчивость",
  "system-design-mastery:13-cdn": "13. CDN и Edge-вычисления: Pull vs Push, инвалидация и защита Origin",
  "system-design-mastery:15-distributed-monitoring": "15. Распределённый мониторинг: метрики, SLI/SLO, TSDB и алертинг",
  "system-design-mastery:22-distributed-logging": "22. Распределённое логирование и трейсинг на больших объёмах",
  "system-design-mastery:45-multi-region-dr": "45. Мультирегиональность и Disaster Recovery: Active-Active, RPO/RTO и геймдеи",
  "databases-mastery:36-timeseries-compression-and-cardinality": "36. Временные ряды и логи: Gorilla/Delta-сжатие, ретеншн и высокая кардинальность",
  "databases-mastery:37-timescaledb-victoriametrics-clickhouse": "37. Дуэль TSDB и логов: TimescaleDB vs VictoriaMetrics/VictoriaLogs vs ClickHouse vs Prometheus",
  "system-design-mastery:39-vector-db-and-rag": "39. Векторные БД, ANN-индексы (HNSW / IVF) и продакшен-RAG",
  "system-design-mastery:40-llm-serving-infra": "40. Инфраструктура инференса LLM: KV-кэш, Continuous Batching и PagedAttention",
  "system-design-mastery:41-design-chatgpt": "41. Проектируем ChatGPT: стриминг, память диалога и масштабирование",
  "system-design-mastery:42-design-ai-code-assistant": "42. Проектируем AI-ассистента для кода (уровня Copilot / Cursor)",
  "databases-mastery:38-vector-indexes-hnsw-ivf-diskann": "38. Векторный поиск изнутри: IVF, HNSW, DiskANN, квантизация и фильтрация",
  "ux-ui-design-mastery:35-generative-streaming-ui": "35. Паттерны генеративного UI: стриминг, рассуждения, итерация и контекст",
  "ux-ui-design-mastery:36-agentic-ux-trust-hitl": "36. Интерфейсы для AI-агентов: Human-in-the-Loop, калибровка доверия и Undo",
  "ux-ui-design-mastery:05-product-discovery-jtbd": "05. Product Discovery, Jobs-to-be-Done (JTBD) и Opportunity Solution Trees",
  "ux-ui-design-mastery:06-user-interviews-mom-test": "06. Глубинные интервью, «Спроси маму» и защита от искажений",
  "ux-ui-design-mastery:07-cjm-service-blueprints": "07. User Flows, CJM, Service Blueprint и поиск узких мест",
  "ux-ui-design-mastery:09-ai-research-synthesis": "09. AI в исследованиях: синтез интервью, репозитории и пределы синтетических пользователей",
  "ux-ui-design-mastery:41-product-metrics-heart-funnels": "41. Продуктовые метрики для дизайнера: HEART, воронки, Activation и Retention",
  "ux-ui-design-mastery:42-ab-testing-experimentation": "42. A/B-тесты, статистическая значимость, тепловые карты и поведенческая аналитика",
  "system-design-mastery:46-rfc-and-staff-review": "46. Как писать сильные RFC / Design Docs и проводить архитектурные ревью",
  "ux-ui-design-mastery:44-design-critique-stakeholders": "44. Дизайн-критика, аргументация решений и работа со стейкхолдерами",
  "ux-ui-design-mastery:47-staff-design-leadership": "47. Грейд Staff и Principal: дизайн-стратегия, RFC, кросс-командное влияние"
};
