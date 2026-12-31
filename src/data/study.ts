/* -------------------------------------------------------------------------- */
/*  STUDY HUB DATA                                                             */
/*  Roadmaps, study notes, and practice question banks for each certification. */
/*  q = question, o = options, a = index of correct option, e = explanation,   */
/*  t = topic tag. Content is authored for exam-objective coverage; question    */
/*  banks are expanded in batches.                                             */
/* -------------------------------------------------------------------------- */

export interface StudyQuestion {
  q: string;
  o: string[];
  a: number;
  e: string;
  t: string;
}

export interface StudyNote {
  h: string;
  points: string[];
}

export interface CertStudy {
  slug: string;
  name: string;
  issuer: string;
  level: string;
  blurb: string;
  examFormat: string;
  roadmap: string[];
  notes: StudyNote[];
  questions: StudyQuestion[];
  /** Detailed "what it is" paragraphs (from studyMeta). */
  about?: string[];
  /** "Where/how it's used" — roles, real-world value (from studyMeta). */
  usage?: string[];
  /** Path to an on-brand concept diagram (SVG) for this cert. */
  image?: string;
  /** Plain-English "explain like I'm five" points (from studyMeta2). */
  layman?: string[];
  /** Exam shortcut tricks / mnemonics (from studyMeta2). */
  tips?: string[];
  /** Gallery of diagram image paths for this cert. */
  images?: string[];
  /** Hands-on projects that cover the exam's concepts (from studyProjects). */
  projects?: CertProject[];
}

export interface ConceptDetail {
  name: string;
  detail: string;
}

export interface CertProject {
  title: string;
  goal: string;
  concepts: string[];
  approach: string[];
  stack: string[];
  relevance: string;
  /** Detailed per-concept explanations (from studyProjectDetails). */
  conceptDetails?: ConceptDetail[];
  /** Architecture / data-model description. */
  architecture?: string;
  /** Detailed implementation steps / pseudo-code. */
  steps?: string[];
  /** Measurable outcomes / deliverables. */
  outcomes?: string[];
  /** Path to a per-project architecture diagram (SVG). */
  diagram?: string;
  /** GitHub URL to the project's lab folder (README + starter notebook/code). */
  repo?: string;
}

export interface CertMeta {
  about: string[];
  usage: string[];
  image?: string;
}

export interface CertMeta2 {
  layman: string[];
  tips: string[];
}

import { shuffleOptions } from "./shuffle";
import { extraQuestions } from "./studyExtra";
import { extraQuestions2 } from "./studyExtra2";
import { extraQuestions3 } from "./studyExtra3";
import { extraQuestions4 } from "./studyExtra4";
import { extraQuestions5 } from "./studyExtra5";
import { extraQuestions6 } from "./studyExtra6";
import { extraQuestions7 } from "./studyExtra7";
import { extraQuestionsML } from "./studyExtraML";
import { extraQuestionsML2 } from "./studyExtraML2";
import { scenarioQuestions1 } from "./studyScenario1";
import { scenarioQuestions2 } from "./studyScenario2";
import { scenarioQuestions3 } from "./studyScenario3";
import { extraQuestionsSQL } from "./studyExtraSQL";
import { studyMeta } from "./studyMeta";
import { studyMeta2 } from "./studyMeta2";
import { studyProjects } from "./studyProjects";
import { studyProjectDetails } from "./studyProjectDetails";

export const studyModules: CertStudy[] = [
  /* ====================================================================== */
  {
    slug: "databricks-data-engineer-associate",
    name: "Databricks Certified Data Engineer Associate",
    issuer: "Databricks",
    level: "Associate",
    blurb:
      "Core Lakehouse engineering: building ELT pipelines with Spark SQL and Python, incremental processing with Delta Lake and Auto Loader, productionizing with Delta Live Tables and Jobs, and governance with Unity Catalog.",
    examFormat:
      "~45 multiple-choice questions · 90 minutes · passing ~70% · no penalty for wrong answers.",
    roadmap: [
      "Lakehouse fundamentals — understand the Lakehouse architecture, the difference between data lakes/warehouses, clusters (all-purpose vs job), notebooks, and Repos.",
      "Delta Lake essentials — ACID transactions, the transaction log, time travel, MERGE, OPTIMIZE, VACUUM, and managed vs external (unmanaged) tables.",
      "ELT with Spark SQL — CTAS, views vs tables vs temp views, handling nested/complex data, higher-order functions, and joins/set operations.",
      "Incremental processing — Structured Streaming basics, Auto Loader (cloudFiles), COPY INTO, and multi-hop (medallion: bronze/silver/gold) architecture.",
      "Delta Live Tables (DLT) — declarative pipelines, STREAMING LIVE TABLE vs LIVE TABLE, expectations for data quality, and pipeline modes.",
      "Production & orchestration — Databricks Jobs (tasks, dependencies, schedules, retries), Databricks SQL dashboards and alerts.",
      "Governance — Unity Catalog three-level namespace (catalog.schema.table), grants/permissions, and data object ownership.",
      "Practice: full-length timed tests until consistently 85%+; review every missed objective.",
    ],
    notes: [
      {
        h: "Delta Lake",
        points: [
          "Delta = Parquet data files + an ordered JSON transaction log (_delta_log) giving ACID guarantees.",
          "MANAGED tables: Databricks owns data + metadata; DROP deletes the data. EXTERNAL tables (LOCATION specified): DROP removes only metadata, files remain.",
          "Time travel: query old versions with VERSION AS OF / TIMESTAMP AS OF; enabled by the transaction log.",
          "OPTIMIZE compacts small files; ZORDER BY co-locates data for faster reads; VACUUM removes stale files (default 7-day retention).",
          "MERGE INTO handles upserts (insert/update/delete) in one atomic operation — the basis for CDC.",
        ],
      },
      {
        h: "Incremental ingestion",
        points: [
          "Auto Loader (spark.readStream.format('cloudFiles')) incrementally and idempotently ingests new files as they land; scales to millions of files.",
          "COPY INTO is an idempotent SQL command for incremental loads of smaller/known file sets; re-running skips already-loaded files.",
          "Medallion architecture: Bronze (raw), Silver (cleaned/conformed), Gold (aggregated/business-level).",
        ],
      },
      {
        h: "Delta Live Tables",
        points: [
          "DLT is declarative: you define the target tables and transformations; DLT manages orchestration, dependencies, and error handling.",
          "Use STREAMING LIVE TABLE for incremental/streaming sources; LIVE TABLE for tables recomputed on each run.",
          "Expectations (CONSTRAINT ... EXPECT) enforce data quality: warn, drop, or fail on violation.",
        ],
      },
      {
        h: "Unity Catalog & governance",
        points: [
          "Three-level namespace: catalog.schema.table (adds a layer above the classic schema.table).",
          "Privileges granted with GRANT/REVOKE; USAGE/USE CATALOG and USE SCHEMA are needed to traverse to objects.",
          "Managed by an account-level metastore shared across workspaces.",
        ],
      },
    ],
    questions: [
      {
        q: "What guarantees do Delta Lake tables provide that plain Parquet files do not?",
        o: ["Columnar compression", "ACID transactions", "Schema-on-read only", "Row-based storage"],
        a: 1,
        e: "Delta Lake adds an ordered transaction log on top of Parquet data files, providing ACID (atomicity, consistency, isolation, durability) transactions — concurrent reads/writes, all-or-nothing commits, and consistent snapshots. Parquet alone is just columnar files with no transactional guarantees.",
        t: "Delta Lake",
      },
      {
        q: "You drop a MANAGED Delta table. What happens to the underlying data files?",
        o: [
          "They remain in cloud storage",
          "They are deleted along with the metadata",
          "They are moved to a trash folder for 30 days",
          "Only the transaction log is removed",
        ],
        a: 1,
        e: "For a MANAGED table, Databricks owns both the metadata and the data, so DROP TABLE deletes the underlying files. For an EXTERNAL table (created with LOCATION), DROP removes only the metadata and the files remain in storage.",
        t: "Tables",
      },
      {
        q: "Which tool is designed to incrementally and idempotently ingest large numbers of new files as they arrive in cloud storage?",
        o: ["COPY INTO", "Auto Loader (cloudFiles)", "CREATE TABLE AS SELECT", "VACUUM"],
        a: 1,
        e: "Auto Loader (spark.readStream.format('cloudFiles')) is purpose-built to incrementally process new files as they land, tracking what's been ingested so it scales efficiently to millions of files. COPY INTO also does incremental loads but is better for smaller, known file sets.",
        t: "Ingestion",
      },
      {
        q: "In the medallion architecture, which layer holds raw, unprocessed ingested data?",
        o: ["Gold", "Silver", "Bronze", "Platinum"],
        a: 2,
        e: "Bronze holds raw ingested data (as-is from source). Silver holds cleaned, filtered, and conformed data. Gold holds business-level aggregates ready for analytics and reporting.",
        t: "Architecture",
      },
      {
        q: "Which command compacts many small files in a Delta table into fewer larger files?",
        o: ["VACUUM", "OPTIMIZE", "REFRESH", "ANALYZE"],
        a: 1,
        e: "OPTIMIZE compacts small files into larger ones to improve read performance. Optionally ZORDER BY co-locates related data. VACUUM is different — it permanently removes files no longer referenced by the transaction log (default 7-day retention).",
        t: "Optimization",
      },
      {
        q: "What is the correct Unity Catalog namespace to reference a table?",
        o: ["database.table", "catalog.schema.table", "workspace.database.table", "schema.catalog.table"],
        a: 1,
        e: "Unity Catalog uses a three-level namespace: catalog.schema.table. This adds the catalog layer above the traditional two-level schema.table (database.table) naming.",
        t: "Unity Catalog",
      },
      {
        q: "Which SQL operation performs an atomic upsert (insert new rows, update matching rows) in Delta Lake?",
        o: ["INSERT OVERWRITE", "MERGE INTO", "UPDATE ... JOIN", "COPY INTO"],
        a: 1,
        e: "MERGE INTO matches a source against a target on a condition and can INSERT, UPDATE, and DELETE in a single atomic transaction — the standard pattern for upserts and change-data-capture in Delta.",
        t: "Delta Lake",
      },
      {
        q: "In Delta Live Tables, what do 'expectations' provide?",
        o: [
          "Automatic cluster scaling",
          "Declarative data-quality constraints on records",
          "Version control for notebooks",
          "Cost estimates for a pipeline run",
        ],
        a: 1,
        e: "DLT expectations are data-quality constraints (CONSTRAINT ... EXPECT ...) applied to records flowing through the pipeline. Based on the policy you can warn (track), drop the violating rows, or fail the pipeline.",
        t: "Delta Live Tables",
      },
      {
        q: "Which cluster type is most appropriate for a scheduled, automated production pipeline?",
        o: ["All-purpose cluster", "Job cluster", "SQL warehouse (serverless)", "Single-node cluster"],
        a: 1,
        e: "Job clusters are created for a specific job run and terminate when it finishes — cheaper and isolated, ideal for automated production workloads. All-purpose clusters are for interactive/collaborative development.",
        t: "Compute",
      },
      {
        q: "How can you query a previous version of a Delta table?",
        o: [
          "It is not possible once overwritten",
          "Using VERSION AS OF or TIMESTAMP AS OF (time travel)",
          "By restoring a manual backup",
          "Using VACUUM with a version number",
        ],
        a: 1,
        e: "Delta time travel lets you read earlier snapshots with SELECT ... VERSION AS OF n or TIMESTAMP AS OF '...'. This is possible because the transaction log records every version. Note that VACUUM can eventually remove old files past the retention window, limiting how far back you can travel.",
        t: "Delta Lake",
      },
      {
        q: "What does COPY INTO guarantee when the same command is run twice on the same source files?",
        o: [
          "Files are loaded again, creating duplicates",
          "It is idempotent — already-loaded files are skipped",
          "The target table is overwritten",
          "It raises an error",
        ],
        a: 1,
        e: "COPY INTO is idempotent: it tracks which files have already been ingested, so re-running it skips those files and only loads new ones — preventing duplicates in incremental loads.",
        t: "Ingestion",
      },
      {
        q: "Which privilege chain is required for a user to read a table in Unity Catalog?",
        o: [
          "Only SELECT on the table",
          "USE CATALOG on the catalog, USE SCHEMA on the schema, and SELECT on the table",
          "OWNER on the workspace",
          "MODIFY on the metastore",
        ],
        a: 1,
        e: "To reach an object, a user needs traversal privileges: USE CATALOG on the parent catalog and USE SCHEMA on the parent schema, plus SELECT on the table itself. Missing a traversal grant blocks access even if SELECT is granted.",
        t: "Governance",
      },
    ],
  },
  /* ====================================================================== */
  {
    slug: "databricks-data-engineer-professional",
    name: "Databricks Certified Data Engineer Professional",
    issuer: "Databricks",
    level: "Professional",
    blurb:
      "Advanced data engineering on Databricks: complex transformations and streaming, Delta optimization and modeling (CDC/SCD, medallion), security and governance, monitoring and logging, plus testing and CI/CD deployment.",
    examFormat:
      "~60 multiple-choice questions · 120 minutes · passing ~70% · Python & SQL, deeper scenarios than the Associate.",
    roadmap: [
      "Master the Associate content first — the Professional assumes it and goes deeper.",
      "Databricks tooling — dbutils, the REST API/CLI, Databricks Asset Bundles, widgets, and multi-task job orchestration.",
      "Advanced Delta — OPTIMIZE/ZORDER, file sizing, partitioning strategy, deletion vectors, change data feed (CDF), and MERGE performance.",
      "Streaming — Structured Streaming triggers, watermarking, stateful aggregations, checkpointing, and stream-static joins.",
      "Data modeling — SCD Type 1/2, CDC pipelines with Change Data Feed, and medallion design tradeoffs.",
      "Security & governance — Unity Catalog, dynamic views, row/column-level security, and PII handling.",
      "Monitoring, testing & deployment — logging, Spark UI diagnostics, unit/integration testing of pipelines, and CI/CD.",
      "Practice deep scenario questions; focus on why one approach outperforms another.",
    ],
    notes: [
      {
        h: "Change Data Feed (CDF)",
        points: [
          "Enable with delta.enableChangeDataFeed = true (table property).",
          "Read row-level changes (insert/update_preimage/update_postimage/delete) with readChangeFeed and startingVersion/startingTimestamp.",
          "Ideal for propagating incremental changes downstream (silver→gold) without full recomputation.",
        ],
      },
      {
        h: "Slowly Changing Dimensions",
        points: [
          "SCD Type 1 overwrites the old value (no history).",
          "SCD Type 2 adds a new row per change with validity columns (e.g., start/end timestamps, is_current flag) — preserves full history.",
          "MERGE INTO implements both; Type 2 closes the prior row and inserts a new current row.",
        ],
      },
      {
        h: "Structured Streaming",
        points: [
          "Checkpointing (checkpointLocation) stores offsets + state for exactly-once processing and recovery.",
          "Watermarks (withWatermark) bound state for late data in aggregations/joins so state doesn't grow unbounded.",
          "Triggers: default (micro-batch ASAP), fixed interval (processingTime), availableNow (process all available then stop), continuous (low-latency).",
        ],
      },
      {
        h: "Security patterns",
        points: [
          "Dynamic views apply row filters/column masks using current_user() / is_account_group_member() for fine-grained access.",
          "Unity Catalog supports row-level security and column masking functions natively.",
        ],
      },
    ],
    questions: [
      {
        q: "You must propagate only the rows that changed in a Silver table to a Gold table without recomputing everything. What Delta feature enables this most efficiently?",
        o: ["Time travel", "Change Data Feed (CDF)", "VACUUM", "Deep clone"],
        a: 1,
        e: "Change Data Feed (delta.enableChangeDataFeed=true) records row-level changes so downstream jobs can read just the inserts/updates/deletes via readChangeFeed — enabling incremental propagation without full reprocessing.",
        t: "CDC",
      },
      {
        q: "Which SCD type preserves full history by adding a new row for each change with validity columns?",
        o: ["Type 0", "Type 1", "Type 2", "Type 3"],
        a: 2,
        e: "SCD Type 2 inserts a new record for each change and marks the previous record as expired (via end-date/is_current columns), preserving complete history. Type 1 overwrites the value, keeping no history.",
        t: "Data modeling",
      },
      {
        q: "In Structured Streaming, what is the purpose of a watermark?",
        o: [
          "To encrypt streaming data",
          "To bound state and handle late-arriving data in aggregations",
          "To compress checkpoints",
          "To parallelize the driver",
        ],
        a: 1,
        e: "withWatermark defines how late data can arrive before being dropped, which lets the engine bound the state it retains for windowed aggregations and stream-stream joins — preventing unbounded state growth.",
        t: "Streaming",
      },
      {
        q: "What does the checkpointLocation provide to a Structured Streaming query?",
        o: [
          "A cache of the source data",
          "Offset and state tracking for fault tolerance and exactly-once processing",
          "A backup of the cluster configuration",
          "Compression of output files",
        ],
        a: 1,
        e: "The checkpoint stores progress (source offsets) and any streaming state, so a restarted query resumes exactly where it left off — the basis for fault tolerance and exactly-once semantics.",
        t: "Streaming",
      },
      {
        q: "Which streaming trigger processes all currently available data and then stops?",
        o: ["processingTime='0 seconds'", "continuous", "availableNow", "once='true' with backpressure"],
        a: 2,
        e: "Trigger.AvailableNow processes all data available at query start (in multiple micro-batches if needed) and then stops — ideal for scheduled incremental batch jobs on streaming sources. (It supersedes the older Trigger.Once.)",
        t: "Streaming",
      },
      {
        q: "How do you implement column masking so non-privileged users see redacted values?",
        o: [
          "Store two copies of the table",
          "A dynamic view using current_user()/is_account_group_member() logic",
          "VACUUM with a filter",
          "Partition the table by user",
        ],
        a: 1,
        e: "A dynamic view can conditionally mask columns or filter rows based on the querying identity (current_user(), is_account_group_member('...')), giving fine-grained access control without duplicating data. Unity Catalog also offers native column masks/row filters.",
        t: "Security",
      },
      {
        q: "Which technique co-locates related data in the same files to skip irrelevant data during reads?",
        o: ["VACUUM", "ZORDER BY", "REFRESH TABLE", "CACHE TABLE"],
        a: 1,
        e: "OPTIMIZE ... ZORDER BY (col) clusters rows with similar values of the chosen column(s) into the same files, improving data-skipping for queries that filter on those columns.",
        t: "Optimization",
      },
      {
        q: "What is a key advantage of Databricks Asset Bundles?",
        o: [
          "They compress Delta files",
          "They define and deploy Databricks projects (jobs, pipelines, config) as code for CI/CD",
          "They replace Unity Catalog",
          "They auto-tune Spark shuffles",
        ],
        a: 1,
        e: "Databricks Asset Bundles (DABs) package a project's resources — jobs, DLT pipelines, notebooks, and configuration — as declarative YAML so they can be version-controlled and deployed consistently across environments via CI/CD.",
        t: "Deployment",
      },
      {
        q: "A MERGE is running slowly on a large target table. Which change most directly reduces the data scanned?",
        o: [
          "Increasing the driver memory only",
          "Adding a selective condition on partition/ZORDER columns so fewer files match",
          "Disabling the transaction log",
          "Converting the table to CSV",
        ],
        a: 1,
        e: "MERGE performance depends on how many target files must be read and rewritten. Filtering on partition columns and ZORDER-ing on the merge keys enables data-skipping so far fewer files are touched. Disabling the log isn't possible for Delta.",
        t: "Optimization",
      },
      {
        q: "VACUUM with a retention of 0 hours is generally discouraged because it can:",
        o: [
          "Delete the schema",
          "Break concurrent readers and disable time travel by removing still-needed files",
          "Duplicate the data",
          "Corrupt the Parquet footer",
        ],
        a: 1,
        e: "VACUUM removes files no longer in the latest version. Setting retention too low can delete files still needed by in-flight readers or for time travel, causing failures. Databricks enforces a safety check unless explicitly overridden.",
        t: "Delta Lake",
      },
      {
        q: "Which read pattern lets you consume only new changes from a Delta table's change feed starting at a version?",
        o: [
          "spark.read.format('delta').load(path)",
          "spark.read.option('readChangeFeed','true').option('startingVersion', n)",
          "spark.readStream.format('parquet')",
          "COPY INTO with FORCE",
        ],
        a: 1,
        e: "Reading with option('readChangeFeed','true') and startingVersion/startingTimestamp returns the row-level change events (with _change_type) from that point forward, provided CDF is enabled on the table.",
        t: "CDC",
      },
      {
        q: "For a stream-static join enriching a stream with a Delta dimension table, what is true?",
        o: [
          "The static side is re-read on each micro-batch, picking up updates",
          "The static side is read once and never refreshed",
          "It requires two checkpoints",
          "It is not supported in Structured Streaming",
        ],
        a: 0,
        e: "In a stream-static join, the static Delta table is re-resolved on each micro-batch, so newer versions of the dimension are reflected in subsequent batches — a common enrichment pattern.",
        t: "Streaming",
      },
    ],
  },
  /* ====================================================================== */
  {
    slug: "databricks-apache-spark-developer",
    name: "Databricks Certified Associate Developer for Apache Spark",
    issuer: "Databricks",
    level: "Associate",
    blurb:
      "Apache Spark architecture and the DataFrame API: transformations vs actions, selecting/filtering/joining/aggregating data, partitioning, caching, and how Spark plans and executes jobs.",
    examFormat:
      "~60 questions · 120 minutes · code-focused (Python or Scala DataFrame API) · passing ~70%.",
    roadmap: [
      "Spark architecture — driver vs executors, cluster manager, and the unit hierarchy: job → stage → task; partitions map to tasks.",
      "Transformations vs actions — lazy transformations (select, filter, join, groupBy) build a plan; actions (count, collect, write, show) trigger execution.",
      "Narrow vs wide transformations — narrow (map, filter) need no shuffle; wide (groupBy, join, repartition) shuffle data across partitions and create stage boundaries.",
      "DataFrame API — column expressions, filtering, withColumn, joins (inner/left/outer/semi/anti), aggregations, window functions.",
      "Partitioning & shuffles — repartition (full shuffle, can increase) vs coalesce (no full shuffle, decrease only); spark.sql.shuffle.partitions.",
      "Caching & persistence — cache()/persist() storage levels and when caching helps or hurts.",
      "Performance — broadcast joins for small tables, Adaptive Query Execution (AQE), and predicate/column pruning.",
      "Practice reading code snippets and predicting output or fixing the API call.",
    ],
    notes: [
      {
        h: "Execution model",
        points: [
          "The Driver builds the logical/physical plan and schedules tasks; Executors run tasks and hold cached data.",
          "A job is triggered by an action; it is split into stages at shuffle boundaries; each stage runs as parallel tasks (one per partition).",
          "Transformations are lazy (nothing runs until an action); this lets Spark (via Catalyst) optimize the whole plan.",
        ],
      },
      {
        h: "Narrow vs wide",
        points: [
          "Narrow: each output partition depends on one input partition (map, filter, union) — no shuffle.",
          "Wide: output partitions depend on many input partitions (groupBy, join, distinct, repartition) — requires a shuffle and starts a new stage.",
        ],
      },
      {
        h: "repartition vs coalesce",
        points: [
          "repartition(n) does a full shuffle; can increase or decrease partitions and rebalances data evenly.",
          "coalesce(n) avoids a full shuffle by merging existing partitions; only decreases partition count; can cause skew.",
        ],
      },
      {
        h: "Joins & performance",
        points: [
          "Broadcast join: the small table is sent to every executor, avoiding a shuffle of the large table — use broadcast() hint for small dimensions.",
          "Adaptive Query Execution (AQE) re-optimizes at runtime: coalescing shuffle partitions, switching join strategies, handling skew.",
        ],
      },
    ],
    questions: [
      {
        q: "Which of the following is an ACTION (triggers execution) rather than a transformation?",
        o: ["select()", "filter()", "count()", "withColumn()"],
        a: 2,
        e: "count() is an action — it forces Spark to execute the plan and return a result. select, filter, and withColumn are lazy transformations that only build up the execution plan.",
        t: "Execution model",
      },
      {
        q: "What triggers a shuffle in Spark?",
        o: ["A narrow transformation like filter", "A wide transformation like groupBy or join", "Calling cache()", "Reading a Parquet file"],
        a: 1,
        e: "Wide transformations (groupBy, join, distinct, repartition) require data with the same key to move to the same partition, causing a shuffle across the network — and a new stage boundary. Narrow transformations like filter/map need no data movement.",
        t: "Shuffles",
      },
      {
        q: "What is the difference between repartition(n) and coalesce(n)?",
        o: [
          "They are identical",
          "repartition does a full shuffle and can increase or decrease partitions; coalesce avoids a full shuffle and only decreases",
          "coalesce always increases partitions",
          "repartition only works on RDDs",
        ],
        a: 1,
        e: "repartition(n) performs a full shuffle, rebalancing data and allowing an increase or decrease in partitions. coalesce(n) merges existing partitions without a full shuffle and can only reduce the count — cheaper but may create skew.",
        t: "Partitioning",
      },
      {
        q: "In the Spark execution hierarchy, which is the smallest unit of execution?",
        o: ["Job", "Stage", "Task", "Partition"],
        a: 2,
        e: "A task is the smallest unit of execution — it processes a single partition on one executor. Jobs (triggered by actions) split into stages (at shuffle boundaries), which split into tasks.",
        t: "Execution model",
      },
      {
        q: "Why are Spark transformations described as 'lazy'?",
        o: [
          "They run on a background thread",
          "They are not executed until an action is called, allowing whole-plan optimization",
          "They cache results automatically",
          "They only run on the driver",
        ],
        a: 1,
        e: "Transformations build a logical plan but don't execute until an action triggers them. Laziness lets the Catalyst optimizer analyze and optimize the entire pipeline (pruning, predicate pushdown, reordering) before any work runs.",
        t: "Execution model",
      },
      {
        q: "Which join strategy avoids shuffling a large table by sending a small table to all executors?",
        o: ["Sort-merge join", "Broadcast hash join", "Shuffle hash join", "Cross join"],
        a: 1,
        e: "A broadcast hash join replicates the small table to every executor so the large table's partitions can be joined locally, avoiding an expensive shuffle. Use the broadcast() hint (or let AQE/auto-broadcast threshold apply).",
        t: "Joins",
      },
      {
        q: "Which component builds the execution plan and schedules tasks?",
        o: ["Executor", "Driver", "Worker node", "Cluster manager"],
        a: 1,
        e: "The Driver runs the main program, builds the logical and physical plans, and schedules tasks onto executors. Executors are the JVM processes that actually run tasks and store cached partitions.",
        t: "Architecture",
      },
      {
        q: "Which return type does df.select('col') produce?",
        o: ["A single value", "A new DataFrame", "A Python list", "A Column object only"],
        a: 1,
        e: "select() is a transformation returning a new DataFrame with the chosen columns. DataFrames are immutable, so transformations always return a new DataFrame rather than modifying in place.",
        t: "DataFrame API",
      },
      {
        q: "What does Adaptive Query Execution (AQE) do?",
        o: [
          "Encrypts shuffle data",
          "Re-optimizes the query plan at runtime using actual statistics (e.g., coalescing shuffle partitions, handling skew)",
          "Disables the Catalyst optimizer",
          "Forces all joins to be cross joins",
        ],
        a: 1,
        e: "AQE uses runtime statistics to adapt the plan mid-execution — dynamically coalescing shuffle partitions, switching join strategies (e.g., to broadcast), and mitigating skewed joins — often improving performance without manual tuning.",
        t: "Performance",
      },
      {
        q: "Which config controls the default number of partitions created after a shuffle?",
        o: ["spark.executor.cores", "spark.sql.shuffle.partitions", "spark.driver.memory", "spark.default.parallelism only"],
        a: 1,
        e: "spark.sql.shuffle.partitions (default 200) sets the number of partitions produced by shuffles in the DataFrame/SQL API. Too many creates tiny tasks; too few limits parallelism — AQE can auto-coalesce them.",
        t: "Shuffles",
      },
      {
        q: "A left semi join returns:",
        o: [
          "All columns from both tables",
          "Rows from the left table that have a match on the right, with only left columns",
          "Rows with no match on the right",
          "The Cartesian product",
        ],
        a: 1,
        e: "A left semi join keeps only rows from the left DataFrame that have at least one match on the right, returning just the left table's columns (like an EXISTS filter). A left anti join returns the non-matching left rows.",
        t: "Joins",
      },
      {
        q: "When is caching a DataFrame most beneficial?",
        o: [
          "When it is used only once",
          "When the same DataFrame is reused multiple times in the job",
          "Always, regardless of usage",
          "Only for streaming sources",
        ],
        a: 1,
        e: "cache()/persist() pays off when a DataFrame is materialized once and reused several times, avoiding recomputation of its lineage. Caching something used once wastes memory and can hurt performance.",
        t: "Caching",
      },
    ],
  },
  /* ====================================================================== */
  {
    slug: "databricks-data-analyst-associate",
    name: "Databricks Certified Data Analyst Associate",
    issuer: "Databricks",
    level: "Associate",
    blurb:
      "Analytics on the Lakehouse with Databricks SQL: writing queries, building visualizations, dashboards and alerts, managing data with Delta, and applying basic analytics and governance as an analyst.",
    examFormat:
      "~45 questions · 90 minutes · focused on Databricks SQL, visualization and analytics · passing ~70%.",
    roadmap: [
      "Databricks SQL basics — the SQL editor, SQL warehouses (endpoints), running and saving queries.",
      "Querying — SELECT, filtering, joins, aggregations, CTEs, and working with Delta tables/views.",
      "Visualizations — chart types in Databricks SQL, when to use each, and formatting.",
      "Dashboards — building dashboards from query visualizations, parameters, and refresh schedules.",
      "Alerts — setting conditions on query results to trigger notifications.",
      "Data management — Delta tables, last-mile ETL for analysts, and basic Lakehouse concepts.",
      "Governance & sharing — Unity Catalog basics, query permissions, and sharing dashboards.",
      "Basic statistics/analytics — distributions, aggregations, and interpreting results.",
    ],
    notes: [
      {
        h: "Databricks SQL & warehouses",
        points: [
          "A SQL warehouse (formerly SQL endpoint) is the compute that runs Databricks SQL queries; sizing affects speed and concurrency.",
          "Serverless SQL warehouses start quickly and autoscale.",
          "Query results can be cached to speed up repeated runs.",
        ],
      },
      {
        h: "Visualizations & dashboards",
        points: [
          "Each query can have one or more visualizations (bar, line, pie, counter, table, etc.).",
          "Dashboards assemble visualizations; query parameters make them interactive.",
          "Dashboards can be scheduled to refresh and be shared with viewers.",
        ],
      },
      {
        h: "Alerts",
        points: [
          "Alerts run a query on a schedule and evaluate a condition on a column value; when met, they notify via destinations (email, etc.).",
          "Useful for threshold monitoring (e.g., daily errors > N).",
        ],
      },
      {
        h: "Analyst data management",
        points: [
          "Analysts often do 'last-mile' transformations creating views or gold tables for reporting.",
          "Delta tables give reliable, versioned data; use CTAS or views to shape data for dashboards.",
        ],
      },
    ],
    questions: [
      {
        q: "What is a SQL warehouse in Databricks SQL?",
        o: [
          "A storage location for Delta files",
          "The compute resource that executes Databricks SQL queries",
          "A dashboard template",
          "A Unity Catalog metastore",
        ],
        a: 1,
        e: "A SQL warehouse (previously 'SQL endpoint') is the compute cluster that runs Databricks SQL queries. Its size and type (including serverless) determine query performance and concurrency.",
        t: "Databricks SQL",
      },
      {
        q: "How do you make a Databricks SQL dashboard interactive so viewers can change a filter value?",
        o: ["Add a query parameter", "Duplicate the dashboard per value", "Use VACUUM", "Enable Photon"],
        a: 0,
        e: "Query parameters expose inputs (dropdowns, date pickers, text) that viewers can change, and the dashboard re-runs with the new value — the standard way to add interactivity.",
        t: "Dashboards",
      },
      {
        q: "What does a Databricks SQL alert do?",
        o: [
          "Automatically fixes failed queries",
          "Runs a query on a schedule and notifies when a condition on the result is met",
          "Compacts small files",
          "Grants table permissions",
        ],
        a: 1,
        e: "An alert periodically runs a query and checks a condition against a returned value (e.g., count > threshold). When the condition is satisfied it sends notifications to configured destinations.",
        t: "Alerts",
      },
      {
        q: "Which visualization is best for showing a single key metric prominently?",
        o: ["Counter", "Scatter plot", "Box plot", "Heatmap"],
        a: 0,
        e: "A Counter visualization displays a single value (optionally vs a target) in large type — ideal for headline KPIs. Scatter/box/heatmap are for distributions and relationships.",
        t: "Visualization",
      },
      {
        q: "An analyst needs a reusable, always-current shaping of data for several dashboards without copying data. What is the best choice?",
        o: ["A CSV export", "A view", "A temp view in one notebook", "A screenshot"],
        a: 1,
        e: "A view stores the query logic and always reflects the latest underlying data, and it's reusable across dashboards. A temp view is session-scoped (not shareable), and CSV exports go stale immediately.",
        t: "Data management",
      },
      {
        q: "Which benefit does query result caching provide?",
        o: [
          "It rewrites the SQL for you",
          "Repeated identical queries return faster without re-executing on the warehouse",
          "It encrypts the results",
          "It creates a Delta table automatically",
        ],
        a: 1,
        e: "Result caching returns previously computed results for identical queries, reducing latency and warehouse load. It's invalidated when underlying data changes.",
        t: "Databricks SQL",
      },
      {
        q: "In the three-level namespace, how does an analyst fully qualify a table?",
        o: ["schema.table", "catalog.schema.table", "warehouse.table", "table only"],
        a: 1,
        e: "Databricks SQL with Unity Catalog uses catalog.schema.table. Fully qualifying avoids ambiguity when multiple catalogs/schemas contain similarly named tables.",
        t: "Governance",
      },
      {
        q: "Which SQL construct improves readability by naming a subquery you reference later in the same statement?",
        o: ["A CTE (WITH clause)", "A GRANT", "A window function", "A VACUUM"],
        a: 0,
        e: "A Common Table Expression (WITH name AS (...)) defines a named, reusable result set within a query, improving readability and letting you reference it multiple times.",
        t: "Querying",
      },
      {
        q: "What is the most appropriate chart to show a trend over time?",
        o: ["Pie chart", "Line chart", "Counter", "Table"],
        a: 1,
        e: "A line chart shows how a measure changes across a continuous dimension like time, making trends and seasonality easy to read. Pie charts show part-to-whole at one point, not trends.",
        t: "Visualization",
      },
      {
        q: "Why might an analyst prefer a serverless SQL warehouse?",
        o: [
          "It stores more data",
          "It starts quickly and autoscales, reducing idle cost and wait time",
          "It disables governance",
          "It guarantees exactly-once streaming",
        ],
        a: 1,
        e: "Serverless SQL warehouses spin up almost instantly and scale with demand, so analysts avoid long cluster start times and pay less for idle compute — ideal for interactive, bursty query workloads.",
        t: "Databricks SQL",
      },
    ],
  },
  /* ====================================================================== */
  {
    slug: "databricks-genai-engineer-associate",
    name: "Databricks Certified Generative AI Engineer Associate",
    issuer: "Databricks",
    level: "Associate",
    blurb:
      "Designing and building production LLM applications: RAG with vector search, prompt design, model selection, chains/agents, evaluation, deployment with Model Serving, and governance on Mosaic AI.",
    examFormat:
      "~45 questions · 90 minutes · scenario-based around RAG and LLM app design · passing ~70%.",
    roadmap: [
      "LLM fundamentals — tokens, context window, temperature, embeddings, and prompt vs completion.",
      "RAG architecture — chunking, embeddings, vector store, retrieval, and grounding the prompt with retrieved context.",
      "Databricks Vector Search — creating indexes, sync from Delta, and similarity queries.",
      "Prompt engineering — instructions, few-shot examples, guardrails, and reducing hallucination.",
      "Chains & agents — composing retrieval + generation (e.g., LangChain), tools, and multi-step reasoning.",
      "Evaluation — groundedness, relevance, correctness; using LLM-as-judge and MLflow evaluation.",
      "Deployment — MLflow model logging, Model Serving endpoints, and Foundation Model APIs.",
      "Governance & safety — Unity Catalog for models/data, PII handling, guardrails, and monitoring.",
    ],
    notes: [
      {
        h: "Retrieval-Augmented Generation",
        points: [
          "RAG grounds an LLM by retrieving relevant documents and injecting them into the prompt, reducing hallucination and enabling up-to-date/proprietary knowledge.",
          "Pipeline: chunk documents → embed chunks → store vectors → embed the query → retrieve top-k similar chunks → build a grounded prompt → generate.",
          "Chunk size/overlap trade off context completeness vs precision and token cost.",
        ],
      },
      {
        h: "Embeddings & vector search",
        points: [
          "Embeddings map text to vectors so semantic similarity becomes vector distance (cosine/dot).",
          "Databricks Vector Search indexes embeddings and can auto-sync from a Delta table (Delta Sync Index).",
          "Retrieval quality depends on the embedding model and chunking, not just the LLM.",
        ],
      },
      {
        h: "Evaluation",
        points: [
          "Key RAG metrics: groundedness/faithfulness (answer supported by context), answer relevance, and context relevance/recall.",
          "LLM-as-a-judge can score responses; MLflow provides evaluation tooling for GenAI.",
        ],
      },
      {
        h: "Deployment & governance",
        points: [
          "Log models with MLflow; serve via Model Serving endpoints; call hosted LLMs via Foundation Model APIs.",
          "Governance: manage models/functions in Unity Catalog, filter PII, and add guardrails; monitor for drift and quality.",
        ],
      },
    ],
    questions: [
      {
        q: "What is the primary benefit of Retrieval-Augmented Generation (RAG)?",
        o: [
          "It fine-tunes the base model automatically",
          "It grounds responses in retrieved, relevant context to reduce hallucination and use current/proprietary data",
          "It removes the need for embeddings",
          "It compresses the model weights",
        ],
        a: 1,
        e: "RAG retrieves relevant documents and adds them to the prompt so the model answers from real, up-to-date, or proprietary content rather than only its training data — reducing hallucination without retraining the model.",
        t: "RAG",
      },
      {
        q: "What are embeddings used for in a RAG system?",
        o: [
          "Encrypting documents",
          "Representing text as vectors so semantic similarity can be measured for retrieval",
          "Compressing the vector store",
          "Formatting the final answer",
        ],
        a: 1,
        e: "Embeddings convert text into numeric vectors where semantically similar text is close together. Retrieval embeds the query and finds the nearest document vectors (e.g., by cosine similarity) to supply as context.",
        t: "Embeddings",
      },
      {
        q: "In a RAG pipeline, why does chunk size matter?",
        o: [
          "Larger chunks are always better",
          "It trades off context completeness against retrieval precision and token cost",
          "It only affects storage",
          "It determines the model temperature",
        ],
        a: 1,
        e: "Chunks that are too large add noise and cost more tokens; too small lose surrounding context. Choosing chunk size/overlap balances retrieval precision, answer completeness, and prompt token budget.",
        t: "RAG",
      },
      {
        q: "Which Databricks feature stores embeddings and can automatically sync from a Delta table?",
        o: ["Delta Live Tables", "Databricks Vector Search (Delta Sync Index)", "Unity Catalog volumes", "Auto Loader"],
        a: 1,
        e: "Databricks Vector Search indexes embeddings for similarity retrieval and offers a Delta Sync Index that keeps the index up to date as the source Delta table changes.",
        t: "Vector Search",
      },
      {
        q: "Which metric measures whether an answer is actually supported by the retrieved context?",
        o: ["Latency", "Groundedness (faithfulness)", "Throughput", "Token count"],
        a: 1,
        e: "Groundedness/faithfulness checks that the generated answer is backed by the retrieved context rather than fabricated. It's a core RAG-quality metric alongside answer relevance and context relevance.",
        t: "Evaluation",
      },
      {
        q: "Lowering an LLM's temperature parameter generally makes output:",
        o: ["More random and creative", "More deterministic and focused", "Longer", "Multilingual"],
        a: 1,
        e: "Lower temperature reduces randomness, making the model pick higher-probability tokens — more deterministic, focused answers. Higher temperature increases diversity/creativity but also the risk of drift.",
        t: "LLM fundamentals",
      },
      {
        q: "A model returns confident but fabricated facts not present in the source documents. The best first mitigation in a RAG app is to:",
        o: [
          "Increase temperature",
          "Improve retrieval and instruct the model to answer only from provided context (and say 'I don't know' otherwise)",
          "Remove the vector store",
          "Switch to a smaller model",
        ],
        a: 1,
        e: "Hallucination in RAG is often a retrieval/prompt problem: ensure relevant context is retrieved and instruct the model to ground answers strictly in that context, abstaining when it's absent. Raising temperature would worsen it.",
        t: "Prompt engineering",
      },
      {
        q: "What does Model Serving provide on Databricks?",
        o: [
          "A notebook scheduler",
          "Real-time REST endpoints to serve models/LLMs for inference",
          "A vector database",
          "A data-quality framework",
        ],
        a: 1,
        e: "Model Serving deploys models (including LLM chains) behind scalable REST endpoints for low-latency inference, integrated with MLflow and Unity Catalog governance.",
        t: "Deployment",
      },
      {
        q: "Which approach adds proprietary, frequently-changing knowledge to an app with the least retraining effort?",
        o: ["Full pre-training", "Fine-tuning weekly", "RAG over a maintained document store", "Prompt-only with no data"],
        a: 2,
        e: "RAG lets you update the knowledge base (documents/index) independently of the model, so new or changing information is available immediately without retraining or fine-tuning.",
        t: "RAG",
      },
      {
        q: "Few-shot prompting means:",
        o: [
          "Training the model on a few GPUs",
          "Including a few worked examples in the prompt to guide the desired output format/behavior",
          "Limiting the response to a few tokens",
          "Using a few retrieval chunks",
        ],
        a: 1,
        e: "Few-shot prompting provides example input→output pairs directly in the prompt so the model infers the pattern and produces consistent, well-formatted responses — without any weight updates.",
        t: "Prompt engineering",
      },
    ],
  },
  /* ====================================================================== */
  {
    slug: "databricks-context-engineer-associate",
    name: "Databricks Certified Context Engineer Associate",
    issuer: "Databricks",
    level: "Associate",
    blurb:
      "Engineering the context that AI systems and agents reason over: assembling and managing context windows, grounding via retrieval, tool/function calling, agent design, memory, and evaluating reliability.",
    examFormat:
      "~45 questions · scenario-based on context assembly, agents and grounding · passing ~70%.",
    roadmap: [
      "Context fundamentals — what the context window is, token budgets, and why 'what you put in the prompt' drives output quality.",
      "Grounding & retrieval — supplying trustworthy, relevant context (RAG) and citing sources.",
      "Context assembly — system vs user vs tool messages, instructions, examples, and ordering/prioritization within the window.",
      "Tools & function calling — letting a model call functions/APIs and feeding results back as context.",
      "Agents — planning, multi-step reasoning, tool orchestration, and when to use an agent vs a single call.",
      "Memory — short-term (conversation) vs long-term (retrieved) memory and summarization to fit the window.",
      "Evaluation & safety — measuring groundedness/relevance, guardrails, PII handling, and monitoring.",
      "Databricks tooling — Vector Search, Mosaic AI Agent Framework, Model Serving, and Unity Catalog governance.",
    ],
    notes: [
      {
        h: "Context engineering",
        points: [
          "Context engineering = deliberately choosing, structuring, and prioritizing what information enters the model's limited context window to get reliable outputs.",
          "The context window is finite (token budget); irrelevant or excessive context adds cost and can crowd out what matters ('lost in the middle').",
          "Order and salience matter: critical instructions/context should be clearly placed and not buried.",
        ],
      },
      {
        h: "Grounding & tools",
        points: [
          "Grounding supplies authoritative context (retrieved docs, tool outputs) so answers are verifiable rather than invented.",
          "Function/tool calling lets the model request an action; the tool's result is returned into the context for the next step.",
          "Cite sources so answers are auditable.",
        ],
      },
      {
        h: "Agents & memory",
        points: [
          "An agent plans and takes multiple steps, calling tools and incorporating results — use when a single prompt can't complete the task.",
          "Short-term memory = the running conversation; long-term memory = external store retrieved as needed.",
          "Summarize or truncate history to stay within the token budget while preserving key facts.",
        ],
      },
      {
        h: "Reliability",
        points: [
          "Evaluate groundedness, relevance, and task success; add guardrails and abstention ('I don't know').",
          "Govern data/models with Unity Catalog; filter PII before it enters context.",
        ],
      },
    ],
    questions: [
      {
        q: "What best describes 'context engineering'?",
        o: [
          "Training a model from scratch",
          "Deliberately selecting, structuring, and prioritizing the information placed in a model's context window for reliable output",
          "Compressing model weights",
          "Choosing GPU hardware",
        ],
        a: 1,
        e: "Context engineering is the practice of curating what goes into the (finite) context window — instructions, retrieved knowledge, tool outputs, examples — and how it's structured, so the model produces accurate, grounded results.",
        t: "Fundamentals",
      },
      {
        q: "Why is the context window a central constraint in context engineering?",
        o: [
          "It limits model accuracy permanently",
          "It is a finite token budget, so irrelevant or excessive context raises cost and can crowd out important information",
          "It only affects latency",
          "It stores the model weights",
        ],
        a: 1,
        e: "The context window holds a limited number of tokens. Filling it with noise increases cost and can bury the critical content ('lost in the middle'), degrading answers — so relevance and prioritization matter.",
        t: "Fundamentals",
      },
      {
        q: "What is the role of tool/function calling in an agentic system?",
        o: [
          "It replaces the LLM",
          "It lets the model invoke external functions/APIs and feed their results back into the context for the next step",
          "It encrypts the prompt",
          "It fine-tunes the model at runtime",
        ],
        a: 1,
        e: "Function calling lets the model request an action (e.g., query a database, call an API); the returned result is inserted into the context so the model can reason over real data in subsequent steps.",
        t: "Tools",
      },
      {
        q: "When is an agent (multi-step, tool-using) more appropriate than a single LLM call?",
        o: [
          "For every request, always",
          "When the task requires planning, multiple steps, or external tools to complete",
          "Only for translation",
          "Never — single calls are always better",
        ],
        a: 1,
        e: "Agents add value when a task can't be solved in one shot — needing planning, iterative reasoning, or calling tools/APIs. For simple, self-contained requests a single call is cheaper and more predictable.",
        t: "Agents",
      },
      {
        q: "What is the difference between short-term and long-term memory in an AI application?",
        o: [
          "There is no difference",
          "Short-term is the running conversation; long-term is an external store retrieved as needed",
          "Short-term is on GPU, long-term on CPU",
          "Long-term memory is the model's weights",
        ],
        a: 1,
        e: "Short-term memory is the recent conversation held in context; long-term memory persists information externally (e.g., a vector store or database) and is retrieved back into context when relevant, overcoming window limits.",
        t: "Memory",
      },
      {
        q: "A long conversation is exceeding the token budget. Which technique preserves key facts while fitting the window?",
        o: [
          "Increase temperature",
          "Summarize earlier turns and keep the summary plus recent messages",
          "Remove the system prompt",
          "Switch to a pie chart",
        ],
        a: 1,
        e: "Summarizing older turns into a compact synopsis (and keeping recent messages verbatim) retains essential context while reducing token usage — a standard memory-management pattern.",
        t: "Memory",
      },
      {
        q: "Why include source citations when grounding an answer?",
        o: [
          "To increase token usage",
          "To make answers verifiable/auditable and build trust",
          "To slow down the model",
          "Citations are not useful in grounding",
        ],
        a: 1,
        e: "Citing the retrieved sources lets users verify claims and makes the system auditable — important for trust, compliance, and debugging grounded/RAG responses.",
        t: "Grounding",
      },
      {
        q: "Placing the most critical instruction in the middle of a very long context can hurt results because of:",
        o: [
          "Token encryption",
          "The 'lost in the middle' effect, where models attend less to mid-context content",
          "Vector drift",
          "Shuffle partitions",
        ],
        a: 1,
        e: "Studies show models often attend most to the beginning and end of long contexts, so important instructions buried in the middle can be under-weighted. Positioning key content prominently improves reliability.",
        t: "Fundamentals",
      },
      {
        q: "Which Databricks capability provides a framework for building and evaluating agents?",
        o: ["Auto Loader", "Mosaic AI Agent Framework", "Delta Live Tables", "Photon"],
        a: 1,
        e: "The Mosaic AI Agent Framework supports building, deploying, and evaluating agentic and RAG applications on Databricks, integrating with Vector Search, Model Serving, and Unity Catalog governance.",
        t: "Databricks tooling",
      },
      {
        q: "Before user data enters an LLM's context, a key governance step is to:",
        o: [
          "Increase the context window",
          "Filter or mask PII and apply access controls",
          "Convert it to Parquet",
          "Raise the temperature",
        ],
        a: 1,
        e: "Sensitive data should be identified and masked/filtered, with access governed (e.g., via Unity Catalog), before being placed in a prompt — preventing leakage of PII into model context or logs.",
        t: "Safety",
      },
    ],
  },
  /* ====================================================================== */
  {
    slug: "microsoft-pl-300",
    name: "Microsoft Power BI Data Analyst Associate (PL-300)",
    issuer: "Microsoft",
    level: "Associate",
    blurb:
      "End-to-end Power BI: preparing data with Power Query, modeling with a star schema and DAX, visualizing and analyzing with reports, and deploying/maintaining with workspaces, RLS, and refresh.",
    examFormat:
      "~40–60 questions incl. case studies · 100 minutes · passing 700/1000 · four skill areas (prepare, model, visualize, deploy).",
    roadmap: [
      "Prepare data (~25%) — connect to sources, Power Query transformations, data profiling, shaping, and query folding.",
      "Model data (~25%) — star schema, relationships & cardinality, DAX measures vs calculated columns, time intelligence.",
      "Visualize & analyze (~25%) — reports, visual selection, formatting, bookmarks, drillthrough, AI visuals.",
      "Deploy & maintain (~15%) — workspaces, apps, scheduled refresh, gateways, and Row-Level Security (RLS).",
      "DAX depth — CALCULATE, filter context vs row context, iterators (SUMX), and time-intelligence functions.",
      "Star schema discipline — fact vs dimension tables, avoiding many-to-many where possible.",
      "Practice case studies under time pressure; know Power BI Service vs Desktop responsibilities.",
    ],
    notes: [
      {
        h: "Data modeling",
        points: [
          "Prefer a star schema: central fact table(s) surrounded by dimension tables; simpler, faster, and DAX-friendly.",
          "Measures are calculated at query time using filter context (good for aggregations); calculated columns are computed at refresh and stored row-by-row.",
          "Relationships: one-to-many is ideal; cross-filter direction is usually single (from dimension to fact).",
        ],
      },
      {
        h: "DAX essentials",
        points: [
          "CALCULATE modifies filter context — the most important DAX function.",
          "Row context (in calculated columns/iterators like SUMX) evaluates row by row; filter context comes from slicers/visuals/CALCULATE.",
          "Time intelligence (TOTALYTD, SAMEPERIODLASTYEAR) requires a marked Date table.",
        ],
      },
      {
        h: "Power Query",
        points: [
          "Transformations are recorded as ordered steps (M language); order matters.",
          "Query folding pushes transformations back to the source for efficiency — preserved by native operations, broken by some custom steps.",
          "Use data profiling (column quality/distribution) to find issues early.",
        ],
      },
      {
        h: "Security & deployment",
        points: [
          "Row-Level Security (RLS): define roles with DAX filters; assign users in the Power BI Service.",
          "Scheduled refresh needs an on-premises data gateway for on-prem sources.",
          "Publish to a workspace; distribute to consumers via an app.",
        ],
      },
    ],
    questions: [
      {
        q: "Which data model design is recommended for Power BI performance and usability?",
        o: ["A single flat table", "A snowflake with deep hierarchies", "A star schema (fact + dimensions)", "Many-to-many everywhere"],
        a: 2,
        e: "A star schema — a central fact table joined to dimension tables — is Microsoft's recommended model. It simplifies relationships, speeds up the VertiPaq engine, and makes DAX and filtering predictable.",
        t: "Modeling",
      },
      {
        q: "What is the key difference between a measure and a calculated column?",
        o: [
          "Measures are stored per row; columns are computed at query time",
          "Measures are computed at query time using filter context; calculated columns are computed at refresh and stored per row",
          "They are identical",
          "Calculated columns cannot use DAX",
        ],
        a: 1,
        e: "Measures evaluate dynamically at query time based on filter context (ideal for aggregations and slicer-responsive KPIs). Calculated columns are evaluated during refresh and physically stored, increasing model size.",
        t: "DAX",
      },
      {
        q: "Which DAX function is used to modify or override filter context?",
        o: ["SUM", "CALCULATE", "RELATED", "FORMAT"],
        a: 1,
        e: "CALCULATE is the cornerstone of DAX — it evaluates an expression in a modified filter context (adding, removing, or overriding filters). Mastering CALCULATE is essential for PL-300.",
        t: "DAX",
      },
      {
        q: "What does query folding do in Power Query?",
        o: [
          "Encrypts the query",
          "Pushes transformation steps back to the source system for efficient processing",
          "Duplicates the data",
          "Converts M to DAX",
        ],
        a: 1,
        e: "Query folding translates applied steps into a single native source query (e.g., SQL) executed at the source, minimizing data transfer and improving refresh performance. Some transformations break folding.",
        t: "Power Query",
      },
      {
        q: "How is Row-Level Security (RLS) implemented in Power BI?",
        o: [
          "By hiding visuals",
          "By defining roles with DAX filter expressions and assigning users to roles",
          "By password-protecting the .pbix",
          "By using bookmarks",
        ],
        a: 1,
        e: "RLS is defined by creating roles with DAX filters on tables (e.g., [Region] = USERPRINCIPALNAME()) in Desktop, then assigning users/groups to those roles in the Power BI Service.",
        t: "Security",
      },
      {
        q: "Which component is required to refresh a dataset that connects to an on-premises SQL Server?",
        o: ["A Power BI app", "An on-premises data gateway", "A calculated table", "A bookmark"],
        a: 1,
        e: "Scheduled refresh against on-premises sources requires an on-premises data gateway to securely bridge the Power BI Service and the local data source.",
        t: "Deployment",
      },
      {
        q: "Which DAX function set requires a properly marked Date table to work correctly?",
        o: ["Text functions", "Time-intelligence functions (e.g., TOTALYTD, SAMEPERIODLASTYEAR)", "Logical functions", "Information functions"],
        a: 1,
        e: "Time-intelligence functions rely on a contiguous, marked Date table to compute periods like YTD or prior-year. Without a proper date dimension they return incorrect results.",
        t: "DAX",
      },
      {
        q: "An iterator like SUMX operates in which context?",
        o: ["Filter context only", "Row context (evaluating expression per row, then aggregating)", "No context", "Visual context only"],
        a: 1,
        e: "SUMX iterates a table row by row (row context), evaluates the expression for each row, then sums the results — useful when the calculation depends on per-row values before aggregation.",
        t: "DAX",
      },
      {
        q: "What is the recommended cross-filter direction for a standard one-to-many dimension→fact relationship?",
        o: ["Both directions by default", "Single (from the dimension to the fact)", "None", "Many-to-many"],
        a: 1,
        e: "Single-direction filtering from the dimension to the fact table is the default best practice. Bidirectional filtering can cause ambiguity and performance issues and should be used sparingly.",
        t: "Modeling",
      },
      {
        q: "Which feature lets report users navigate from a summary visual to a detailed page filtered to the selected item?",
        o: ["Drillthrough", "Query folding", "RLS", "Incremental refresh"],
        a: 0,
        e: "Drillthrough lets a user right-click a data point and jump to a detail page automatically filtered to that context (e.g., from a category to that category's details), improving report exploration.",
        t: "Visualization",
      },
      {
        q: "How do you distribute a finished report to a broad set of business consumers in the Power BI Service?",
        o: [
          "Email the .pbix file",
          "Publish to a workspace and share it as an app",
          "Export to CSV",
          "Screenshot each page",
        ],
        a: 1,
        e: "The governed distribution path is to publish to a workspace and package the content as an app for consumers — providing controlled access, a clean navigation experience, and update management.",
        t: "Deployment",
      },
    ],
  },
  /* ====================================================================== */
  {
    slug: "qlik-sense-data-architect",
    name: "Qlik Sense Data Architect (QSDA 2024)",
    issuer: "Qlik",
    level: "Certification",
    blurb:
      "Data modeling and scripting in Qlik Sense: load scripts, joins/concatenation/mapping, QVDs and incremental load, resolving synthetic keys and circular references, star-schema modeling, and Section Access.",
    examFormat:
      "~50 questions · 120 minutes · scenario-based on data loading and modeling · passing per Qlik scoring.",
    roadmap: [
      "Data connections & loading — LOAD statements, resident loads, and connecting to files/databases.",
      "Associative model — how Qlik associates tables by identically named fields (no explicit joins needed at UI level).",
      "Data model issues — synthetic keys (multiple shared fields) and circular references; how to detect and resolve.",
      "Combining tables — JOIN (inner/left/right/outer), CONCATENATE, Keep, and Mapping (ApplyMap) — and when to use each.",
      "QVDs — creating/reading QVD files, optimized vs unoptimized loads, and incremental load patterns.",
      "Star schema & link tables — modeling multiple fact tables cleanly.",
      "Section Access — data reduction and security by user.",
      "Best practices — key handling, naming, and performance (optimized QVD loads).",
    ],
    notes: [
      {
        h: "Associative model & keys",
        points: [
          "Qlik associates tables automatically on fields with the same name — so field naming is the data model.",
          "A synthetic key is created when two or more tables share two or more fields; usually undesirable — resolve by renaming, removing, or creating a composite key.",
          "A circular reference occurs when tables form a loop of associations; break it by renaming fields or using a link table.",
        ],
      },
      {
        h: "Combining tables",
        points: [
          "CONCATENATE stacks rows (union) — implicit when two loaded tables have identical field sets.",
          "JOIN merges columns on common fields (can multiply rows); use deliberately.",
          "ApplyMap (with a mapping table) is often preferred over JOIN for adding a single lookup value — faster and no row duplication.",
        ],
      },
      {
        h: "QVD & incremental load",
        points: [
          "QVD = Qlik's optimized binary file for fast reads and staging.",
          "Optimized load (no transformations/WHERE on non-indexed fields) is far faster than unoptimized.",
          "Incremental load: load only new/changed records from source, then concatenate with existing QVD (using max modified timestamp / WHERE NOT EXISTS).",
        ],
      },
      {
        h: "Section Access",
        points: [
          "Section Access secures data by user, reducing what each user can see (row-level security).",
          "Fields are typically uppercase; reductions match the logged-in user to allowed values.",
        ],
      },
    ],
    questions: [
      {
        q: "In Qlik, how are two tables associated?",
        o: [
          "By explicit JOIN keys defined in the UI",
          "Automatically on fields that share the same name",
          "By row order",
          "They cannot be associated",
        ],
        a: 1,
        e: "Qlik's associative engine links tables automatically through fields that have identical names. This means field naming effectively defines the data model — a core concept for the QSDA exam.",
        t: "Associative model",
      },
      {
        q: "What causes a synthetic key?",
        o: [
          "A single shared field between two tables",
          "Two or more tables sharing two or more fields in common",
          "Loading a QVD",
          "Using ApplyMap",
        ],
        a: 1,
        e: "A synthetic key is auto-generated when two (or more) tables share two or more fields. It's usually undesirable; resolve by renaming fields, removing redundant ones, or building an explicit composite key.",
        t: "Data model",
      },
      {
        q: "Which approach is generally preferred to add a single lookup value without duplicating rows?",
        o: ["JOIN", "CONCATENATE", "ApplyMap with a mapping table", "CROSS TABLE"],
        a: 2,
        e: "ApplyMap uses a mapping table to look up a value key-by-key — it never multiplies rows and is typically faster than a JOIN for adding one field. JOIN can unintentionally duplicate rows if the key isn't unique.",
        t: "Combining tables",
      },
      {
        q: "What is the benefit of an 'optimized' QVD load?",
        o: [
          "It applies more transformations",
          "It reads the QVD directly into memory with minimal processing, making it much faster",
          "It encrypts the data",
          "It resolves synthetic keys automatically",
        ],
        a: 1,
        e: "An optimized QVD load happens when data is read essentially as-is (no transformations, no WHERE on non-indexed fields). Qlik streams it into memory very quickly. Adding transformations breaks optimization (unoptimized, slower).",
        t: "QVD",
      },
      {
        q: "A circular reference in a Qlik data model is best resolved by:",
        o: [
          "Deleting all tables",
          "Renaming fields to break the loop or introducing a link table",
          "Adding more synthetic keys",
          "Using CONCATENATE",
        ],
        a: 1,
        e: "Circular references (a loop of associations) create ambiguity. Resolve by renaming/qualifying fields to break the loop or by restructuring with a link table so associations are unambiguous.",
        t: "Data model",
      },
      {
        q: "Which statement stacks rows from two tables with the same fields into one table?",
        o: ["JOIN", "CONCATENATE", "KEEP", "MAPPING LOAD"],
        a: 1,
        e: "CONCATENATE appends the rows of one table to another (a union). Qlik even does this implicitly (auto-concatenate) when two loaded tables have identical field sets.",
        t: "Combining tables",
      },
      {
        q: "In an incremental load, how do you typically load only new or changed records?",
        o: [
          "Reload everything each time",
          "Filter the source by a modification timestamp greater than the last load, then concatenate with the existing QVD",
          "Use Section Access",
          "Use a pie chart",
        ],
        a: 1,
        e: "Incremental load queries the source for records changed since the last run (e.g., WHERE ModifiedDate >= last max), then concatenates with the stored QVD (handling updates/deletes as needed) — minimizing load time.",
        t: "Incremental load",
      },
      {
        q: "What does Section Access provide?",
        o: [
          "Faster chart rendering",
          "User-based data reduction / row-level security",
          "Automatic joins",
          "QVD compression",
        ],
        a: 1,
        e: "Section Access controls which data each user can see by matching the authenticated user to permitted field values, reducing the dataset per user — Qlik's row-level security mechanism.",
        t: "Security",
      },
      {
        q: "A 'resident' load in Qlik script means loading from:",
        o: [
          "An external database",
          "A table already loaded in memory during the same script",
          "A QVD file only",
          "A web API",
        ],
        a: 1,
        e: "LOAD ... RESIDENT <table> reads from a table already in memory (loaded earlier in the script), useful for further transformation, aggregation, or ordering without re-reading the source.",
        t: "Scripting",
      },
      {
        q: "Which is a valid reason to use a link table in a multi-fact model?",
        o: [
          "To create synthetic keys intentionally",
          "To connect multiple fact tables to shared dimensions without circular references or synthetic keys",
          "To encrypt the model",
          "To replace QVDs",
        ],
        a: 1,
        e: "A link table consolidates the shared key combinations from multiple fact tables so they associate to common dimensions cleanly — avoiding synthetic keys and circular references in multi-fact models.",
        t: "Modeling",
      },
    ],
  },
  /* ====================================================================== */
  {
    slug: "qlik-sense-business-analyst",
    name: "Qlik Sense Business Analyst (QSBA)",
    issuer: "Qlik",
    level: "Certification",
    blurb:
      "Designing effective Qlik Sense apps: choosing visualizations, building dimensions/measures and master items, writing set-analysis expressions, and applying UX best practices and storytelling.",
    examFormat:
      "~50 questions · 120 minutes · scenario-based on app design and analysis · passing per Qlik scoring.",
    roadmap: [
      "Requirements & app design — translating business questions into sheets, KPIs, and navigation.",
      "Dimensions vs measures — dimensions group data (categorical); measures aggregate (Sum, Count, Avg).",
      "Visualization selection — choose the right chart for the question (trend, comparison, part-to-whole, distribution).",
      "Master items — reusable dimensions, measures, and visualizations for consistency and governance.",
      "Set analysis — expression-level selections that override or modify the current selection state.",
      "Selections & filtering — selection states (green/white/grey) and filter panes.",
      "Storytelling & dashboards — snapshots, stories, and layout best practices.",
      "Accessibility & performance — clean, focused sheets that answer decisions.",
    ],
    notes: [
      {
        h: "Dimensions & measures",
        points: [
          "Dimension = the 'by what' (categorical field you group/slice by).",
          "Measure = an aggregation expression (Sum(Sales), Count(distinct Customer)).",
          "Master items store approved dimensions/measures/visuals so every designer uses consistent definitions.",
        ],
      },
      {
        h: "Set analysis",
        points: [
          "Set analysis defines a set of records for an aggregation independent of current selections: Sum({<Year={2024}>} Sales).",
          "$ = current selection; 1 = all records ignoring selection. Modifiers in <> add/override field selections.",
          "Common pattern: year-over-year, % of total, or 'ignore this filter' calculations.",
        ],
      },
      {
        h: "Selection states",
        points: [
          "Green = selected; White = possible (associated) values; Grey = excluded (not associated).",
          "The associative model shows what's related and what's excluded after a selection — a key analysis feature.",
        ],
      },
      {
        h: "Visualization choice",
        points: [
          "Line for trends over time; bar for category comparison; combo for measure + rate; KPI for headline numbers; pie sparingly for part-to-whole.",
          "Keep sheets focused: lead with the decision, avoid clutter.",
        ],
      },
    ],
    questions: [
      {
        q: "In Qlik Sense, which is a dimension rather than a measure?",
        o: ["Sum(Sales)", "Product Category", "Avg(Price)", "Count(OrderID)"],
        a: 1,
        e: "A dimension is a categorical field you group or slice by — 'Product Category'. Measures are aggregation expressions like Sum(Sales), Avg(Price), or Count(OrderID).",
        t: "Fundamentals",
      },
      {
        q: "What is the main benefit of master items?",
        o: [
          "They speed up data loading",
          "They provide reusable, governed definitions of dimensions/measures/visuals for consistency",
          "They encrypt the app",
          "They replace set analysis",
        ],
        a: 1,
        e: "Master items centralize approved definitions (e.g., one official 'Revenue' measure) so all sheets and designers reuse the same logic — ensuring consistency and easier maintenance.",
        t: "Master items",
      },
      {
        q: "What does the set-analysis expression Sum({<Year={2024}>} Sales) return?",
        o: [
          "Sales for the current selection only",
          "Sales for Year 2024 regardless of the current Year selection",
          "All sales ever",
          "An error",
        ],
        a: 1,
        e: "The set modifier <Year={2024}> overrides the Year selection so the aggregation returns 2024 sales even if the user has selected a different year — a core set-analysis pattern for fixed comparisons.",
        t: "Set analysis",
      },
      {
        q: "In set analysis, what does the identifier '1' represent (e.g., Sum({1} Sales))?",
        o: [
          "The current selection",
          "The full set of all records, ignoring current selections",
          "Only the first row",
          "The previous year",
        ],
        a: 1,
        e: "'1' represents all records in the app ignoring any selections, while '$' represents the current selection. Sum({1} Sales) gives the grand total regardless of what the user has filtered.",
        t: "Set analysis",
      },
      {
        q: "After a selection, what does a GREY value indicate in Qlik's associative model?",
        o: ["It is selected", "It is an associated possible value", "It is excluded (not associated with the selection)", "It is a calculated field"],
        a: 2,
        e: "Grey = excluded: values not associated with the current selection. Green = selected values; White = possible (still-associated) values. This color logic reveals relationships and gaps in the data.",
        t: "Selections",
      },
      {
        q: "Which visualization best shows a single headline KPI against a target?",
        o: ["Scatter plot", "KPI object", "Filter pane", "Treemap"],
        a: 1,
        e: "The KPI object displays one or two key measures prominently (optionally with conditional colors vs a target) — ideal for headline metrics at the top of a sheet.",
        t: "Visualization",
      },
      {
        q: "To compare a measure across many categories, which chart is most appropriate?",
        o: ["Pie chart", "Bar chart", "Line chart", "Gauge"],
        a: 1,
        e: "A bar chart is best for comparing a measure across discrete categories — lengths are easy to compare. Pie charts become unreadable with many categories, and lines imply continuity/trend.",
        t: "Visualization",
      },
      {
        q: "What is a Qlik Sense 'story' used for?",
        o: [
          "Loading data incrementally",
          "Presenting insights via snapshots and narrative slides built from app visualizations",
          "Defining Section Access",
          "Creating QVDs",
        ],
        a: 1,
        e: "Stories let analysts capture snapshots of visualizations and assemble them into a guided, presentation-style narrative to communicate insights to stakeholders.",
        t: "Storytelling",
      },
      {
        q: "A user wants '% of total' that ignores the current category selection. Which technique is required?",
        o: ["A calculated dimension", "Set analysis to control the aggregation's selection scope", "A QVD load", "Section Access"],
        a: 1,
        e: "Computing a percentage of an unfiltered or differently-filtered total requires set analysis (e.g., using {1} or a modified set) so the denominator ignores or overrides the current selection.",
        t: "Set analysis",
      },
      {
        q: "Which is a UX best practice for a Qlik Sense sheet?",
        o: [
          "Put every available measure on one sheet",
          "Lead with the key decision/metric and keep the sheet focused and uncluttered",
          "Avoid master items",
          "Use only pie charts",
        ],
        a: 1,
        e: "Effective sheets are focused: surface the most important metrics first, group related content, and avoid clutter so users can make decisions quickly. Overloading a sheet harms comprehension.",
        t: "App design",
      },
    ],
  },
  /* ====================================================================== */
  {
    slug: "qlikview-12-data-architect",
    name: "QlikView 12 Data Architect (QV12DA)",
    issuer: "Qlik",
    level: "Certification",
    blurb:
      "Data architecture in QlikView: load scripting, data modeling and key handling, QVDs and incremental load, resolving synthetic keys/circular references, Section Access, and performance optimization.",
    examFormat:
      "~50 questions · 120 minutes · scenario-based on QlikView scripting and modeling · passing per Qlik scoring.",
    roadmap: [
      "Script editor & loading — LOAD statements, tabs, connecting to sources, and the reload process.",
      "Associative model — QlikView associates on identically named fields (same engine as Qlik Sense).",
      "Data model quality — synthetic keys and circular references: detection and resolution.",
      "Combining data — JOIN, CONCATENATE, KEEP, and Mapping/ApplyMap.",
      "QVD layer — staging with QVDs, optimized vs unoptimized loads, and incremental loading strategies.",
      "Section Access — securing and reducing data by user (uppercase fields, ACCESS levels).",
      "Performance — optimized loads, avoiding synthetic keys, reducing distinct values in keys.",
      "Star schema and link tables for multi-fact models.",
    ],
    notes: [
      {
        h: "Model quality",
        points: [
          "Same associative engine as Qlik Sense: tables link on identically named fields.",
          "Synthetic keys arise when tables share 2+ fields; resolve by renaming/combining keys.",
          "Circular references form association loops; break them with renaming or a link table.",
        ],
      },
      {
        h: "QVD & incremental",
        points: [
          "QVDs stage data for speed and reuse; optimized loads (no transforms/most WHEREs) are fastest.",
          "Incremental load: pull only changed rows from source, then concatenate with existing QVD, handling inserts/updates/deletes.",
        ],
      },
      {
        h: "Section Access",
        points: [
          "Defined in script with fields like ACCESS, USERID/NTNAME, and reduction fields (typically uppercase).",
          "ADMIN vs USER access levels; strict/initial reduction controls what data each user sees.",
        ],
      },
      {
        h: "Combining tables",
        points: [
          "CONCATENATE = union of rows; JOIN = merge columns (can duplicate rows); KEEP = like a join but keeps tables separate, reducing to the intersection/one side.",
          "ApplyMap adds a single looked-up value without row duplication.",
        ],
      },
    ],
    questions: [
      {
        q: "In QlikView, tables are associated based on:",
        o: ["Primary keys defined in a UI", "Fields with identical names", "Load order", "Bookmark settings"],
        a: 1,
        e: "QlikView uses the same associative engine as Qlik Sense — tables associate automatically on fields sharing the same name. Field naming drives the model.",
        t: "Associative model",
      },
      {
        q: "Which situation produces a synthetic key?",
        o: [
          "Tables share exactly one field",
          "Tables share two or more fields",
          "A QVD is loaded",
          "ApplyMap is used",
        ],
        a: 1,
        e: "When two or more tables share two or more field names, QlikView builds a synthetic key table to manage the composite association. It's usually undesirable and resolved by renaming or explicitly combining keys.",
        t: "Data model",
      },
      {
        q: "What distinguishes KEEP from JOIN in QlikView?",
        o: [
          "KEEP merges tables into one; JOIN keeps them separate",
          "KEEP keeps the tables separate but reduces them like a join; JOIN merges into a single table",
          "They are identical",
          "KEEP only works on QVDs",
        ],
        a: 1,
        e: "JOIN physically merges two tables into one. KEEP performs the same record-matching reduction (inner/left/right) but leaves the two tables as separate tables in the model — useful to reduce data without merging columns.",
        t: "Combining tables",
      },
      {
        q: "An optimized QVD load is broken when you:",
        o: [
          "Load the QVD as-is",
          "Add transformations or a WHERE clause on a non-indexed field",
          "Rename the QVD file",
          "Store it to disk",
        ],
        a: 1,
        e: "Optimized loads read the QVD nearly directly into memory. Applying transformations, new fields, or WHERE conditions (except a single WHERE EXISTS on one field) forces an unoptimized, slower load.",
        t: "QVD",
      },
      {
        q: "In Section Access, reduction fields are conventionally written in:",
        o: ["lowercase", "UPPERCASE", "camelCase", "any case — it doesn't matter"],
        a: 1,
        e: "Section Access matching is case-sensitive and conventionally uses UPPERCASE for fields and values (e.g., USERID, NTNAME, and the reduction field) to ensure reliable matching against authenticated users.",
        t: "Security",
      },
      {
        q: "A circular reference is best resolved by:",
        o: [
          "Adding another shared field",
          "Renaming fields to break the loop or introducing a link table",
          "Deleting Section Access",
          "Switching to an unoptimized load",
        ],
        a: 1,
        e: "Circular references (association loops) create ambiguity. Break the loop by renaming/qualifying fields or restructuring with a link table so the model resolves associations unambiguously.",
        t: "Data model",
      },
      {
        q: "The primary purpose of staging data in QVD files is:",
        o: [
          "To encrypt data",
          "Fast reuse/reload and enabling incremental loads",
          "To create charts",
          "To define Section Access",
        ],
        a: 1,
        e: "QVDs store data in Qlik's optimized binary format for very fast reloads and reuse across apps, and they underpin incremental-load architectures that avoid reloading all source data each time.",
        t: "QVD",
      },
      {
        q: "To add a single lookup value to a large fact table without duplicating rows, use:",
        o: ["Outer JOIN", "ApplyMap with a mapping table", "CONCATENATE", "A synthetic key"],
        a: 1,
        e: "ApplyMap performs a key-based lookup that returns one value per row and never multiplies rows, making it faster and safer than a JOIN for enriching a fact table with a single field.",
        t: "Combining tables",
      },
      {
        q: "In an incremental load, records that were updated at source are typically handled by:",
        o: [
          "Ignoring them",
          "Loading changed rows and removing superseded rows (e.g., WHERE NOT EXISTS on the key) before concatenating",
          "Reloading the whole source",
          "Using a gauge chart",
        ],
        a: 1,
        e: "For updates, you load the new/changed rows and exclude the old versions from the stored QVD (commonly a WHERE NOT EXISTS on the primary key) so the concatenated result reflects current values without duplicates.",
        t: "Incremental load",
      },
      {
        q: "Which practice improves QlikView data-model performance?",
        o: [
          "Maximizing distinct values in key fields",
          "Removing synthetic keys and keeping key fields low-cardinality where possible",
          "Adding circular references",
          "Avoiding QVDs",
        ],
        a: 1,
        e: "Clean keys matter: eliminating synthetic keys, reducing unnecessary distinct key values, and using optimized QVD loads all reduce memory use and speed up reloads and calculations.",
        t: "Performance",
      },
    ],
  },
  /* ====================================================================== */
  {
    slug: "qlikview-12-business-analyst",
    name: "QlikView 12 Business Analyst (QVBA)",
    issuer: "Qlik",
    level: "Certification",
    blurb:
      "Building analysis in QlikView: chart and expression design, set analysis, aggregation functions including Aggr(), drill-down/cyclic groups, list boxes and bookmarks, and UI/UX best practices.",
    examFormat:
      "~50 questions · 120 minutes · scenario-based on chart building and expressions · passing per Qlik scoring.",
    roadmap: [
      "Requirements to design — turning business questions into charts and layouts.",
      "Dimensions & expressions — building measures with aggregation functions (Sum, Count, Avg, Min/Max).",
      "Set analysis — modifying selection scope inside expressions for comparisons and % of total.",
      "Advanced aggregation — Aggr() for calculating over a virtual dimension, and Total qualifier.",
      "Groups — drill-down groups (hierarchical) vs cyclic groups (switch dimensions).",
      "UI objects — list boxes, multi boxes, current selections, and bookmarks.",
      "Chart selection — right visualization for the analytical question.",
      "UX best practices — clarity, focused dashboards, and guided analysis.",
    ],
    notes: [
      {
        h: "Expressions & aggregation",
        points: [
          "Chart measures are aggregation expressions evaluated per dimension value: Sum(Sales), Count(distinct Customer).",
          "The TOTAL qualifier ignores chart dimensions (e.g., Sum(TOTAL Sales) gives the overall total for % calculations).",
          "Aggr(expression, dimension) computes an inner aggregation over a virtual dimension — used for nested/advanced calcs like averaging a per-customer total.",
        ],
      },
      {
        h: "Set analysis",
        points: [
          "Same syntax as Qlik Sense: Sum({<Year={2024}>} Sales); $ = current selection, 1 = all records.",
          "Used for year-over-year, fixed baselines, and percentage-of-total measures.",
        ],
      },
      {
        h: "Groups",
        points: [
          "Drill-down group: hierarchical (e.g., Year→Quarter→Month) — the chart drills as the user selects.",
          "Cyclic group: lets the user cycle among unrelated dimensions in the same chart slot.",
        ],
      },
      {
        h: "UI objects",
        points: [
          "List boxes show a field's values and selection state (green/white/grey).",
          "Bookmarks save a set of selections to recall later; Current Selections box shows active filters.",
        ],
      },
    ],
    questions: [
      {
        q: "What does the TOTAL qualifier do in Sum(TOTAL Sales) within a chart?",
        o: [
          "Sums only the current row",
          "Ignores the chart's dimensions and returns the overall total",
          "Applies Section Access",
          "Creates a synthetic key",
        ],
        a: 1,
        e: "TOTAL disregards the chart's dimensions so the expression returns the grand total across all dimension values — commonly used as the denominator in a percentage-of-total measure (Sum(Sales)/Sum(TOTAL Sales)).",
        t: "Aggregation",
      },
      {
        q: "When would you use the Aggr() function?",
        o: [
          "To load a QVD",
          "To compute an aggregation over a virtual dimension, then aggregate that result (nested aggregation)",
          "To define Section Access",
          "To create a bookmark",
        ],
        a: 1,
        e: "Aggr() builds an intermediate array by evaluating an expression across a specified dimension, which you then aggregate — e.g., Avg(Aggr(Sum(Sales), Customer)) gives the average per-customer sales. It's the tool for nested/advanced calculations.",
        t: "Advanced aggregation",
      },
      {
        q: "What is the difference between a drill-down group and a cyclic group?",
        o: [
          "They are identical",
          "Drill-down is hierarchical (Year→Quarter→Month); cyclic lets users switch among unrelated dimensions",
          "Cyclic groups are for loading data",
          "Drill-down groups only work in list boxes",
        ],
        a: 1,
        e: "A drill-down group navigates a hierarchy level by level as the user selects. A cyclic group lets the user rotate among different, unrelated dimensions in the same chart dimension slot.",
        t: "Groups",
      },
      {
        q: "Which expression correctly computes each category's share of the overall total?",
        o: [
          "Sum(Sales)/Sum(Sales)",
          "Sum(Sales)/Sum(TOTAL Sales)",
          "Sum(TOTAL Sales)/Sum(Sales)",
          "Avg(Sales)",
        ],
        a: 1,
        e: "Sum(Sales) is evaluated per dimension value while Sum(TOTAL Sales) ignores the dimension, so their ratio gives each category's percentage of the overall total.",
        t: "Aggregation",
      },
      {
        q: "What does a bookmark store in QlikView?",
        o: [
          "A chart image",
          "A saved set of selections that can be recalled later",
          "A QVD file",
          "A data model",
        ],
        a: 1,
        e: "A bookmark captures the current selection state so users can return to a specific analysis context later — useful for saved views and sharing a particular filtered perspective.",
        t: "UI objects",
      },
      {
        q: "Set analysis expression Sum({<Region=>} Sales) does what to the Region selection?",
        o: [
          "Keeps only the selected Region",
          "Clears/ignores the Region selection for this aggregation",
          "Doubles the Region values",
          "Causes an error",
        ],
        a: 1,
        e: "An empty set modifier <Region=> removes the selection on Region for that expression, so it aggregates across all regions regardless of what's currently selected — handy for 'ignore this filter' measures.",
        t: "Set analysis",
      },
      {
        q: "Which chart is most suitable for showing the trend of sales over months?",
        o: ["Pie chart", "Line chart", "Gauge", "Straight table sorted by name"],
        a: 1,
        e: "A line chart best conveys change over a continuous time dimension, making trends and seasonality clear. Pie and gauge charts don't show change over time.",
        t: "Visualization",
      },
      {
        q: "In a list box, a value shown in white after a selection means it is:",
        o: ["Selected", "Associated/possible with the current selection", "Excluded", "Calculated"],
        a: 1,
        e: "White = possible: the value is still associated with the current selection. Green = selected, grey = excluded. This associative feedback guides users through the data.",
        t: "Selections",
      },
      {
        q: "To display a measure that always shows last year's value next to the current selection, you would use:",
        o: ["A drill-down group", "Set analysis with a year modifier", "A bookmark", "An optimized QVD load"],
        a: 1,
        e: "Set analysis lets you fix or shift the year within the expression (e.g., <Year={$(=Max(Year)-1)}>) so a measure reflects last year independent of the user's current selection — the standard approach for period comparisons.",
        t: "Set analysis",
      },
      {
        q: "A dashboard is cluttered and users struggle to find insights. The best improvement is to:",
        o: [
          "Add more charts to every sheet",
          "Focus each sheet on key questions, reduce clutter, and guide the analysis",
          "Remove all list boxes",
          "Switch every chart to a table",
        ],
        a: 1,
        e: "Good QlikView UX prioritizes clarity: focus sheets on the decisions users need, minimize clutter, and guide analysis with clear structure and selection objects — improving comprehension and adoption.",
        t: "UX",
      },
    ],
  },
  /* ====================================================================== */
  {
    slug: "databricks-machine-learning-associate",
    name: "Databricks Certified Machine Learning Associate",
    issuer: "Databricks",
    level: "Associate",
    blurb:
      "Core machine learning on Databricks: the ML workflow (prep, train/validate, evaluate), Databricks ML tools (AutoML, Feature Store, MLflow tracking & registry, Model Serving), Spark ML for scaling, and hyperparameter tuning with Hyperopt.",
    examFormat:
      "~45 multiple-choice questions · 90 minutes · passing ~70% · Databricks ML tooling + practical ML concepts.",
    roadmap: [
      "ML fundamentals — supervised vs unsupervised, train/validation/test split, cross-validation, bias-variance, over/underfitting.",
      "Data prep & features — imputation, encoding (one-hot/string indexing), scaling, train-test leakage, Feature Store basics.",
      "MLflow tracking — runs, params/metrics/artifacts, autolog, model signatures, comparing experiments.",
      "AutoML — generating baseline models and the editable best-model notebook.",
      "Model registry — registering models, stages (Staging/Production), and loading by stage.",
      "Spark ML — MLlib estimators/transformers, Pipelines, pandas API on Spark, and pandas/Iterator UDFs for scaling inference.",
      "Hyperparameter tuning — Hyperopt (fmin, search spaces, SparkTrials) and cross-validation.",
      "Evaluation & deployment — metrics (accuracy/F1/AUC/RMSE), and batch/real-time serving basics.",
    ],
    notes: [
      {
        h: "MLflow",
        points: [
          "Tracking logs params, metrics, artifacts, and models per run; mlflow.autolog() captures these automatically for many libraries.",
          "A model signature records input/output schema; log with an input_example for validation.",
          "Model Registry manages versions and stages (None/Staging/Production/Archived); load with models:/name/Production.",
        ],
      },
      {
        h: "AutoML & Feature Store",
        points: [
          "AutoML trains many models and produces a leaderboard plus an editable notebook for the best model (glass-box).",
          "Feature Store stores curated feature tables for reuse and consistent training/inference (avoids train-serve skew); use feature lookups.",
        ],
      },
      {
        h: "Spark ML & scaling",
        points: [
          "MLlib uses Transformers (transform) and Estimators (fit → Model); chain them in a Pipeline.",
          "pandas API on Spark scales pandas code; pandas UDFs / applyInPandas run vectorized Python at scale.",
          "Use VectorAssembler to combine feature columns into a single features vector for MLlib.",
        ],
      },
      {
        h: "Tuning & validation",
        points: [
          "Cross-validation reduces variance in the performance estimate; CrossValidator in Spark ML.",
          "Hyperopt: define a search space, an objective returning loss, and run fmin (TPE); SparkTrials parallelizes single-node models across the cluster.",
          "Avoid leakage: fit scalers/encoders on training data only (inside the Pipeline).",
        ],
      },
    ],
    questions: [
      {
        q: "What does mlflow.autolog() do?",
        o: ["Deploys the model", "Automatically logs params, metrics, and models for supported libraries", "Registers the model to Production", "Creates a Feature Store table"],
        a: 1,
        e: "autolog() automatically captures parameters, metrics, artifacts, and the model for supported frameworks (scikit-learn, Spark ML, XGBoost, etc.), reducing manual logging.",
        t: "MLflow",
      },
      {
        q: "In the MLflow Model Registry, how do you load the current Production model?",
        o: ["mlflow.load('latest')", "models:/model_name/Production", "runs:/Production", "dbfs:/Production"],
        a: 1,
        e: "The registry URI models:/<name>/<stage> (e.g., .../Production) loads whichever version is currently in that stage, decoupling consumers from specific version numbers.",
        t: "Model registry",
      },
      {
        q: "What is the main benefit of Databricks Feature Store?",
        o: [
          "Faster notebooks",
          "Reusable, governed feature tables that keep training and inference consistent (avoid train-serve skew)",
          "Automatic hyperparameter tuning",
          "Model serving only",
        ],
        a: 1,
        e: "Feature Store centralizes curated features so the same definitions are used at training and inference, preventing train-serve skew, and enables reuse and lineage.",
        t: "Feature Store",
      },
      {
        q: "Databricks AutoML produces which useful artifact besides a leaderboard?",
        o: ["A locked black-box model", "An editable notebook for the best model (glass-box)", "A dashboard only", "A Feature Store table"],
        a: 1,
        e: "AutoML is 'glass-box': it generates editable notebooks (including for the best model) so you can inspect and refine the generated code rather than getting an opaque model.",
        t: "AutoML",
      },
      {
        q: "Why fit imputers/encoders on the training set only (e.g., inside a Pipeline)?",
        o: ["To save memory", "To prevent data leakage from validation/test into training", "To speed up fitting", "It is not required"],
        a: 1,
        e: "Fitting preprocessing on all data leaks information from validation/test into the model, inflating performance estimates. Fit on train only (Pipelines apply this correctly per fold).",
        t: "Data prep",
      },
      {
        q: "In Spark ML, what is the difference between a Transformer and an Estimator?",
        o: [
          "They are the same",
          "A Transformer has transform(); an Estimator has fit() that returns a Model (a Transformer)",
          "Estimators only work on streaming",
          "Transformers train models",
        ],
        a: 1,
        e: "Transformers implement transform() (e.g., VectorAssembler). Estimators implement fit() which learns and returns a Model (itself a Transformer), e.g., LogisticRegression → LogisticRegressionModel.",
        t: "Spark ML",
      },
      {
        q: "Which Spark ML step combines multiple feature columns into one vector column for MLlib?",
        o: ["StringIndexer", "VectorAssembler", "StandardScaler", "OneHotEncoder"],
        a: 1,
        e: "VectorAssembler merges specified columns into a single 'features' vector column, which MLlib estimators expect as input.",
        t: "Spark ML",
      },
      {
        q: "What is cross-validation used for?",
        o: [
          "Deploying models",
          "Estimating model performance more robustly by training/validating across multiple folds",
          "Feature storage",
          "Logging metrics",
        ],
        a: 1,
        e: "Cross-validation splits data into k folds, training on k-1 and validating on the held-out fold repeatedly, giving a lower-variance performance estimate and better hyperparameter selection.",
        t: "Validation",
      },
      {
        q: "In Hyperopt, what does fmin do?",
        o: [
          "Trains a single model",
          "Searches the hyperparameter space to minimize an objective (loss) function",
          "Registers a model",
          "Serves predictions",
        ],
        a: 1,
        e: "fmin runs the optimization (e.g., TPE) over a defined search space to minimize the objective's returned loss, returning the best hyperparameters.",
        t: "Tuning",
      },
      {
        q: "SparkTrials in Hyperopt is used to:",
        o: [
          "Parallelize tuning of single-node models across the Spark cluster",
          "Distribute a single deep-learning model",
          "Store features",
          "Serve models",
        ],
        a: 0,
        e: "SparkTrials distributes independent Hyperopt trials (single-machine models) across the cluster's workers to speed up the search. For already-distributed Spark ML models, use Trials, not SparkTrials.",
        t: "Tuning",
      },
      {
        q: "Which metric is appropriate for an imbalanced classification problem?",
        o: ["Accuracy alone", "F1 score / AUC (precision-recall aware)", "RMSE", "R-squared"],
        a: 1,
        e: "With class imbalance, accuracy is misleading; F1 (balances precision/recall) and ROC/PR-AUC give a truer picture. RMSE/R² are regression metrics.",
        t: "Evaluation",
      },
      {
        q: "A model scores high on training data but poorly on new data. This is:",
        o: ["Underfitting", "Overfitting", "Data leakage", "Good generalization"],
        a: 1,
        e: "High train / low test performance indicates overfitting — the model memorized noise. Remedies: regularization, more data, simpler model, cross-validation.",
        t: "ML fundamentals",
      },
      {
        q: "What does a pandas UDF (vectorized UDF) improve over a standard Python UDF in Spark?",
        o: [
          "Nothing",
          "Performance — it processes data in batches via Arrow instead of row-by-row",
          "It removes the need for a cluster",
          "It stores features",
        ],
        a: 1,
        e: "pandas UDFs use Apache Arrow to transfer and process data in vectorized batches, far faster than row-at-a-time Python UDFs — useful for scaling scoring/feature logic.",
        t: "Scaling",
      },
      {
        q: "The pandas API on Spark lets you:",
        o: [
          "Only use SQL",
          "Run pandas-like code that executes distributed on Spark",
          "Serve models",
          "Register features",
        ],
        a: 1,
        e: "The pandas API on Spark (pyspark.pandas) offers a pandas-compatible interface that runs on Spark, so familiar pandas code scales to large datasets.",
        t: "Scaling",
      },
      {
        q: "What does a model signature in MLflow capture?",
        o: [
          "The training duration",
          "The expected input and output schema of the model",
          "The cluster size",
          "The registry stage",
        ],
        a: 1,
        e: "A signature records the model's input/output schema (column names/types), enabling validation at inference and clearer serving contracts; log an input_example alongside it.",
        t: "MLflow",
      },
    ],
  },
  /* ====================================================================== */
  {
    slug: "databricks-machine-learning-professional",
    name: "Databricks Certified Machine Learning Professional",
    issuer: "Databricks",
    level: "Professional",
    blurb:
      "Advanced ML engineering on Databricks: experimentation and Feature Store at scale, the model lifecycle (registry, webhooks, CI/CD), deployment strategies (batch, streaming, real-time serving), and production monitoring (drift, Lakehouse Monitoring, inference tables).",
    examFormat:
      "~60 questions · 120 minutes · passing ~70% · production ML: lifecycle, deployment, monitoring, scaling.",
    roadmap: [
      "Master the Associate content — this exam assumes MLflow, Feature Store, and Spark ML fluency.",
      "Experimentation — advanced MLflow (nested runs, autolog, custom metrics, artifacts), reproducibility, and feature engineering.",
      "Feature Store (advanced) — feature tables, feature lookups, point-in-time joins, and online stores for real-time.",
      "Model lifecycle — registry stages, transitions, webhooks, tags, and CI/CD for models.",
      "Deployment strategies — batch scoring, Structured Streaming inference, and real-time Model Serving endpoints; custom pyfunc models.",
      "Monitoring — data/label/prediction drift, Lakehouse Monitoring, inference tables, and retraining triggers.",
      "Testing & production — A/B testing, canary/shadow deployment, and packaging/dependency management.",
      "Scaling — distributed training, pandas UDFs/applyInPandas, and cost/performance trade-offs.",
    ],
    notes: [
      {
        h: "Advanced MLflow",
        points: [
          "Nested runs group related runs (e.g., CV folds or tuning trials) under a parent run.",
          "Log custom metrics/artifacts and use mlflow.evaluate() for standardized evaluation.",
          "Custom models: subclass mlflow.pyfunc.PythonModel to wrap arbitrary logic with a standard predict() interface.",
        ],
      },
      {
        h: "Feature Store (advanced)",
        points: [
          "Feature lookups join features to training data by key; point-in-time lookups avoid future leakage for time-series.",
          "Publish features to an online store for low-latency real-time serving.",
          "Feature Store logs lineage between features, models, and endpoints.",
        ],
      },
      {
        h: "Deployment strategies",
        points: [
          "Batch: score with a registered model in a scheduled job. Streaming: apply the model in a Structured Streaming pipeline. Real-time: Model Serving REST endpoints.",
          "Inference tables log serving requests/responses for monitoring and debugging.",
          "A/B, canary, and shadow deployments compare models safely in production.",
        ],
      },
      {
        h: "Monitoring & lifecycle",
        points: [
          "Monitor data drift (feature distribution change), label/concept drift, and prediction drift; trigger retraining on thresholds.",
          "Lakehouse Monitoring tracks table/data and model quality over time.",
          "Registry webhooks trigger CI/CD actions (tests, deploys) on stage transitions.",
        ],
      },
    ],
    questions: [
      {
        q: "What are MLflow nested runs used for?",
        o: [
          "Serving models",
          "Grouping related child runs (e.g., CV folds or tuning trials) under a parent run",
          "Storing features",
          "Drift detection",
        ],
        a: 1,
        e: "Nested runs organize related runs — such as cross-validation folds or hyperparameter trials — under one parent run for cleaner tracking and comparison.",
        t: "Experimentation",
      },
      {
        q: "To wrap custom pre/post-processing logic in a deployable MLflow model, you:",
        o: [
          "Use AutoML",
          "Subclass mlflow.pyfunc.PythonModel and implement predict()",
          "Register a Feature Store table",
          "Enable autolog",
        ],
        a: 1,
        e: "A custom pyfunc (mlflow.pyfunc.PythonModel with a predict method) packages arbitrary logic behind MLflow's standard interface, so it can be logged, registered, and served like any model.",
        t: "Experimentation",
      },
      {
        q: "A point-in-time feature lookup prevents:",
        o: [
          "Slow training",
          "Data leakage from using feature values that wouldn't have been known at the event time",
          "Model drift",
          "Overfitting only",
        ],
        a: 1,
        e: "Point-in-time joins fetch each feature's value as of the event timestamp, so training doesn't use future information — essential for correct time-series/real-time features.",
        t: "Feature Store",
      },
      {
        q: "Why publish features to an online store?",
        o: [
          "Cheaper batch training",
          "Low-latency feature retrieval for real-time model serving",
          "Better drift detection",
          "Larger training data",
        ],
        a: 1,
        e: "Online stores serve features with millisecond latency so real-time endpoints can look up the same features used in training, keeping consistency at inference time.",
        t: "Feature Store",
      },
      {
        q: "What can Model Registry webhooks trigger?",
        o: [
          "Nothing",
          "Automated actions (tests, notifications, deployments) on events like stage transitions",
          "Feature creation",
          "AutoML runs only",
        ],
        a: 1,
        e: "Registry webhooks fire on model events (e.g., a transition-to-Production request), enabling CI/CD automation such as running validation tests or deploying.",
        t: "Lifecycle",
      },
      {
        q: "Which deployment fits sub-second, per-request predictions for an app?",
        o: ["Batch scoring job", "Structured Streaming inference", "Real-time Model Serving endpoint", "AutoML"],
        a: 2,
        e: "Real-time Model Serving exposes a low-latency REST endpoint for per-request predictions. Batch suits large periodic scoring; streaming suits continuous event pipelines.",
        t: "Deployment",
      },
      {
        q: "What is data drift?",
        o: [
          "Model code changing",
          "A change in the distribution of input features over time vs training data",
          "A registry stage change",
          "A slow endpoint",
        ],
        a: 1,
        e: "Data (feature) drift is when production input distributions diverge from training data, which can degrade model performance and often triggers investigation/retraining.",
        t: "Monitoring",
      },
      {
        q: "Concept (label) drift refers to:",
        o: [
          "Features changing",
          "The relationship between features and the target changing over time",
          "Endpoint latency",
          "Schema changes only",
        ],
        a: 1,
        e: "Concept drift is when the underlying relationship X→y shifts (e.g., customer behavior changes), so a once-accurate model becomes wrong even if feature distributions look similar.",
        t: "Monitoring",
      },
      {
        q: "What do inference tables capture?",
        o: [
          "Training data",
          "Logged serving requests and predictions for monitoring/debugging",
          "Feature definitions",
          "Cluster metrics",
        ],
        a: 1,
        e: "Inference tables automatically log Model Serving requests and responses to Delta, enabling drift monitoring, auditing, and building retraining datasets.",
        t: "Monitoring",
      },
      {
        q: "A shadow deployment does what?",
        o: [
          "Replaces the model instantly",
          "Runs the new model alongside production on real traffic without serving its results, to compare",
          "Deletes the old model",
          "Only works in batch",
        ],
        a: 1,
        e: "Shadow (mirror) deployment sends live traffic to the candidate model without returning its predictions to users, letting you compare behavior safely before promoting.",
        t: "Testing",
      },
      {
        q: "Lakehouse Monitoring is used to:",
        o: [
          "Train models",
          "Track data and model quality/drift over time on Delta tables",
          "Serve endpoints",
          "Register features",
        ],
        a: 1,
        e: "Lakehouse Monitoring computes quality/statistical metrics (including drift) on tables over time, with dashboards and alerts — a managed way to watch data and model health.",
        t: "Monitoring",
      },
      {
        q: "applyInPandas on a grouped Spark DataFrame is useful to:",
        o: [
          "Serve models",
          "Run pandas logic (e.g., train a model per group) in parallel across groups",
          "Register a model",
          "Detect drift",
        ],
        a: 1,
        e: "groupBy(...).applyInPandas(fn, schema) runs a pandas function per group in parallel — ideal for per-entity models or vectorized group computations at scale.",
        t: "Scaling",
      },
      {
        q: "What most directly signals it's time to retrain a model?",
        o: [
          "A new cluster",
          "Monitored drift or a drop in production performance beyond a threshold",
          "A new notebook",
          "More features in the store",
        ],
        a: 1,
        e: "Retraining is typically triggered when monitoring detects significant drift or a performance decline past a set threshold — automatable via alerts/webhooks.",
        t: "Lifecycle",
      },
      {
        q: "Why pin library versions / log the environment with an MLflow model?",
        o: [
          "To increase accuracy",
          "For reproducibility and to avoid dependency mismatches at inference",
          "To reduce drift",
          "To speed training",
        ],
        a: 1,
        e: "MLflow logs the conda/pip environment so the model can be reproduced and served with compatible dependencies, preventing 'works in training, breaks in serving' issues.",
        t: "Production",
      },
      {
        q: "A/B testing two models in production means:",
        o: [
          "Training twice",
          "Routing portions of live traffic to each model and comparing business/quality metrics",
          "Shadowing only",
          "Registering two versions",
        ],
        a: 1,
        e: "A/B testing splits real traffic between models and compares outcomes (conversion, error, latency), giving evidence-based promotion decisions.",
        t: "Testing",
      },
    ],
  },
  {
    slug: "hackerrank-sql-advanced",
    name: "SQL (Advanced)",
    issuer: "HackerRank",
    level: "Advanced",
    blurb:
      "Advanced relational SQL: complex joins, window functions, subqueries and CTEs, aggregation, and query-level problem solving under HackerRank's timed, auto-graded test format.",
    examFormat:
      "Timed, auto-graded coding challenges - multiple SQL problems of increasing difficulty - solutions scored against hidden test cases, not just syntax.",
    roadmap: [
      "Core querying - SELECT, WHERE, GROUP BY/HAVING, ORDER BY, and the different join types (INNER, LEFT/RIGHT, self-join) and when each applies.",
      "Aggregation & grouping - COUNT/SUM/AVG/MIN/MAX combined with GROUP BY, and the distinction between filtering rows (WHERE) vs filtering groups (HAVING).",
      "Subqueries & CTEs - correlated vs non-correlated subqueries, and WITH clauses for breaking complex logic into readable steps.",
      "Window functions - ROW_NUMBER, RANK/DENSE_RANK, LAG/LEAD, and running/partitioned aggregates with OVER (PARTITION BY ... ORDER BY ...).",
      "Set operations & string/date functions - UNION/UNION ALL/INTERSECT, plus common string and date manipulation used in problem-solving challenges.",
      "Query optimization basics - how indexes affect lookup speed, and writing queries that avoid unnecessary full-table scans.",
      "Practice: work timed HackerRank SQL challenges end to end, since the format rewards both correctness and speed under pressure.",
    ],
    notes: [
      {
        h: "Joins",
        points: [
          "INNER JOIN returns only matching rows in both tables; LEFT JOIN keeps all rows from the left table, filling unmatched right-side columns with NULL.",
          "A self-join (aliasing the same table twice) is the standard way to compare rows within one table, e.g. finding employees who earn more than their manager.",
          "Joining on a non-indexed, high-cardinality column is a common cause of slow queries on large tables.",
        ],
      },
      {
        h: "Window functions",
        points: [
          "ROW_NUMBER() assigns a unique sequential number per partition; RANK() leaves gaps after ties, DENSE_RANK() does not.",
          "OVER (PARTITION BY col ORDER BY col2) scopes the window per group without collapsing rows the way GROUP BY does - original row count is preserved.",
          "LAG()/LEAD() read a prior/next row's value within the same partition, the standard way to compute period-over-period differences in SQL.",
        ],
      },
      {
        h: "Subqueries & CTEs",
        points: [
          "A correlated subquery references the outer query's columns and re-runs per outer row - powerful but can be slow on large datasets.",
          "A WITH clause (CTE) doesn't change performance by itself in most engines, but makes multi-step logic readable and reusable within one query.",
          "Prefer a JOIN or window function over a correlated subquery when the same result can be expressed either way - it's usually clearer and often faster.",
        ],
      },
    ],
    questions: [
      {
        q: "Which clause filters groups after aggregation, as opposed to filtering individual rows before grouping?",
        o: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"],
        a: 1,
        e: "WHERE filters rows before aggregation; HAVING filters the resulting groups, e.g. HAVING COUNT(*) > 5.",
        t: "Aggregation",
      },
      {
        q: "A LEFT JOIN between Orders (left) and Customers (right) on customer_id returns 1,200 rows when Orders has 1,000 rows. What does that imply?",
        o: [
          "Some customers placed multiple orders, so the join fan-out increased row count",
          "This is impossible with a LEFT JOIN",
          "200 orders have no matching customer",
          "The Customers table has duplicate rows",
        ],
        a: 0,
        e: "A LEFT JOIN preserves every left-table row; if a joined key matches multiple rows on the right side, the row is duplicated per match - a classic fan-out, not a bug in the join type itself.",
        t: "Joins",
      },
      {
        q: "What's the key difference between RANK() and DENSE_RANK() when two rows tie for the same rank?",
        o: [
          "They behave identically",
          "RANK() skips the next rank number after a tie; DENSE_RANK() does not",
          "DENSE_RANK() skips the next rank number after a tie; RANK() does not",
          "RANK() requires an ORDER BY inside OVER(); DENSE_RANK() does not",
        ],
        a: 1,
        e: "If two rows tie for rank 2, RANK() gives both rank 2 and the next row rank 4 (skipping 3); DENSE_RANK() gives the next row rank 3, with no gap.",
        t: "Window Functions",
      },
      {
        q: "Which SQL construct lets you compare each employee's salary against their own manager's salary using a single table?",
        o: ["A UNION query", "A self-join", "A GROUP BY with HAVING", "A CROSS JOIN"],
        a: 1,
        e: "A self-join aliases the Employees table twice (e.g. e and m), joining e.manager_id = m.employee_id, so each employee row can be compared against their manager's row.",
        t: "Joins",
      },
      {
        q: "What distinguishes a correlated subquery from a regular (non-correlated) subquery?",
        o: [
          "A correlated subquery references a column from the outer query and is logically re-evaluated per outer row",
          "A correlated subquery can only appear in the WHERE clause",
          "A correlated subquery cannot return more than one row",
          "There is no functional difference, only syntax",
        ],
        a: 0,
        e: "A correlated subquery depends on the outer query's current row (e.g. WHERE salary > (SELECT AVG(salary) FROM employees e2 WHERE e2.dept_id = e1.dept_id)), so conceptually it runs once per outer row.",
        t: "Subqueries",
      },
      {
        q: "UNION and UNION ALL both combine result sets from two queries. What's the practical difference?",
        o: [
          "UNION ALL requires matching column names; UNION does not",
          "UNION removes duplicate rows from the combined result; UNION ALL keeps them",
          "UNION is faster because it does less work",
          "UNION ALL only works with numeric columns",
        ],
        a: 1,
        e: "UNION performs an implicit DISTINCT on the combined rows (costing extra work), while UNION ALL simply concatenates result sets, which is faster when duplicates are known not to matter.",
        t: "Set Operations",
      },
      {
        q: "You need the top 3 highest-paid employees per department. Which approach is most direct?",
        o: [
          "GROUP BY department with MAX(salary)",
          "ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC), then filter row_number <= 3",
          "ORDER BY salary DESC LIMIT 3 with no partitioning",
          "A UNION of three separate MAX() queries",
        ],
        a: 1,
        e: "Partitioned ROW_NUMBER() resets the ranking per department, so filtering row_number <= 3 after the window function gives exactly the top 3 per group in one query.",
        t: "Window Functions",
      },
      {
        q: "Why might a query with a WHERE clause on a non-indexed column perform poorly on a large table?",
        o: [
          "SQL cannot filter on non-indexed columns at all",
          "The database must scan every row (a full table scan) since there's no index to jump directly to matching rows",
          "WHERE clauses are always evaluated after ORDER BY, causing delay",
          "Non-indexed columns are stored on a separate, slower disk",
        ],
        a: 1,
        e: "Without an index, the engine can't seek directly to matching rows and instead scans the full table, checking every row against the condition - costly as table size grows.",
        t: "Query Optimization",
      },
      {
        q: "What does a CTE (WITH clause) primarily help with?",
        o: [
          "It guarantees better query performance than a subquery in every database engine",
          "It breaks a complex query into named, readable, reusable steps within a single statement",
          "It permanently stores the result as a new table",
          "It replaces the need for JOINs entirely",
        ],
        a: 1,
        e: "A CTE is mainly a readability/structuring tool - it names an intermediate result set so a multi-step query reads top-to-bottom instead of nesting subqueries.",
        t: "Subqueries",
      },
      {
        q: "LAG(salary) OVER (PARTITION BY dept ORDER BY hire_date) returns what for each row?",
        o: [
          "The maximum salary in the department",
          "The salary of the previous row (by hire_date) within the same department partition",
          "The salary of the next row within the same department partition",
          "The running total of salary within the department",
        ],
        a: 1,
        e: "LAG() looks backward one row (by default) within its ORDER BY sequence, scoped to its PARTITION BY group - here, the previous hire's salary within the same department.",
        t: "Window Functions",
      },
      {
        q: "Which of these finds departments with more than 5 employees, using proper aggregation filtering?",
        o: [
          "SELECT dept, COUNT(*) FROM employees WHERE COUNT(*) > 5 GROUP BY dept",
          "SELECT dept, COUNT(*) FROM employees GROUP BY dept HAVING COUNT(*) > 5",
          "SELECT dept FROM employees ORDER BY COUNT(*) > 5",
          "SELECT dept, COUNT(*) FROM employees GROUP BY dept WHERE COUNT(*) > 5",
        ],
        a: 1,
        e: "Aggregate functions like COUNT(*) can't be used inside WHERE because WHERE filters rows before grouping happens; HAVING is the correct clause to filter after aggregation.",
        t: "Aggregation",
      },
      {
        q: "What's the effect of using COALESCE(discount, 0) in a SELECT over rows where discount can be NULL?",
        o: [
          "It deletes rows where discount is NULL",
          "It returns the first non-NULL value in the list - here, 0 whenever discount is NULL, otherwise the actual discount",
          "It raises an error if discount is NULL",
          "It converts discount to a string",
        ],
        a: 1,
        e: "COALESCE returns the first non-NULL argument from left to right, a common way to substitute a default value for NULLs without a CASE expression.",
        t: "Functions",
      },
      {
        q: "Two queries return the same result: one uses an INNER JOIN, the other uses a WHERE-clause join (comma syntax). What's the main reason to prefer explicit JOIN syntax?",
        o: [
          "Comma-style joins are not valid SQL",
          "Explicit JOIN syntax separates join conditions from filter conditions, which is clearer and less error-prone, especially with outer joins",
          "Comma-style joins always run slower",
          "Explicit JOINs support more than two tables; comma syntax does not",
        ],
        a: 1,
        e: "Both can be semantically equivalent for inner joins in most engines, but explicit JOIN...ON syntax clearly separates 'how tables relate' from 'what rows to keep', and is required (or far less error-prone) for outer joins.",
        t: "Joins",
      },
      {
        q: "A query uses GROUP BY department but also selects employee_name in the SELECT list without aggregating it. What happens in strict standard SQL?",
        o: [
          "It runs fine and returns one row per department with an arbitrary employee_name",
          "It's invalid - every non-aggregated selected column must appear in GROUP BY",
          "It automatically wraps employee_name in MAX()",
          "It returns NULL for employee_name",
        ],
        a: 1,
        e: "Standard SQL (and strict-mode engines like PostgreSQL) require every selected non-aggregated column to be part of GROUP BY, since otherwise which row's employee_name to return per group would be ambiguous.",
        t: "Aggregation",
      },
      {
        q: "What's the purpose of an index on a frequently-queried foreign key column?",
        o: [
          "It prevents duplicate values in that column",
          "It speeds up lookups and joins on that column by avoiding a full table scan",
          "It automatically enforces referential integrity",
          "It reduces the table's storage size",
        ],
        a: 1,
        e: "An index lets the engine seek directly to matching rows instead of scanning the whole table, especially valuable on foreign key columns used repeatedly in JOINs and WHERE filters.",
        t: "Query Optimization",
      },
      {
        q: "Which function would you use to get a running (cumulative) total of sales ordered by date?",
        o: [
          "SUM(sales) GROUP BY date",
          "SUM(sales) OVER (ORDER BY date)",
          "AVG(sales) OVER (PARTITION BY date)",
          "COUNT(sales) OVER (ORDER BY date)",
        ],
        a: 1,
        e: "SUM() as a window function with ORDER BY (and the default frame, rows up to the current row) computes a running total without collapsing the individual rows the way GROUP BY would.",
        t: "Window Functions",
      },
      {
        q: "In a query with both WHERE and HAVING, which is evaluated first?",
        o: ["HAVING, then WHERE", "WHERE, then GROUP BY/aggregation, then HAVING", "They run simultaneously", "It depends on the database engine"],
        a: 1,
        e: "Logical SQL processing order filters rows first (WHERE), then groups and aggregates, then filters those groups (HAVING) - this order holds across standard SQL engines.",
        t: "Aggregation",
      },
      {
        q: "What does INTERSECT return when combining two SELECT queries?",
        o: [
          "All rows from both queries, including duplicates",
          "Only the rows that appear in both result sets",
          "Rows in the first query that are not in the second",
          "A syntax error - INTERSECT isn't standard SQL",
        ],
        a: 1,
        e: "INTERSECT returns only rows present in both result sets (deduplicated), unlike UNION ALL (all rows) or EXCEPT/MINUS (rows in the first but not the second).",
        t: "Set Operations",
      },
      {
        q: "Why can a correlated subquery become a performance problem on a large table?",
        o: [
          "It cannot use indexes at all",
          "Conceptually it re-evaluates once per outer row, which can scale poorly compared to an equivalent JOIN or window function",
          "It always returns incorrect results on tables over 1 million rows",
          "Correlated subqueries are deprecated in modern SQL",
        ],
        a: 1,
        e: "Because a correlated subquery's result depends on the current outer row, many engines execute it row-by-row unless they can rewrite it into a join internally - making an explicit JOIN or window function often the better-performing choice.",
        t: "Query Optimization",
      },
      {
        q: "What's the result of NULL = NULL in standard SQL comparison logic?",
        o: ["TRUE", "FALSE", "NULL (unknown), not TRUE", "A syntax error"],
        a: 2,
        e: "NULL represents an unknown value, so comparing NULL = NULL evaluates to NULL (unknown), not TRUE - which is why IS NULL / IS NOT NULL exist instead of using = NULL.",
        t: "Fundamentals",
      },
    ],
  },
];

/* Merge additional question batches (expansion toward ~100 per cert). */
const extraBanks = [extraQuestions, extraQuestions2, extraQuestions3, extraQuestions4, extraQuestions5, extraQuestions6, extraQuestions7, extraQuestionsML, extraQuestionsML2, scenarioQuestions1, scenarioQuestions2, scenarioQuestions3, extraQuestionsSQL];
for (const m of studyModules) {
  for (const bank of extraBanks) {
    const extra = bank[m.slug];
    if (extra && extra.length) m.questions.push(...extra);
  }
  m.questions = m.questions.map(shuffleOptions);
  const meta = studyMeta[m.slug];
  if (meta) {
    m.about = meta.about;
    m.usage = meta.usage;
    m.image = meta.image ?? `${import.meta.env.BASE_URL}study/${m.slug}.svg`;
    m.images = [
      `${import.meta.env.BASE_URL}study/${m.slug}.svg`,
      `${import.meta.env.BASE_URL}study/${m.slug}-plain.svg`,
    ];
  }
  const meta2 = studyMeta2[m.slug];
  if (meta2) {
    m.layman = meta2.layman;
    m.tips = meta2.tips;
  }
  const projs = studyProjects[m.slug];
  if (projs) {
    const details = studyProjectDetails[m.slug];
    m.projects = projs.map((p, i) => ({
      ...p,
      ...(details && details[i] ? details[i] : {}),
      diagram: `${import.meta.env.BASE_URL}study/projects/${m.slug}-${i + 1}.svg`,
      repo: `https://github.com/AmanDBohra/portfolio/tree/main/project-labs/${m.slug}/p${i + 1}`,
    }));
  }
}
