'use strict';
// Frozen GitHub revisions. Every source is a file at the named commit.
const repositories = {
  "py": {
    "name": "dabeaz-course/practical-python",
    "sha": "93dca856b41c61a0a0f85ae334116e4c125629ea"
  },
  "unix": {
    "name": "missing-semester/missing-semester",
    "sha": "1d695c94ccafdce3f06d6b9dfe3e6f106097693a"
  },
  "pytest": {
    "name": "AutomationPanda/tau-intro-to-pytest",
    "sha": "1751f76f455b6f3709ec1543941afb99efb3f6cf"
  },
  "flask": {
    "name": "pallets/flask",
    "sha": "49943b5a94413a530761350f04e896f76e8d620e"
  },
  "api": {
    "name": "fastapi/fastapi",
    "sha": "48f3584d8bf2326e26b5ccd4fc26156a49e6937b"
  },
  "pw": {
    "name": "microsoft/playwright-python",
    "sha": "aed036309e6c43aba1c5312cf7c9694e1c1eda50"
  },
  "docker": {
    "name": "docker/awesome-compose",
    "sha": "2fee7d3e736cd8a6576bdbc8ac8b85508b5f5959"
  },
  "ci": {
    "name": "actions/starter-workflows",
    "sha": "e3c451d60f119b71caebf13c98ac45da6e15b4b7"
  },
  "ai": {
    "name": "github/awesome-copilot",
    "sha": "ff621dadd3b03a0494ee6cc1ed6a51972288839f"
  },
  "ml": {
    "name": "scikit-learn/scikit-learn",
    "sha": "3426b1c6a974eff135d8a36291f96203fad0a4db"
  },
  "lm": {
    "name": "EleutherAI/lm-evaluation-harness",
    "sha": "2b2c5eab4806f2f54d4131289a6eadb01eb50d69"
  },
  "eval": {
    "name": "promptfoo/promptfoo",
    "sha": "974ae7774a2c245226003a6322ba4eef5cb2bd73"
  },
  "perf": {
    "name": "ai-dynamo/aiperf",
    "sha": "9e90db48bdb5040230b0149987da0b8051b53396"
  },
  "torch": {
    "name": "pytorch/examples",
    "sha": "acc295dc7b90714f1bf47f06004fc19a7fe235c4"
  },
  "gpu": {
    "name": "NVIDIA/cuda-samples",
    "sha": "0ec046d5e99d7214cc8e9fbac2cc1e66f3019878"
  },
  "lc": {
    "name": "neetcode-gh/leetcode",
    "sha": "ef9e530524bdaac99fe58c39669910fa8de96db6"
  }
};
const files = {
 "setup": [
  "py",
  "Notes/00_Setup.md"
 ],
 "hello": [
  "py",
  "Notes/01_Introduction/02_Hello_world.md"
 ],
 "nums": [
  "py",
  "Notes/01_Introduction/03_Numbers.md"
 ],
 "strings": [
  "py",
  "Notes/01_Introduction/04_Strings.md"
 ],
 "lists": [
  "py",
  "Notes/01_Introduction/05_Lists.md"
 ],
 "csv": [
  "py",
  "Notes/01_Introduction/06_Files.md"
 ],
 "func": [
  "py",
  "Notes/01_Introduction/07_Functions.md"
 ],
 "data": [
  "py",
  "Notes/02_Working_with_data/02_Containers.md"
 ],
 "count": [
  "py",
  "Notes/02_Working_with_data/05_Collections.md"
 ],
 "comp": [
  "py",
  "Notes/02_Working_with_data/06_List_comprehension.md"
 ],
 "parse": [
  "py",
  "Notes/03_Program_organization/02_More_functions.md"
 ],
 "errors": [
  "py",
  "Notes/03_Program_organization/03_Error_checking.md"
 ],
 "modules": [
  "py",
  "Notes/03_Program_organization/04_Modules.md"
 ],
 "main": [
  "py",
  "Notes/03_Program_organization/05_Main_module.md"
 ],
 "objects": [
  "py",
  "Notes/04_Classes_objects/01_Class.md"
 ],
 "gen": [
  "py",
  "Notes/06_Generators/03_Producers_consumers.md"
 ],
 "log": [
  "py",
  "Notes/08_Testing_debugging/02_Logging.md"
 ],
 "ut": [
  "py",
  "Notes/08_Testing_debugging/01_Testing.md"
 ],
 "bounce": [
  "py",
  "Work/bounce.py"
 ],
 "balance": [
  "py",
  "Work/mortgage.py"
 ],
 "pcost": [
  "py",
  "Work/pcost.py"
 ],
 "portfolio": [
  "py",
  "Work/Data/portfolio.csv"
 ],
 "invalid": [
  "py",
  "Work/Data/missing.csv"
 ],
 "prices": [
  "py",
  "Work/Data/prices.csv"
 ],
 "report": [
  "py",
  "Work/report.py"
 ],
 "parser": [
  "py",
  "Work/fileparse.py"
 ],
 "shell": [
  "unix",
  "_2026/course-shell.md"
 ],
 "env": [
  "unix",
  "_2026/command-line-environment.md"
 ],
 "git": [
  "unix",
  "_2026/version-control.md"
 ],
 "tools": [
  "unix",
  "_2020/shell-tools.md"
 ],
 "wrangle": [
  "unix",
  "_2020/data-wrangling.md"
 ],
 "debug": [
  "unix",
  "_2026/debugging-profiling.md"
 ],
 "agents": [
  "unix",
  "_2026/agentic-coding.md"
 ],
 "math": [
  "pytest",
  "tests/test_math.py"
 ],
 "acc": [
  "pytest",
  "tests/test_accum.py"
 ],
 "stuff": [
  "pytest",
  "stuff/accum.py"
 ],
 "markers": [
  "pytest",
  "pytest.ini"
 ],
 "tutorial": [
  "flask",
  "examples/tutorial/README.rst"
 ],
 "fixtures": [
  "flask",
  "examples/tutorial/tests/conftest.py"
 ],
 "db": [
  "flask",
  "examples/tutorial/tests/test_db.py"
 ],
 "schema": [
  "flask",
  "examples/tutorial/flaskr/schema.sql"
 ],
 "auth": [
  "flask",
  "examples/tutorial/tests/test_auth.py"
 ],
 "blog": [
  "flask",
  "examples/tutorial/tests/test_blog.py"
 ],
 "posts": [
  "flask",
  "examples/tutorial/flaskr/blog.py"
 ],
 "editform": [
  "flask",
  "examples/tutorial/flaskr/templates/blog/update.html"
 ],
 "client": [
  "api",
  "docs_src/app_testing/tutorial001.py"
 ],
 "http": [
  "api",
  "docs_src/app_testing/app_b/main.py"
 ],
 "contract": [
  "api",
  "docs_src/app_testing/app_b/test_main.py"
 ],
 "nested": [
  "api",
  "docs_src/body_nested_models/tutorial005.py"
 ],
 "overrides": [
  "api",
  "docs_src/dependency_testing/tutorial001.py"
 ],
 "add": [
  "pw",
  "examples/todomvc/mvctests/test_new_todo.py"
 ],
 "edit": [
  "pw",
  "examples/todomvc/mvctests/test_editing.py"
 ],
 "persist": [
  "pw",
  "examples/todomvc/mvctests/test_persistence.py"
 ],
 "routing": [
  "pw",
  "examples/todomvc/mvctests/test_routing.py"
 ],
 "helper": [
  "pw",
  "examples/todomvc/mvctests/utils.py"
 ],
 "compose": [
  "docker",
  "fastapi/compose.yaml"
 ],
 "container": [
  "docker",
  "fastapi/Dockerfile"
 ],
 "service": [
  "docker",
  "fastapi/app/main.py"
 ],
 "workflow": [
  "ci",
  "ci/python-app.yml"
 ],
 "matrix": [
  "ci",
  "ci/python-package.yml"
 ],
 "coverage": [
  "ai",
  "skills/pytest-coverage/SKILL.md"
 ],
 "gap": [
  "ai",
  "skills/test-gap-audit/SKILL.md"
 ],
 "digits": [
  "ml",
  "examples/classification/plot_digits_classification.py"
 ],
 "confusion": [
  "ml",
  "examples/model_selection/plot_confusion_matrix.py"
 ],
 "precision": [
  "ml",
  "examples/model_selection/plot_precision_recall.py"
 ],
 "cv": [
  "ml",
  "examples/model_selection/plot_cv_indices.py"
 ],
 "pitfalls": [
  "ml",
  "doc/common_pitfalls.rst"
 ],
 "threshold": [
  "ml",
  "examples/model_selection/plot_tuned_decision_threshold.py"
 ],
 "lmstart": [
  "lm",
  "README.md"
 ],
 "cli": [
  "lm",
  "docs/interface.md"
 ],
 "arc": [
  "lm",
  "lm_eval/tasks/arc/arc_easy.yaml"
 ],
 "task": [
  "lm",
  "docs/task_guide.md"
 ],
 "newtask": [
  "lm",
  "docs/new_task_guide.md"
 ],
 "prompts": [
  "eval",
  "examples/ollama/promptfooconfig.yaml"
 ],
 "ollama": [
  "eval",
  "examples/ollama/README.md"
 ],
 "assertion": [
  "eval",
  "examples/eval-python-assert/assert.py"
 ],
 "checker": [
  "eval",
  "examples/eval-python-assert/promptfooconfig-external.yaml"
 ],
 "toolspec": [
  "eval",
  "examples/ollama/promptfooconfig.function-calling.yaml"
 ],
 "aiperf": [
  "perf",
  "README.md"
 ],
 "metric": [
  "perf",
  "docs/metrics-reference.md"
 ],
 "repeat": [
  "perf",
  "docs/reproducibility.md"
 ],
 "load": [
  "perf",
  "docs/tutorials/request-rate-concurrency.md"
 ],
 "mock": [
  "perf",
  "tests/aiperf_mock_server/README.md"
 ],
 "net": [
  "torch",
  "mnist/main.py"
 ],
 "mnist": [
  "torch",
  "mnist/README.md"
 ],
 "vector": [
  "gpu",
  "cpp/0_Introduction/vectorAdd/vectorAdd.cu"
 ],
 "vectorread": [
  "gpu",
  "cpp/0_Introduction/vectorAdd/README.md"
 ],
 "matrixmul": [
  "gpu",
  "cpp/0_Introduction/matrixMul/matrixMul.cu"
 ],
 "cuda": [
  "gpu",
  "README.md"
 ],
 "lc1768": [
  "lc",
  "python/1768-merge-strings-alternately.py"
 ],
 "lc217": [
  "lc",
  "python/0217-contains-duplicate.py"
 ],
 "lc242": [
  "lc",
  "python/0242-valid-anagram.py"
 ],
 "lc1": [
  "lc",
  "python/0001-two-sum.py"
 ],
 "lc125": [
  "lc",
  "python/0125-valid-palindrome.py"
 ],
 "lc392": [
  "lc",
  "python/0392-is-subsequence.py"
 ],
 "lc121": [
  "lc",
  "python/0121-best-time-to-buy-and-sell-stock.py"
 ],
 "lc3": [
  "lc",
  "python/0003-longest-substring-without-repeating-characters.py"
 ],
 "lc20": [
  "lc",
  "python/0020-valid-parentheses.py"
 ],
 "lc155": [
  "lc",
  "python/0155-min-stack.py"
 ],
 "lc704": [
  "lc",
  "python/0704-binary-search.py"
 ],
 "lc35": [
  "lc",
  "python/0035-search-insert-position.py"
 ],
 "lc206": [
  "lc",
  "python/0206-reverse-linked-list.py"
 ],
 "lc141": [
  "lc",
  "python/0141-linked-list-cycle.py"
 ],
 "lc56": [
  "lc",
  "python/0056-merge-intervals.py"
 ],
 "lc347": [
  "lc",
  "python/0347-top-k-frequent-elements.py"
 ],
 "lc49": [
  "lc",
  "python/0049-group-anagrams.py"
 ],
 "lc104": [
  "lc",
  "python/0104-maximum-depth-of-binary-tree.py"
 ],
 "lc102": [
  "lc",
  "python/0102-binary-tree-level-order-traversal.py"
 ],
 "lc200": [
  "lc",
  "python/0200-number-of-islands.py"
 ],
 "lc207": [
  "lc",
  "python/0207-course-schedule.py"
 ],
 "lc70": [
  "lc",
  "python/0070-climbing-stairs.py"
 ],
 "lc198": [
  "lc",
  "python/0198-house-robber.py"
 ],
 "lc238": [
  "lc",
  "python/0238-product-of-array-except-self.py"
 ],
 "lc739": [
  "lc",
  "python/0739-daily-temperatures.py"
 ]
};
const repoKey = id=>files[id][0];
const sourcePath = id=>files[id][1];
const sourceURL = id=>{
  const repo=repositories[repoKey(id)];
  return 'https://github.com/'+repo.name+'/blob/'+repo.sha+'/'+sourcePath(id);
};
const rootURL = k=>'https://github.com/'+repositories[k].name;

const guides={
 py:['Practical Python','Follow David Beazley’s exercises in order. Work in the supplied Work directory and keep one local branch for all eight weeks.','First setup from a directory where you keep projects. Use a Mac or Linux terminal with Git and Python 3.11–3.13. The first eight weeks need only the standard library.','git --version\npython3 --version\ngit clone https://github.com/dabeaz-course/practical-python.git\ncd practical-python\ngit switch -c sdet-practice '+repositories.py.sha+'\ncd Work\nls Data'],
 unix:['MIT Missing Semester','Use the lectures and their exercises as a lab manual. Apply them to your Python reports.','Read the linked files online. For Linux-specific commands use a local Linux VM, Ubuntu or a Linux terminal in OrbStack. Work only on disposable copies. macOS has different process tools.','pwd\nid\nuname -s\nbash --version'],
 pytest:['Introduction to pytest','Use the local math and accumulator modules as your starting suite. Inspect each assertion before changing the code.','Clone the selected revision, enter the repository root and use a fresh virtual environment. These two files need only pytest. The repository’s other tests use external sites.','python3 -m venv .venv\n. .venv/bin/activate\npython -m pip install pytest\npython -m pytest tests/test_math.py tests/test_accum.py -v'],
 flask:['Flaskr sample application','Trace fixtures through a real SQLite-backed application. Own the assertions from HTTP response to database row.','In a fresh clone, start at the repository root. Work only in the example. Use its temporary test databases. For browser work follow the README using a new disposable instance.','cd examples/tutorial\npython3 -m venv .venv\n. .venv/bin/activate\npython -m pip install -e ../..\npython -m pip install -e ".[test]"\npython -m pytest tests -q'],
 api:['FastAPI tutorial tests','Derive API behavior from working endpoints. Inspect both the route and its tests before deciding what is missing.','Copy only the linked tutorial files into a new lab folder. Keep app_b together with its __init__.py from the same directory. Run outside FastAPI’s development tree.','python3 -m venv .venv\n. .venv/bin/activate\npython -m pip install fastapi httpx pytest\npython -m pytest app_b/test_main.py -v'],
 pw:['Playwright for Python','Use Microsoft’s TodoMVC tests as patterns for your own local web tests.','From a clone, enter the example folder. The upstream tests use the public TodoMVC demo and need internet. Do repeated or delayed runs only against your own local page.','cd examples/todomvc\npython3 -m venv .venv\n. .venv/bin/activate\npython -m pip install -r requirements.txt\npython -m playwright install chromium\npython -m pytest mvctests/test_new_todo.py --tracing retain-on-failure'],
 docker:['Docker Compose examples','Trace the FastAPI sample from configuration to running container. Test one environmental change at a time.','Use Docker Compose v2 or OrbStack. From a local copy, enter fastapi. Bind the published port to 127.0.0.1 for local work. Stop the sample with docker compose down in the same folder.','cd fastapi\ndocker compose config\ndocker compose up -d --build\ndocker compose ps\ncurl -i http://127.0.0.1:8000/'],
 ci:['GitHub Actions workflows','Compare application and package templates. Adapt their triggers, test selection and matrix to your own suite.','Read the YAML online. In a separate practice repository create .github/workflows/tests.yml. Replace template branch tokens, choose supported Python versions and review action versions before enabling. Start locally.','python -m pytest -q --junitxml=report.xml\ngit status --short\ngit diff'],
 ai:['GitHub Awesome Copilot','Read the coverage and test-gap audit guides. Compare a proposed change against an independent baseline.','Treat the linked files as reading. No extension or skill installation is required. Use an assistant you already have with synthetic code. In your lab virtual environment collect comparable baseline and assisted runs.','python -m pip install coverage\npython -m coverage run --branch -m pytest\npython -m coverage report -m'],
 ml:['scikit-learn examples','Run the source examples on CPU. Extract a repeatable evaluation script with explicit input and output checks.','Use the linked Python files in a separate folder. Install the released package rather than importing from a repository checkout. Record versions. The digits exercise uses a bundled dataset.','python3 -m venv .venv\n. .venv/bin/activate\npython -m pip install scikit-learn matplotlib\npython -c "from sklearn.datasets import load_digits; print(load_digits().data.shape)"'],
 lm:['Language Model Evaluation Harness','Start with the CLI and the actual ARC-Easy definition. Separate a small execution check from a quality claim.','Use a separate Python 3.11 or 3.12 environment. This CPU check downloads public weights and dataset files. Check local space and terms first. Use a new results directory per run.','python3 -m venv .venv\n. .venv/bin/activate\npython -m pip install "lm_eval[hf]"\nlm-eval run --model hf --model_args pretrained=gpt2 --device cpu --tasks arc_easy --limit 5 --output_path ./smoke --log_samples'],
 eval:['Promptfoo evaluations','Adapt the Ollama and Python assertion examples into a local regression suite.','Use a local Ollama instance and an installed compatible model. In your own folder write a local-only YAML using the example structure. Remove hosted providers and hosted grading, review scripts, and test with synthetic inputs. Use a supported Node.js version.','ollama list\nnpx promptfoo --version\nnpx promptfoo eval -c local.yaml --no-cache'],
 perf:['NVIDIA AIPerf','Benchmark serving separately from answer quality. Start with a small local Ollama model or the project’s mock server.','Use Python 3.11–3.13 in a new environment and the model from the README. The real run requires a running Ollama server and downloads the model and tokenizer. Keep synthetic results labeled.','python3 -m venv .venv\n. .venv/bin/activate\npython -m pip install aiperf\nollama pull granite4:350m\naiperf profile --model granite4:350m --streaming --endpoint-type chat --tokenizer ibm-granite/granite-4.0-micro --url http://localhost:11434 --concurrency 1 --request-count 10'],
 torch:['PyTorch examples','Read the MNIST training and evaluation code. Separate model mode, gradient tracking and device selection.','Use the MNIST folder in a local clone and a compatible PyTorch installation. The example downloads MNIST on first use. The CPU smoke test limits the training path.','cd mnist\npython3 -m venv .venv\n. .venv/bin/activate\npython -m pip install torch torchvision\npython main.py --no-accel --dry-run --epochs 1'],
 gpu:['NVIDIA CUDA samples','Inspect the kernel, launch dimensions and CPU reference before considering speed.','Read the pinned samples online. A real run requires a supported NVIDIA GPU, CUDA toolkit and the build steps in the repository. On a Mac, trace the index formula in Python and clearly label it a simulation.','python3 -c "print([(n, (n+255)//256) for n in (1,255,256,257)])"'],
 lc:['NeetCode solutions','Use the Python directory as a reference after attempting the problem yourself. One new problem and one transfer exercise per pair of weeks.','Write and test your solution first. Open the specific comparison file only after recording your own reasoning. Return the following week to solve the variation without a reference.','']
};
const runs={
 1:'python3 bounce.py\npython3 sears.py\ngit status --short',
 2:'python3 mortgage.py',
 3:'python3 -m unittest -v test_symbols.py',
 4:'head -n 3 Data/portfolio.csv\npython3 pcost.py',
 5:'python3 pcost.py Data/portfolio.csv\npython3 pcost.py Data/missing.csv',
 6:'python3 report.py',
 7:'python3 -c "import fileparse"\npython3 pcost.py Data/portfolio.csv',
 8:'python3 -m unittest -v test_stock.py',
 9:'pwd\nid\nfind . -type f -name "*.csv" -print',
 10:'bash -o pipefail -c "python3 pcost.py Data/absent.csv | tee audit.log"\necho $?',
 11:'sort events.log | uniq -c | sort -nr | head',
 12:'git status --short\ngit diff\ngit diff --staged\ngit log --oneline --graph --all',
 13:'python3 -m http.server 8765 --bind 127.0.0.1\n# In a second Linux terminal\nss -ltnp\ncurl -i --max-time 2 http://127.0.0.1:8765/',
 14:'python3 -m cProfile -s cumulative audit.py',
 15:'python -m pytest tests/test_math.py -vv',
 16:'python -m pytest tests/test_accum.py -vv',
 17:'python -m pytest tests/test_db.py --setup-show',
 18:'python -m pytest tests/test_blog.py -k update -vv',
 19:'python -m pytest tests/test_auth.py tests/test_blog.py --collect-only',
 20:'python -m pytest tests/test_blog.py::test_update -vv',
 21:'python -m pytest app_b/test_main.py -v',
 22:'python -m pytest test_nested.py -v',
 23:'python -m pytest tutorial001.py -v',
 24:'python -m pytest mvctests/test_new_todo.py --tracing retain-on-failure',
 25:'python -m pytest mvctests/test_persistence.py --tracing on',
 26:'python3 service.py --mode stale',
 27:'docker compose logs api\ncurl -i http://127.0.0.1:8000/',
 28:'python -m pytest --junitxml=report.xml -q',
 29:'python -m coverage report -m',
 31:'python plot_digits_classification.py',
 32:'python plot_precision_recall.py',
 33:'python plot_cv_indices.py',
 36:'lm-eval ls tasks',
 38:'npx promptfoo eval -c local.yaml --no-cache',
 41:'aiperf profile --help',
 44:'python -m pytest --collect-only',
 46:'docker compose config',
 47:'git log --oneline --graph --all',
 53:'python main.py --no-accel --dry-run --epochs 1'
};
const practiceFiles={3:'Create test_symbols.py with unittest cases for your new normalizer.',11:'Save the generated lines as events.log. The pipeline below only counts identical lines. Adapt the grouping to request IDs.',14:'Save your profiler target as audit.py before running.',22:'Create test_nested.py beside a copy of tutorial005.py. Import app from that module.',23:'Use tutorial001.py from dependency_testing in a separate folder. It is different from the first TestClient example.',26:'Use the unzipped sdet-lab directory. Stop the server with Ctrl+C before switching modes.',38:'Save your own edited Ollama configuration as local.yaml.',44:'Use this collection check once you have created a first set of placeholder tests.'};
