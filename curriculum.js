'use strict';
const stages = [
 [1,8,'Python for test development','Types, control flow, functions, file I/O, CSV, dictionaries, classes, exceptions and automated tests.','A command-line report that identifies rejected rows and reconciles the accepted totals.','code'],
 [9,14,'Linux, Git & debugging','Shell pipelines, paths, permissions, exit status, processes, signals, Git history, logging and resource use.','A reproducible failure with a minimal fix, shell transcript and regression test.','terminal'],
 [15,20,'pytest, SQL & test design','Test selection, fixtures, boundaries, state isolation, database assertions, requirements coverage and defect closure.','A risk-ranked test matrix and a repeatable Flask test suite.','badge'],
 [21,26,'API & browser automation','HTTP behavior, schemas, dependency overrides, locators, browser contexts, asynchronous UI state and traces.','A test framework that distinguishes service failures from UI failures.','window'],
 [27,30,'Containers, CI & AI-assisted QA','Image stages, ports, CI matrices, artifacts, mutation testing and critical review of generated tests.','A pipeline that fails for known defects and quantifies what AI added.','layers'],
 [31,35,'Model validation','Train and test splits, data leakage, precision, recall, thresholds, preprocessing and class-level regressions.','A classifier evaluation with held-out data, actual mistakes and a justified threshold.','chart'],
 [36,43,'LLM quality & performance','Local inference, answer scoring, tool calls, datasets, reproducibility, latency, throughput and workload control.','A paired quality comparison and a separate live performance benchmark.','chip'],
 [44,48,'Release validation','Integrate test layers, reproduce a customer issue, verify a fix and defend a release recommendation.','A single versioned project a reviewer can reproduce from a clean directory.','folder'],
 [49,52,'Technical interviews','Unseen coding, live diagnosis, framework trade-offs, English communication and portfolio review.','Four recorded practice rounds with follow-up work tied to observed weaknesses.','mic'],
 [53,56,'Optional GPU specialization','PyTorch evaluation, device placement, numerical tolerance, CUDA thread indexing and performance.','A comparison that distinguishes CPU-only checks from measured GPU results.','chip']
];
// Source focus, implementation, failure injection, acceptance evidence, and oral defense.
const outline = `
Reproduce a Python failure|python|hello setup bounce|Read the setup guide and sections on variables, loops and indentation. In Exercises 1.5 and 1.6, identify what each loop changes and what stops it.|Complete Work/bounce.py. Start at 100 metres, keep 60% of the previous height and print bounces 1 through 10. Retain full precision until display.|Copy the deliberately broken sears.py from Exercise 1.6 into Work. Run the example unchanged, save the final traceback, locate the bad name and make the smallest repair.|Show ten bounce rows. Rows 1, 2 and 10 round to 60, 36 and 0.6047. Keep the failing traceback and a rerun ending on day 23. Save the diff or both versions.|How do you distinguish a bad loop boundary from a rounding error?
Test a numerical boundary|python|nums balance|Work through Exercises 1.7–1.11. Trace one payment using the principal, monthly interest and repayment before implementing the loop.|Complete mortgage.py and produce a monthly table. Separate the extra-payment policy from the balance update.|Exercise the month just before, at and after each extra-payment boundary. Test a final payment smaller than the normal installment.|Compare two schedules with the same starting balance. The corrected final balance is zero. Include three checked rows and a test for the last payment.|What makes a credible independent check for a computed total?
Normalize input records|python|strings lists|Use Exercises 1.13–1.17 and 1.19–1.24. Predict how split, strip, membership and sorting affect input order.|Write a function that normalizes comma-separated stock symbols and returns the first occurrence of each in original order.|Use spaces, mixed case, repeated commas and two identical values. Check whether changing the result mutates the source list.|For input " aa, IBM,AA,,msft " produce AA, IBM, MSFT in that order. Include empty and already-clean cases.|Which information is lost when you convert a list directly to a set?
Audit a CSV report|python|csv pcost portfolio|Complete Exercises 1.26–1.27 using the supplied portfolio. Identify the header, units and records that repeat a company.|Implement pcost.py. Parse each holding, convert types, calculate each cost and add the rows. Keep repeated holdings.|Compare a version that overwrites each symbol with a version that keeps every record. Show which totals differ.|Reconcile seven holdings, five unique symbols and a total of 44,671.15. Include one independently calculated subtotal and a header-only input.|Why would deduplicating by company name corrupt this report?
Handle malformed rows|python|func invalid portfolio|Follow Exercises 1.29–1.33. Move the calculation into a function, use csv.reader and accept a path from the command line.|Run the same function on portfolio.csv and missing.csv. Record rejected line numbers and reasons separately from the subtotal.|Add a blank row, invalid integer and unavailable file. Decide which errors are recoverable and give unreadable input a failing exit code.|On the supplied missing.csv, report five valid rows, two rejections and a valid subtotal of 27,381.15. The clean total remains unchanged.|When should a partial report block a release?
Reconcile two data sources|python|data count comp report prices|Complete Exercises 2.4–2.6 and 2.18. Read 2.19–2.21 for the filtering step. Compare the holdings and price-file structures.|Represent holdings as dictionaries. Build a symbol-to-price lookup and a separate share-count summary. Join them into a report.|Remove one quote in a temporary copy. Ensure that a missing quote is distinguished from a real zero price and that repeated holdings survive.|Show 150 IBM shares and 250 MSFT shares. Reconcile per-symbol totals with all input rows. Identify every missing symbol.|Which dictionary keys are unique by design and which must accumulate?
Build a reusable parser|python|parse errors modules main parser|Use Exercises 3.3–3.5, 3.8–3.9, 3.11–3.12 and 3.15 as a sequence. Follow the call path from the script to parse_csv.|Refactor the two reports to share fileparse.py. Support selection and type conversion while keeping CLI behavior separate.|Ask for a missing column, pass a wrong field type and import your module into a new interpreter. Detect unwanted printing on import.|Demonstrate a clean import, two independent callers, a useful error with row context and the original report totals.|Where should input validation stop and business policy begin?
Test a stateful component|python|objects ut portfolio|Use Exercises 4.1–4.4 to model a holding. Adapt the testing technique from Exercise 8.1 to this smaller version of Stock.|Write tests for initialization, cost and selling shares. Add a rule that overselling must fail without changing state. Clearly mark it as your extension.|Try selling zero, the whole holding and one share too many. Introduce a one-line defect in the state update and show the failing test.|Deliver a one-command report, six tests, the seeded failure and a passing repair. Record the interface contract and a known limitation.|Why check the state after an exception as well as the exception type?
Navigate a Linux workspace|linux|shell tools|Use the shell lecture and the sections on finding files and code. Work in a disposable Linux directory or Ubuntu VM. Record the shell and current user.|Find every CSV under Work, including a copy in a directory containing spaces. Record owner, permissions and path. Build a repeatable command file.|Run from a different working directory. Remove read permission from one disposable copy as an unprivileged user, inspect it, then restore the original permission.|Show distinct evidence for a missing path and a permission error. The script handles spaces and does not rely on a fixed home directory.|What does execute permission on a directory allow?
Preserve shell failures|linux|env func|Read Streams, Environment variables and Return codes in the command-line environment lecture. Trace stdout, stderr and the process status separately.|Wrap pcost.py in a Bash script that reads its input path from an argument. Send diagnostics to stderr and a stable summary to stdout.|Pipe a failing invocation through tee. Compare the observed status with and without pipefail, then start from an unset optional variable.|A missing input stays red through the pipeline. Show distinct exit codes and captured streams for success, invalid data and missing input.|Why might CI report success with a zero-byte artifact?
Analyze logs with shell tools|linux|wrangle tools log|Study the regular-expression and awk examples, then Exercise 8.2 on logging. Generate local logs containing request ID, severity and duration.|Use grep, awk, sort and uniq to rank errors. Recreate the result with Python and compare the two reports.|Mix two similar severity names, a missing duration and a retry with the same ID. Distinguish an attempt count from an affected-request count.|Report both denominators. A hand-labeled 12-line log and the two implementations agree on their results and rejected lines.|How would you avoid counting one customer incident as five different failures?
Find a regression in Git|linux|git main|Read the Git sections on snapshots, references and branching. Draw your working tree, staged changes, current branch and HEAD.|In your practice repository make a passing test, a regression and two unrelated edits in separate commits. Use git diff and git diff --staged to inspect each boundary.|Switch branches with an unstaged change where Git allows it. Predict which commit will receive the change. Use git bisect with the test to locate the first failure.|Save the graph, first bad SHA, failed assertion and a separate repair commit. Show why a clean checkout reproduces the problem.|Why can uncommitted work follow you to a different branch?
Diagnose a hanging process|linux|env debug|Read Signals and System Call Tracing. Start a loopback-only HTTP server in a disposable directory and map its process ID to its listener.|Use ps, ss and curl with deadlines in Linux. Record evidence for process running, port listening and request completing.|Bind a second process to the same port. Compare its startup error with connecting to an unused port. Stop only your own test process and verify cleanup.|Provide a five-command diagnostic sequence with observations. Distinguish address in use, connection refused and response timeout using a delayed local handler.|What would you check first if the service appears healthy but the test hangs?
Investigate memory growth|linux|debug gen log|Read the memory and CPU profiling sections. Adapt the producer and consumer idea from Exercise 6.8 to a finite file of generated test results.|Measure an eager list and a generator with tracemalloc and a monotonic clock at 10,000 and 100,000 rows. Hold data generation outside the measurement.|Accumulate every rejected row in a list, then bound the sample. Repeat with unique IDs and account for the size of the deduplication set.|Deliver a small table of peak allocation and runtime, identical output counts, a minimal reproduction and a fix. State what tracemalloc misses.|Can an iterator alone guarantee constant memory?
Read a pytest failure|api|math markers|Inspect the math tests, marker definitions, exception assertion and parametrized product table. Run this file alone and note the collected test IDs.|Turn your CSV boundary cases into pytest parameters with descriptive IDs. Add a targeted exception assertion for a missing column.|Break one expected product in a working copy and inspect pytest’s diff. Restore it. Then change product code and distinguish the failure source.|Show the original math file passing and a selected negative test failing for the intended reason. Preserve the node ID and exact rerun command.|How would you know the assertion was wrong instead of the function?
Design independent fixtures|api|acc stuff markers|Trace how the accumulator fixture supplies each test. Read the read-only property and the default argument to add.|Add a test with two independent instances, a sequence of updates and a contract for negative inputs. Separate the existing behavior from a new rule.|Share a mutable accumulator at module scope and run tests in two explicit orders. Capture the first state leak before restoring isolation.|Show a failure caused only by order and ten clean reruns after repair. Justify fixture scope and state ownership.|When could sharing an expensive fixture be safe?
Trace a real application fixture|api|fixtures tutorial db|Set up Flaskr from examples/tutorial. Follow app, client and runner from temporary database construction to context teardown.|Draw the fixture dependency graph and add one test for a second application instance with independent local data.|In a local copy, reuse one temporary database across cases. Show a row leaking to a second case before restoring per-test isolation.|Run the database tests and your new isolation test from a clean scratch directory. Demonstrate teardown on an intentional failure.|Why does a passing test with a reused database sometimes give false confidence?
Check persisted state with SQL|qa|schema blog posts|Read the user and post tables. Trace the post creation and update tests into the Flask view and the commit operation.|Add assertions for row ownership, row count and edited content by querying the test database separately from the HTTP response.|Make an update return success but skip committing it in a local branch. Open a new connection so the test sees persisted state.|A response-only check misses the defect. A fresh read catches it. Attach the SQL, failed assertion and repaired rerun.|Why can a read from the same transaction hide a missing commit?
Translate requirements into a test matrix|qa|auth blog posts|Inspect the registration validation parameters and blog ownership tests. Write explicit product rules for author, another signed-in user and signed-out user.|Build a create, edit and delete matrix for those three roles in local Flaskr. Add a missing-post case and mark the cheapest reliable test layer.|Use a legitimate second sample user on the local fixture. Verify that changing the signed-in user does not alter an existing post without permission.|Document the nine combinations, expected responses, unchanged state where required and two selected automated regressions. Explain any deviations from your assumptions.|Which cases need both a response check and a database check?
Close a customer-reported defect|qa|blog posts git|Pick one edit behavior in Flaskr. Write a short customer report with ambiguous symptoms, then reduce it to one test and one fixture.|Introduce a benign one-line title or body mapping error in a practice branch. Reproduce the faulty edit and trace the request into the saved row.|Challenge the claim that caching is responsible. Compare the response, a new database connection and the same action after a clean restart.|Deliver a bug report with build, steps, expected and actual behavior, severity, root cause, fix and regression test. Show the test on both commits.|What evidence would you give an engineer who cannot reproduce the report?
`.trim();
const systems = `
Map the HTTP contract|api|client http contract|Start with the small TestClient example. Then read app_b’s two handlers and their tests. Compare response models and the in-memory data store.|Write a method, path, precondition, status and body matrix for reading, creating and repeating a request. Run the upstream tests once unchanged.|Remove a required field and submit a duplicate record in independent tests. Reset fake_db between tests and compare with a deliberately shared run.|Show the difference between bad sample header, missing item, duplicate ID and invalid request. Assert the body and stored state alongside the status.|What network behavior remains untested by an in-process client?
Validate nested response data|api|nested client|Trace Item, Image, tags and the path parameter in tutorial005. Predict what is required, optional, deduplicated or normalized.|Write parameterized PUT tests for nested images, duplicate tags, absent optional fields and path conversion. Check error locations separately from messages.|Provide an invalid nested URL, an empty list of tags and numeric text. Record observed conversion behavior before proposing stricter validation.|Preserve eight named cases. Compare unordered tags as sets. For two invalid inputs verify the failing field, status and absence of a false success.|When is implicit coercion acceptable and when does it conceal a client bug?
Control external dependencies|api|overrides contract fixtures|Follow common_parameters into the items and users routes. Identify how the example replaces its dependency and what persists across tests.|Build a yield fixture that snapshots and restores dependency_overrides. Exercise both the original pagination and the replacement output.|Run an override case before a real-defaults case. Remove restoration to reproduce cross-test contamination, then reverse the order.|Show expected defaults and replaced skip and limit for both endpoints. Prove cleanup on assertion failure and include the exact selected tests.|Which check would you keep against the real dependency after adding mocks?
Build a browser test|ui|add helper auth|Read the autouse fixture and accessible locators in the TodoMVC example. Follow how the utility checks persisted state. Run just the new-item module.|Adapt the pattern to your own local Flaskr. Create a unique synthetic account, log in, create a post and verify the visible result.|Skip persistence in a disposable copy. Refresh the page. Determine whether the immediate assertion alone could still pass.|Show the locator strategy, preconditions, cleanup and a trace of a failed assertion. Include one passing clean-control run.|When does waiting for a click finish before the user’s task is complete?
Isolate an intermittent UI failure|ui|edit persist routing|Read the blur, whitespace, reload and history tests. Map which state belongs to the page, the browser context and the server.|Port two behaviors to a local page. Use locator assertions and isolated contexts. Record a trace when a run fails.|Add a small controlled delay in your own app. Compare an immediate read with a retrying expectation. Keep a permanently wrong result as a negative control.|Perform 20 repeated local runs, report failures and preserve one failing trace. The permanent defect must still be detected. Avoid fixed sleeps.|How do you tell a timing problem from a stale application state?
Separate UI and service failures|ui|persist contract editform|Compare the service-level assertions in FastAPI with Playwright’s persistence checks. Read the Flaskr template to choose the outcome users actually see.|Use the local prediction service in the kit. Verify a pair of submitted IDs at HTTP and browser level with one independent label rule.|Repeat the same pair in threshold and stale modes. Correlate the request body, response and visible output for the second prediction.|Attach two traces. One proves the response is wrong and the other proves a correct response was rendered incorrectly. Show the clean mode passing.|What belongs in the shared client, the page object and the business assertion?
Reproduce a container issue|linux|compose container service|Read the Compose target and its Dockerfile before building. Explain which stage runs and where Uvicorn listens. Compare the PORT setting with the actual command.|Bring up the FastAPI example locally. Check the root route, image history, logs and published port. Inspect the running command.|Change only the host-side port in a practice copy. Then change only the PORT environment value. Explain which change actually affects the listener.|Demonstrate a working response before and after the host-port change. Show the observed command, connection error and smallest fix. Stop the example when finished.|What do EXPOSE, container listening address and a published port each control?
Build a CI quality check|linux|workflow matrix markers|Compare the application and package workflow templates. Trace trigger, job permissions, interpreter selection and test command. Identify template placeholders.|In your own practice repository add a Linux workflow for two supported Python versions. Run pytest with JUnit XML and retain reports even after a failure.|Break one expectation, then select no tests. Check the reported status for both conditions before repairing the selection.|Keep a failing run, a green run and a downloadable report. Record exact interpreter versions and prove that zero collected tests did not silently pass.|Which jobs should run on every change and which can run overnight?
Measure AI-generated coverage|qa|coverage agents acc|Read the pytest coverage guide as a review checklist and MIT’s discussion of agent verification. Use a local copy of your Python tests. No agent installation is necessary.|Measure branch coverage first. Ask a coding assistant for additional tests from a synthetic contract. Review the assertions yourself and label generated changes.|Independently plant a wrong threshold, reversed comparison and double increment. Run both the original and assisted tests against each mutation.|Record branches covered, mutations detected out of three, review time and one suggestion you rejected or corrected. Report actual results even when there is no gain.|How could a generated test execute every branch while missing the original defect?
Audit missing tests|qa|gap blog http|Study the audit’s severity and evidence sections. Pick one Flaskr or FastAPI change. Freeze the version and identify a behavior that changed.|Build a matrix of changed rules, risk, existing tests and missing evidence. Ask an assistant to critique your matrix on synthetic code only.|Include a test with a misleading name and a weak assertion. Verify every coverage claim by reading the actual assertion and running a failing variant.|Submit a ranked gap report, two targeted tests, one before-and-after run and a review explaining where the assistant was right or wrong.|Which single test would you prioritize if the team could only add one?
Establish a real model baseline|ml|digits confusion|Study the 8×8 digits dataset, reshape operation, ordered split and classifier. Record what the target means and what one row represents.|Run the example on CPU. Save expected and predicted classes, sample indices and the split policy. Derive a simple majority-class comparison.|Swap two class names only in the reporting layer. Compare raw arrays with displayed labels to catch an evaluation bug.|The confusion matrix sums to the test size. Recompute accuracy by hand from its diagonal. Save three example errors or all if fewer.|Which failures belong to preprocessing, the model or the report?
Choose metrics for costly errors|ml|precision confusion digits|Read the binary section of the precision-recall example. Define the positive class as digit 8 in a local copy of the digits task.|Create a one-vs-rest report. Compute TP, FP, TN and FN directly, then verify precision, recall and F1 against the library.|Compare an always-negative baseline and a split with no positives. Define how the report displays undefined metrics.|Hand-calculate a ten-example fixture. Reconcile it with the scorer and include support, errors and an explicit zero-denominator policy.|How can accuracy rise while more important cases are missed?
Detect data leakage|ml|pitfalls cv digits|Read the inconsistent preprocessing and data leakage sections. Compare the group-aware and ordinary split diagrams in plot_cv_indices.|Give each original image and its synthetic duplicate a common group. Implement a check that their IDs cannot cross the split.|Start from a row-wise split and deliberately fit a transform before splitting. Then use a group split and fit preprocessing only on the training data.|Show an overlap check failing and then passing. Preserve the group IDs, sample counts and seeds. Do not require accuracy to change to establish the defect.|Why might a very stable validation result still be unreliable?
Set a decision threshold|ml|threshold precision|Study the decision-threshold example. Reuse the local digit classifier instead of downloading the medical dataset. Define a cost of five for a miss and one for a false alarm.|Separate training, validation and final test groups. Sweep thresholds on validation scores only, with an explicit rule for ties.|Compare a default threshold with the chosen one. Check the exact boundary and a slice with few positive examples.|Freeze the threshold before opening the final split. Save the cost curve, selected threshold, held-out counts and sensitivity to a different cost ratio.|Why is threshold tuning on the final test set a source of bias?
Create a model regression suite|ml|digits pitfalls confusion|Revisit the digits pipeline. List input shape, type, allowed values, class order and expected behavior under batching.|Add tests for a single item versus a batch, permuted order, repeated inference and invalid dimensions. Build a result file for two fixed configurations.|Change preprocessing for one version. Trace the changed cases back to the input representation and verify independent scoring.|Produce per-class results, paired case differences, raw outputs and a red/green regression. Defend the limits of this small dataset.|Which model invariants should block a release even when the headline score improves?
Run a language-model evaluation|agents|cli lmstart arc|Read the CLI quick start and the ARC-Easy task definition. Trace an answer label into a choice index. Review downloads and hardware requirements before running.|Run a five-example CPU smoke test on the published task. Log individual samples, package versions, the model revision and the exact command.|For one question, reorder options in a local fixture but leave the label mapping stale. Make your check detect the broken mapping.|Recompute the raw accuracy from saved samples and compare with the run. Label the small limit as a pipeline check. It is too small for a model-ranking claim.|What is the difference between a correctly wired evaluator and a useful benchmark?
Design a benchmark dataset|agents|arc task newtask|Trace the task fields for input text, choices, target index, split and metric. Compare raw and length-normalized accuracy definitions.|Write a local multiple-choice task using 30 original synthetic QA incidents and three possible diagnoses. Keep a frozen evaluation subset and a separate development file.|Insert a repeated case, a target outside the choices and one ambiguous question. Validate before inference, then manually inspect five rendered prompts.|Save the task specification, dataset manifest, validation errors and five verified answer mappings. Re-run a corrected sample through the harness.|How would you tell weak model reasoning from a faulty benchmark label?
Compare two prompt versions|agents|ollama prompts cli|Read promptfoo’s Ollama example and identify all configured providers. Create a local-only copy with one installed model and two prompt templates.|Run matched cases for exact event ID and count extraction. Include missing values, zero, decoys and similar names. Pin decoding settings and output limits.|Change the wording of one prompt. Include a sentence with the correct number for the wrong event and check what your existing assertions miss.|Report paired wins, ties, losses and parse errors by slice. Include the same case order and configuration for both runs. Use synthetic data only.|Why is changing the model and the prompt together hard to interpret?
Test the evaluator itself|agents|assertion checker prompts|Read get_assert and the external assertion YAML. Identify the output and context fields and what the example returns on success or failure.|Write an independent Python scorer for exact event_id and integer count. Keep malformed JSON, schema error and wrong answer as distinct statuses.|Build a table with boolean counts, absent fields, duplicated IDs, unknown events and extra prose. Test whether a weak substring scorer passes the wrong result.|Run 12 hand-labeled outputs through both scorers. Reconcile every disagreement and show a test that fails when False is treated as zero.|When is an exact check more trustworthy than asking a second model to judge?
Evaluate tool calls|agents|toolspec ollama assertion|Follow the example’s tool declaration, function-name check and argument check. Sketch a local read-only count lookup with event_id and page number.|Use a compatible model or synthetic traces to build separate checks for selecting the tool, arguments, returned data and final answer. Keep all tools local.|Give the right count for the wrong ID, omit a page, repeat an item and answer an ambiguous request without clarification.|Show a trace-level report for 12 cases and the first failing stage in each. Clearly label fixtures, real calls and any model limitations.|How can a correct final number conceal a broken tool call?
Instrument inference latency|agents|aiperf metric mock|Follow the AIPerf quick start for a local Ollama endpoint. Read how first-token latency, inter-token latency and request throughput are defined.|Warm up separately. Record one streaming run with ten requests, the tokenizer, input lengths, output lengths and achieved request count.|Compare with a deliberately delayed mock or a saved synthetic stream. Verify units and distinguish empty metadata chunks from visible content.|Save raw timings and a summary. Independently verify a sample latency and throughput calculation. Keep mock, cold-start and live results separate.|Why can the time to first token improve while total completion time worsens?
Run a controlled load comparison|agents|load repeat metric aiperf|Read request-rate versus concurrency, including queuing and seed limitations. Define load, latency budget and failure handling before seeing the run.|Use one fixed small local model. Compare concurrency 1 and 2 on matched inputs, with at least 30 measured requests for each setting when hardware permits.|Introduce a slow request in a separate mock run. Compare the mean with the nearest-rank p95. Count failures outside successful latency samples.|Report successful requests per second, p50, p95, error rate, sample counts, raw data and tail uncertainty. Record resource constraints and any incomplete run.|What is the difference between offered load and the number of requests actually completed?
Defend a model release|agents|repeat cli metric assertion|Compare the result formats of the evaluation harness and AIPerf. Decide which quality and performance measurements describe the same candidate.|Evaluate the two prompt variants on 30 held-out synthetic inputs with three repeats. Link quality data to a matching live performance configuration.|Mix in a result from a different model version and remove one case. Make the comparison refuse mismatched data before aggregating.|Submit a benchmark report with paired case results, variation by input, valid timing units, a release rule and an explicit limitation. Use a real model for the final evidence.|Which new measurement would change your recommendation?
`.trim();
const finishLine = `
Specify an inference release|qa|gap http digits|Use the FastAPI item contract and digits example as design references. Define a versioned local endpoint for one 8×8 prediction and its request ID.|Write the schema, class ordering, error contract and an acceptance matrix linking each requirement to a layer and an independent expected result.|Add invalid shape, ambiguous model version, missing score and an unsupported input type to the proposed requirements. Resolve each ambiguity in writing.|Deliver an API contract and at least ten prioritized cases. Every critical risk has a test, owner, expected result and release consequence.|Which contract change needs a new service version?
Implement a vertical test suite|api|client overrides fixtures persist|Reuse the TestClient, dependency-injection and fixture isolation patterns. Keep model scoring, HTTP transport and UI assertions in separate modules.|Implement a minimal local FastAPI endpoint around the frozen classifier and a basic result page. Write one unit, one API and one browser check of a shared case.|Change the model adapter’s label order, then restore it and introduce a display-only error. Run the smallest relevant layer first.|Show one local setup command, a deterministic sample, two distinguishable failure reports and a clean rerun. Keep generated artifacts outside source control.|How would a new developer replace the model without rewriting your entire suite?
Package the framework in CI|linux|compose matrix container workflow|Read the build stages and CI matrix again. List which components require a live model, a browser, generated data or a container.|Package the local API, add readiness polling with a deadline and split fast PR checks from a heavier scheduled run. Save traces and JUnit reports.|Break a port mapping, then remove a fixture file. Verify that setup failures are distinguished from failed predictions and from zero collected tests.|Reproduce both faults from a clean checkout. A passing build must have a nonempty test run, correct service version and accessible test artifacts.|How do you avoid a green pipeline that never ran the real checks?
Investigate a customer regression|qa|debug git persist metric|Pick one symptom in the assembled system, such as the page showing a previous prediction. Freeze a failing revision and record an environment manifest.|Capture the request, service log, model version and rendered state. Use a minimal input and a known-good revision to isolate the first bad change.|Test a competing explanation by bypassing the browser or replaying the same request against the same model. Change one variable at a time.|Submit an English defect report with impact, minimal repro, evidence against the competing cause, fix, regression test and closure criteria.|If a developer says “works on my machine,” which artifact would you send first?
Lead a release review|interview|gap repeat matrix|Review the audit format and reproducibility limits. Set release thresholds for functional correctness, critical slices, latency and failure rate before running.|Bundle the service and model reports in a single versioned manifest. Write a one-page recommendation with a rollback trigger and named follow-up owner.|Remove a mandatory report or replace one model ID. Verify that missing evidence produces an explicit hold or incomplete status.|Hand the project to a peer or run it in a fresh directory. Record a five-minute demo, reproduction result, material limitation and a decision you could defend.|Which risk are you accepting and what observation would make you roll back?
Interview round · Python & DSA|dsa|func parse|Have a peer alter one of the CSV input contracts. Read the public interface only. Prepare examples before opening your editor.|In 35 minutes, write a streaming transform for the changed contract. Explain data structures, errors and complexity while coding.|Add an unseen invalid field and change the identity rule after the first pass. Show that your tests expose the old assumption.|Save runnable code, two boundaries, complexity, actual time and any hints used. Retry an unfamiliar variant on a different day.|What changes if the input is too large to fit in memory?
Interview round · Linux incident|linux|env debug compose|Ask a peer to change one disposable setting in the Compose lab, or use a fresh Linux assessment prompt. Start with the symptom and a failing command.|Take 30 minutes to distinguish a process, mount, permissions or networking cause. Narrate the next command and what each outcome would mean.|Reintroduce the suspected cause after a successful repair. Rule out a green result produced by a disabled test or stale process.|Capture a failing, passing and failing-again sequence. Give a concise explanation with one preventive CI check and two alternatives you rejected.|How would you investigate this with logs only and no shell access?
Interview round · Framework design|api|fixtures overrides routing matrix|Use the Flask, FastAPI, Playwright and CI examples as reference points. Close the examples before the timed design round.|In 45 minutes design a multi-worker suite for a slow inference service. Draw fixture scopes, test data lifecycle, client boundary, CI stages and result retention.|Add a crashed worker and two responses arriving in a different order. Explain who owns cleanup, retry policy and result correlation.|Present a diagram and one runnable example. Defend the first ten tests, expected runtime, what runs on every change and how you classify flakes.|Which part of the design would fail first at ten times the concurrency?
Interview round · AI and application review|interview|arc assertion metric gap|Review the Ho Chi Minh City role against your actual artifacts. Choose a previously unseen evaluation report with a quality gain but a critical slice regression.|In 45 minutes audit the scorer, repeated-case dependence, sample size, latency and missing evidence. Deliver a technical answer and a concise management summary.|Challenge one résumé claim against a real commit. Identify which results came from synthetic data, local inference, independent work and assisted work.|Record a decision to apply or revisit specific skills. Link each claim to a reproducible result. Schedule another attempt only for the weakest areas.|What evidence makes your recommendation credible to someone who did not run the benchmark?
Inspect the PyTorch evaluation loop|ml|net mnist digits|Read the MNIST model, train and test functions. Identify how the framework selects a device, evaluation mode and gradient tracking.|Use the CPU dry run for a small wiring check. Trace input, output and label shapes. Save the seed, device and code version.|Compare repeated inference on a fixed input in training and evaluation mode. Explain the effect of dropout and why disabling gradients is a separate decision.|Show a shape assertion, a repeatability check and a clean explanation of eval versus no_grad. Never report a one-batch smoke check as training performance.|Why can a perfectly valid model give different results on the same input?
Validate numerical agreement|ml|net vector|Compare the PyTorch output checks with the CUDA sample’s approximate comparison. Define absolute and relative tolerances for a small deterministic input.|Compare two dtypes on CPU or the same saved weights on CPU and GPU. Calculate maximum error and whether any class decision changed.|Include an input near zero, an explicit NaN and a deliberate index error. Make sure the comparison detects invalid numbers before tolerance checks.|Report numeric error and label agreement separately. Identify actual devices used and distinguish a precision comparison from a hardware comparison.|How do you choose a tolerance without selecting one after seeing the test output?
Test a CUDA kernel boundary|python|vector vectorread cuda|Follow vecAdd from the global index to the bounds check, allocation, launch and serial comparison. Identify the number of threads per block.|Predict launch coverage for lengths 1, 255, 256 and 257. Run the NVIDIA sample on supported hardware or simulate the indexing in Python on CPU.|In the simulator only, truncate the block count. Identify the first missing element. Restore ceiling division and count writes per element.|Give a table of blocks, launched threads, valid writes and ignored threads. Label each observed or simulated result. A device run must include actual device information.|Why is an exactly divisible input an incomplete kernel test?
Design a GPU validation plan|qa|matrixmul vector cuda|Read the matrix multiplication example’s launch constraints, timing and correctness checks. Identify supported matrix sizes before planning test cases.|Construct a reference matrix and valid small shapes. Compare the sample against a CPU implementation on supported hardware, or draft a dry-run plan identifying what remains untested.|In your CPU reference test, change one row index and verify the comparison flags the right coordinate. Separate initialization, transfer and compute timing in the plan.|Deliver a compatibility matrix, numeric error policy, warm-up plan and explicit skipped-device list. List a next experiment requiring a real GPU.|Which speedup claim would be misleading if data movement were excluded?
`.trim();
const units=[outline,systems,finishLine].join('\n').split('\n').map((row,i)=>{
 const [title,skill,files,focus,build,breakIt,proof,oral]=row.split('|');
 const n=i+1;
 return {n,title,skill,files:files.split(' '),focus,build,breakIt,proof,oral,stage:stages.findIndex(([a,b])=>n>=a&&n<=b)};
});
const drills=`
1768|Two input strings|Trace two unequal lengths. Avoid dropping the suffix.|Interleave two ordered log excerpts and preserve the longer tail.
217|Set membership|Test a duplicate at the end and a stream with no repeats.|Return the first repeated request ID or None in one pass.
242|Frequency maps|Show why equal sets fail when character counts differ.|Compare two unordered sets of test results while preserving duplicate counts.
1|Hash map lookup|Prove the same index cannot be chosen twice. Include [3,3].|Return positions of two request durations matching a fixed budget.
125|Two pointers|Specify case and punctuation rules. Include an all-punctuation string.|Scan without allocating an entire normalized copy.
392|Subsequence scan|Track the next expected symbol. Handle an empty pattern.|Verify an ordered sequence of required steps in a noisy event trace.
121|Running minimum|Explain why an earlier minimum must precede the later value.|Return the timestamps of the largest latency increase in a trace.
3|Sliding window|Trace abba and explain why the left boundary never goes backward.|Find the longest run of requests with distinct IDs.
20|Stack discipline|Test a premature closing symbol and unfinished nesting.|Return the first incorrect closing position in nested test steps.
155|Stack with state|Test two equal minimums. Pop one and check the other survives.|Keep the smallest duration in a stack of active requests.
704|Binary search|State the inclusive search interval and show it shrinks.|Find a failing release in a sorted set of build identifiers.
35|Lower bound|Check insertions before the first, after the last and on an exact match.|Find the first latency bucket reaching a threshold with duplicate values.
206|Linked list reversal|Draw each reference update on a chain of three nodes.|Reverse a chain of test retries and verify no node was lost.
141|Fast and slow pointers|Contrast a repeated node with repeated values.|Detect a cycle in a fixture dependency chain with one successor per node.
56|Interval merging|Sort by start and define whether touching endpoints merge.|Consolidate incident windows and count the total unique time affected.
347|Top k frequencies|Compare full sorting, a heap and buckets. Define tie behavior.|Return the three most common error signatures with deterministic ties.
49|Grouping by a key|Compare a sorted key with a vector of counts.|Group reports by equal multisets of failure codes.
104|Tree depth|Include an empty tree and a chain. Account for call-stack space.|Compute the maximum nesting of a test suite using an explicit stack.
102|Breadth-first search|Record each queue frontier before adding the next level.|Group dependent checks by distance from a common root in a tree.
200|Grid traversal|Clarify adjacency and whether input may be modified.|Count connected patches on a failure heatmap without modifying the input.
207|Dependency graphs|Use an indegree count or a recursion stack to identify a cycle.|Return a valid CI job order or identify an impossible dependency.
70|Dynamic programming|State the recurrence and boundary cases before implementing.|Count valid sequences when one intermediate checkpoint is unavailable.
198|Choose or skip|Decide whether choosing the current entry invalidates the previous one.|Select a highest-value set of non-adjacent test slots and explain the recurrence.
238|Prefix and suffix scans|Test one zero, two zeros and negative values without division.|Write a slow reference and compare against randomized short inputs.
739|Monotonic stack|Use strict comparison on equal values. Show how often each index enters and leaves.|Return the number of samples until latency next increases for each request.
`.trim().split('\n').map((line,i)=>{let [num,topic,check,variant]=line.split('|'),id='lc'+num,slug=sourcePath(id).split('/').pop().slice(5,-3);return {num,topic,check,variant,id,week:3+2*i,slug,name:slug.split('-').map(x=>x[0].toUpperCase()+x.slice(1)).join(' ').replace('Top K','Top K')}});


// Original checks for the assigned sources. Answers are hidden until requested.
const labChecks = [
 [
  "The starter comments describe a 60% rebound. What should rows 1 and 2 contain if you start at 100?",
  "The new heights are 60 and 36. A first row of 100 means the print statement ran before the update. Keep a separate count for the bounce number."
 ],
 [
  "A final balance of 80 earns 1% monthly interest before a scheduled payment of 100. How much should be paid?",
  "Interest is 0.80. Pay 80.80 and finish at zero. Subtracting the entire scheduled payment would create a fictitious negative balance."
 ],
 [
  "Normalize \" b, A,a,,B,c \". What breaks if you use a set as the only output?",
  "The result must retain B, A, C in that order. Use a set to track what you have seen and a list to record each first occurrence. Ignore empty fields after trimming."
 ],
 [
  "Calculate only the two IBM holdings in portfolio.csv. What does a last-row-wins dictionary lose?",
  "50 × 91.10 plus 100 × 70.44 is 11,599.00. Storing only the final IBM row drops 4,555.00. A total holding count can catch the same mistake."
 ],
 [
  "Count the header as physical line 1. Which two records in missing.csv should appear in your rejection report?",
  "Lines 5 and 8 both lack a share count. Their symbols are MSFT and IBM. The other holdings for those same companies remain valid."
 ],
 [
  "If the price file contains a zero quote for GE and no IBM quote, which symbol belongs in a missing-price report?",
  "Only IBM. Check for the presence of a key before using its value. A truthiness test would incorrectly flag GE too."
 ],
 [
  "Your parser accepts a requested subset of column names. Reverse the source header and reorder each row to match it. What should stay constant?",
  "A name-based selection should return the same fields and values in the requested order. A change in totals suggests positional parsing. Test a missing required name separately."
 ],
 [
  "A holding has 8 shares at 2.50. Sell 3 and then attempt to sell 6 under a no-overselling rule. What state should remain?",
  "The first sale leaves 5 shares with cost 12.50. The second sale must fail before changing the share count. Assert both the failure and the state afterward."
 ],
 [
  "A CSV appears in the directory listing but the script cannot read it. What observation separates a wrong working directory from a permission issue?",
  "Check the absolute path and current user. If the absolute path works, inspect the relative path. If it fails, inspect access to the file and search permission on each parent directory."
 ],
 [
  "A Python command exits 2. The final tee command exits 0. What does Bash report for the pipeline?",
  "The default result is 0. With pipefail enabled the rightmost nonzero status is 2. Capture the status immediately, before a later command replaces it."
 ],
 [
  "Your error log has IDs A, A, B and an INFO line for B. What are the two relevant counts?",
  "There are 3 error attempts affecting 2 distinct requests. Filter by the exact severity first. Report both figures so a retry does not look like a second customer."
 ],
 [
  "Stage a change that adds a test. Then edit its assertion again without staging. Which version will an ordinary git commit record?",
  "The staged version. Compare git diff with git diff --staged. The first describes unstaged changes and the second compares the index to the current commit."
 ],
 [
  "The loopback listener is visible and curl connects immediately, but no response bytes arrive before the deadline. Which explanation can you rule out?",
  "This request reached a listening socket. A missing listener cannot explain that observation. Correlate the request with handler logs and compare time to connect against time to first byte."
 ],
 [
  "You switch to a generator but keep a set of every unique request ID. What happens when the input grows to a million unique requests?",
  "Iteration avoids retaining all input rows. The set still grows with the number of distinct IDs. Measure a repeated-ID input and a unique-ID input of the same length."
 ],
 [
  "A test uses pytest.raises(Exception) around a CSV conversion. A misspelled variable now raises NameError. Could your test still pass?",
  "Yes. Ask for the expected exception type and limit the context manager to the failing operation. A NameError should escape a check expecting ValueError."
 ],
 [
  "Two fresh accumulators A and B exist. Call A.add(), A.add(3) and B.add(0). What counts should you observe?",
  "A should be 4 and B should be 0. This tests the default argument, explicit zero and instance isolation. Run the test alone and after another test that changes an accumulator."
 ],
 [
  "The first Flaskr test inserts a row, then fails an assertion after the fixture has yielded. What should the next test see?",
  "A newly seeded database. The fixture tears down its temporary file after the test. Compare database paths inside the two tests and check cleanup after the first test ends."
 ],
 [
  "A Flask update returns a redirect. Its own database connection sees the new title. Has persistence been proved?",
  "No. A connection can read its own uncommitted write. Open an independent connection after the request and compare the saved title and author with the expected values."
 ],
 [
  "Compare a signed-in non-author editing an existing post with an author requesting an absent post. What responses does the sample use?",
  "Flaskr checks for an absent post first and returns 404. An existing post belonging to someone else yields 403. In both cases check that stored data remains unchanged."
 ],
 [
  "The freshly queried row already contains the title in the body column. Should you investigate a browser cache first?",
  "Start with the submitted fields and their mapping into the update statement. The wrong persisted value is present without the browser. Reproduce it with the smallest client request."
 ],
 [
  "Submit an item with a new ID twice to the example app, using the expected sample header. What sequence should you assert?",
  "The sample returns 200 on the initial creation and 409 on the duplicate. Read it back and verify the second request did not overwrite the first. Restore fake_db afterward."
 ],
 [
  "Submit tags [\"qa\",\"qa\",\"api\"] with a valid name and price. What is a stable response check?",
  "Check that there are exactly two tags, qa and api, without expecting a specific ordering. An invalid image URL should be tested separately from duplicate tags."
 ],
 [
  "Pass skip=100 and limit=200 to the example with the override installed. What changes after you clear the override?",
  "The example override fixes skip at 5 and limit at 10. The original dependency honors 100 and 200. Run both orders to catch global state left behind by a test."
 ],
 [
  "A new row appears on the page immediately. Which second observation tells you that the application saved it?",
  "Reload and locate the same unique title. For a server-backed application, repeat the read in a second signed-in context. The TodoMVC demo uses browser-local state, so a fresh context has different expectations."
 ],
 [
  "A fixed delay of 500 ms hides a 200 ms rendering delay. How can you test the robustness of your repair?",
  "Try a longer controlled delay below the assertion deadline and a permanently incorrect response. The first should pass and the second should fail. Keep traces for both."
 ],
 [
  "Submit A at 0.1 and then B at 0.5 to the kit. The second response contains B and label 1, but the screen still shows A. Which test should fail?",
  "The browser assertion for the second ID should fail. The HTTP result matches the clean threshold contract. In threshold mode a score of 0.5 exposes the service error before any rendering."
 ],
 [
  "You set PORT to 9000 in Compose. The supplied container command still passes --port 8000. What should your local mapping be to reach it on host port 9000?",
  "Use 127.0.0.1:9000:8000 in the local copy. The explicit Uvicorn argument keeps the internal listener on 8000. Confirm the running command and query the host port."
 ],
 [
  "A workflow runs pytest against a misspelled selection and collects zero tests. Is the release check complete?",
  "Treat zero selected tests as a failure. Inspect the test count and process exit status. Save the report even on failure and do not let a later successful command mask the failed check."
 ],
 [
  "Coverage rises from 83% to 94%, yet the suite still accepts a double increment. What evidence would you request?",
  "Show which tests exercise the increment and whether any check the resulting count. Compare the original and expanded suites on that same fault. Executing a line alone cannot establish correctness."
 ],
 [
  "A code change touches a popular success path and a rarely used error path that can discard data. Which gap should you close first?",
  "Rank likelihood and impact separately. A reproducible data loss may warrant higher priority. Link the chosen behavior to a specific test, the failure it would catch and the remaining exposure."
 ],
 [
  "Flatten 12 digit images of size 8 × 8 for the classifier. What input shape and output length should your test expect?",
  "The feature matrix is 12 × 64. Expect 12 predictions with the original row identities preserved. A 64 × 12 input would swap features with examples."
 ],
 [
  "For ten samples, suppose there are 3 true positives, 1 false positive, 2 false negatives and 4 true negatives. Calculate precision and recall.",
  "Precision is 3/4 or 75%. Recall is 3/5 or 60%. When predicting no positives, precision has a zero denominator. Specify the reporting convention in advance."
 ],
 [
  "An original image is in training and a slightly altered version is in testing. Does a unique row ID comparison catch this?",
  "It can miss the overlap. Assign both images the same source-group ID and check for zero shared groups across partitions. Fit preprocessing only on training data."
 ],
 [
  "A miss costs 5 and a false alarm costs 1. Threshold A has 1 miss and 6 false alarms. B has 2 misses and 2 false alarms. Which wins on validation?",
  "A costs 11 and B costs 12. Freeze A after validation, then report its result on untouched test data. Changing the choice after reading test results would bias the estimate."
 ],
 [
  "A deterministic model predicts [2,5,8] for [A,B,C]. What should it return for [C,A,B] when batching has no cross-example effect?",
  "Expect [8,2,5]. Compare by stable sample ID after restoring the order. This catches responses paired with the wrong input even if overall class frequencies match."
 ],
 [
  "ARC choices carry labels B, D, A, C and the answer key is A. Which zero-based target index should the task use?",
  "Index 2. The task looks up the label in the supplied choice order. Assuming that A always maps to zero gives an incorrect target for this example."
 ],
 [
  "Two benchmark items differ only in punctuation. One is for prompt development, the other is held out. How could that distort the result?",
  "The second item may measure memorization of an example already used for tuning. Group near-duplicates before splitting. Save a versioned manifest of IDs for each partition."
 ],
 [
  "Prompt A succeeds on 8 of 10 cases and B on 9. Does B necessarily fix one case without introducing a regression?",
  "No. B could fix both of A’s misses and break one of A’s successes. Compare outcomes by case ID and inspect every changed case."
 ],
 [
  "The expected result is E-12. A response contains E-123. What should an exact ID evaluator return?",
  "Fail. A substring match would incorrectly pass. Unit-test the scorer on valid, malformed, longer and absent IDs before scoring model responses."
 ],
 [
  "A model calls the right lookup function with page \"2\" while the declared schema requires an integer. Should a strict test pass?",
  "No. Check the name, argument structure, required fields, types and allowed values independently. Use a recorded call and validate it before executing any function."
 ],
 [
  "A streaming request starts at 0 ms. Role metadata arrives at 35 ms, the first text at 120 ms and the last text at 420 ms. What is first-text latency?",
  "120 ms under a first-nonempty-text definition. The generation span after that point is 300 ms. Record whether your benchmark counts metadata, final markers or only text."
 ],
 [
  "In 20 successful requests, 19 take 100 ms and one takes 2,100 ms. Compare the mean with the nearest-rank p95.",
  "The mean is 200 ms. The 19th sorted observation is 100 ms, so the nearest-rank p95 is 100 ms. Keep the maximum and sample count beside it. A small sample can hide tail behavior."
 ],
 [
  "A paired run has 30 baseline IDs and 29 candidate IDs. Both versions show 90% or better on the rows they returned. Can you release from this table?",
  "Resolve the missing ID and verify configuration identity first. A timeout is a measured failure, while a lost record is a data-quality problem. Apply the declared policy before aggregating."
 ],
 [
  "A prediction request contains 64 numbers arranged as 4 rows of 16. Should an 8 × 8 endpoint accept it?",
  "Reject it if the contract specifies exactly eight rows of eight values. A total element count is insufficient. Assert the error and that the model was never invoked."
 ],
 [
  "The saved model and API agree on label 8. The visible page shows 3 with the correct request ID. Which layer should you inspect next?",
  "Compare the response captured by the browser with the rendered label. If the response is 8, inspect the client mapping. Keep the unit and API tests as passing controls."
 ],
 [
  "The container is running but its readiness route returns 503 for 8 seconds. How should the test harness behave?",
  "Poll a readiness condition until a bounded deadline. Verify the served version before predictions. Keep a separate setup error for readiness failure instead of recording model accuracy as zero."
 ],
 [
  "A customer sees an old result after sending two requests quickly. The second response arrived before the first. Which timeline belongs in your report?",
  "List each request ID, send time, completion time and UI update. Force the same order with a controlled delay. Confirm the specified latest-request rule, then reverse the completion order as a control."
 ],
 [
  "Overall quality improves by 2 points but the agreed critical class falls below its minimum recall. What should your decision say?",
  "Hold the release under that rule. Include affected case IDs, the threshold, measured recall, sample count, owner, corrective action and the condition for reconsideration."
 ],
 [
  "A stream contains two different runs, both with case ID 7. The rule says to keep the first result per run and case. How many results survive?",
  "Two. Use the pair as the identity and check repetition within each run. Extra memory grows with the number of distinct pairs. Explain the trade-off if the input no longer fits in memory."
 ],
 [
  "A request inside the container succeeds, yet a host request fails immediately. What would you inspect before changing prediction logic?",
  "Check the bound address inside the container, the actual listener port and host publication. Compare the published host endpoint with the failed command. Use a successful in-container request as the control."
 ],
 [
  "Four workers reuse the same database row and browser account. The suite fails only in parallel. What design change tests your hypothesis?",
  "Give each worker its own data namespace and browser context, then repeat the same seed and worker count. Cross-check the logs for shared files, ports and teardown races."
 ],
 [
  "You report that a candidate is faster, but one run used shorter outputs. What is missing from the comparison?",
  "Match prompts, decoding, output lengths, load, hardware and warm-up conditions. State which finding the original evidence supports, what remains uncertain and what experiment you would run next."
 ],
 [
  "A model contains dropout. You enter a no-gradient block but leave training mode enabled. Are identical repeated predictions guaranteed?",
  "No. Gradient tracking and training mode are separate controls. Switch to evaluation mode and compare repeated outputs on fixed inputs. Check for other sources of nondeterminism too."
 ],
 [
  "A reference value is zero and the observed result is 0.000001. Can a relative tolerance alone permit that difference?",
  "No under an error bound of absolute tolerance plus relative tolerance times the reference magnitude. Use an independently justified absolute tolerance near zero and check finiteness first."
 ],
 [
  "With 256 threads per block and 257 elements, how many threads should launch and how many should write?",
  "Launch 2 blocks or 512 threads. Exactly 257 should write and 255 should skip. Rounding down to one block misses index 256 in a zero-based array."
 ],
 [
  "With a 32-wide tile, multiply a 32 × 64 matrix by a 64 × 32 matrix of ones. What should the output look like?",
  "Expect a 32 × 32 matrix. If both inputs are all ones, each result is 64. Add an asymmetric input to catch swapped indices that an all-ones reference would miss."
 ]
];
const codeChecks = [
 [
  "\"ab\" and \"pqr\"",
  "Write a row for each position. Append a character only if that string still has one.",
  "\"apbqr\" comes from a+p, then b+q, then r. A loop stopping at the shorter length loses r."
 ],
 [
  "[2, 5, 2]",
  "Ask whether this number has appeared before adding it.",
  "True. The final 2 repeats the first one. [2,5] is false."
 ],
 [
  "\"aab\" and \"abb\"",
  "Count occurrences for each character. Compare how many a’s each input needs.",
  "False. Both strings use the same letters, but their counts differ."
 ],
 [
  "[3,3] with target 6",
  "For each value, ask which earlier value would complete the sum.",
  "Indices [0,1] work. Looking up a complement after saving the current index can accidentally pair index 0 with itself."
 ],
 [
  "\"R, 2 r\"",
  "Move inward past punctuation. Compare with consistent casing.",
  "True. The normalized sequence r2r reads the same in both directions."
 ],
 [
  "\"ac\" within \"abc\"",
  "Advance the pointer for the shorter string only when the characters match.",
  "True. The positions of a and c increase. \"ca\" is false even though both letters occur."
 ],
 [
  "[8,2,6,1]",
  "Track the cheapest earlier purchase at every possible sale.",
  "The best profit is 4 from buying at 2 and selling at 6. The 1 arrives too late."
 ],
 [
  "\"abba\"",
  "Track where the active substring starts. Can a repeated character outside it matter?",
  "Length 2. When the last a arrives, the first a is already outside the window. Moving the start backward would wrongly include both b’s."
 ],
 [
  "\"([)]\"",
  "What opening symbol must a closing parenthesis match right now?",
  "False. At the third character the most recent open symbol is a square bracket. Total counts alone cannot detect the mismatch."
 ],
 [
  "Push 4, 1, 1. Pop once and query the minimum.",
  "Retain the minimum associated with each stack depth.",
  "The minimum is still 1. A second pop restores 4."
 ],
 [
  "Find 6 in [1,3,5,7].",
  "Write the inclusive left and right boundaries after each comparison.",
  "Return -1. The search interval eventually becomes empty. For a target of 7, return index 3."
 ],
 [
  "Insert 4 into [1,3,5,7].",
  "Look for the first position whose value is at least the target.",
  "Return 2. Insertion at index 2 places 4 between 3 and 5. For 9 the result is 4."
 ],
 [
  "Nodes A → B → C → null",
  "Save the next node before changing the current node’s outgoing reference.",
  "Return C → B → A → null. Check that the old head terminates the chain."
 ],
 [
  "Two distinct nodes both hold 4. The second points to null.",
  "Track node identity. Imagine one pointer taking two steps and another taking one.",
  "False. Matching values do not make a cycle. Point the second node back to the first and the result becomes true."
 ],
 [
  "[[5,7],[1,3],[3,6]]",
  "Sort by starting value. Decide what happens when one interval starts at the previous end.",
  "The result is [[1,7]]. The touching intervals merge and the larger interval overlaps [5,7]."
 ],
 [
  "[2,2,1,3,3,3] with k = 2",
  "Count first. Does ordering by numeric value solve the right problem?",
  "The two most frequent values are 3 and 2. Accept either order."
 ],
 [
  "[\"tea\",\"ate\",\"eat\",\"at\"]",
  "Find a key that stays the same under a permutation of letters.",
  "The first three form one group. \"at\" is a separate group. Compare groups independently of output ordering."
 ],
 [
  "A root with just a right child and a right grandchild",
  "What should an empty subtree contribute to height measured in nodes?",
  "Depth 3. An empty tree has depth 0. A single node gives 1."
 ],
 [
  "Root 8 has children 2 and 7. Only 2 has a child, 5.",
  "Freeze the current queue length before processing a level.",
  "Return [[8],[2,7],[5]]. The new child belongs to the next level."
 ],
 [
  "Rows \"10\" and \"01\"",
  "Visit only horizontal and vertical neighbors, marking land when discovered.",
  "Two islands. The two land cells touch only at a corner."
 ],
 [
  "2 courses with prerequisites [[1,0],[0,1]]",
  "Count unmet prerequisites and find a course you can start.",
  "False. Neither can begin. Removing either dependency makes both courses possible."
 ],
 [
  "4 steps with moves of size 1 or 2",
  "Group the paths by the size of the last move.",
  "Five paths. Three arrive from step 3 and two from step 2."
 ],
 [
  "[2,7,9,3,1]",
  "Compare skipping the current house with taking it plus the best result two positions earlier.",
  "The maximum is 12 from 2 + 9 + 1. Choosing the largest adjacent pair violates the rule."
 ],
 [
  "[2,0,4]",
  "Compute the products strictly before and after each position.",
  "[0,8,0]. Only the middle position excludes the zero."
 ],
 [
  "[70,70,72,69]",
  "Keep the indices still waiting for a strictly warmer day.",
  "[2,1,0,0]. The equal temperature on day 2 does not resolve day 1."
 ]
];
