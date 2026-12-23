'use strict';
// Bổ sung nguồn khóa theo commit cho phiên bản tích hợp.
Object.assign(repositories,{
 "cp": {
  "name": "python/cpython",
  "sha": "096a7a6a5d7683234934428ed877ef5c360c3fa1"
 },
 "hf": {
  "name": "huggingface/transformers",
  "sha": "fe275240f1d891e3411c1d688cfeb14dab5f3a6e"
 },
 "mf": {
  "name": "mlflow/mlflow",
  "sha": "620972cc316fa64c6f6e2bd69edc85f4540cc9b8"
 },
 "mcp": {
  "name": "modelcontextprotocol/python-sdk",
  "sha": "528341bdd3b0a60b68823050865b18243e6c49ac"
 }
});
Object.assign(files,{
 "jsonio": [
  "cp",
  "Doc/library/json.rst"
 ],
 "pathlib": [
  "cp",
  "Doc/library/pathlib.rst"
 ],
 "logger": [
  "cp",
  "Doc/library/logging.rst"
 ],
 "dataobj": [
  "cp",
  "Doc/library/dataclasses.rst"
 ],
 "subproc": [
  "cp",
  "Doc/library/subprocess.rst"
 ],
 "asyncio": [
  "cp",
  "Doc/library/asyncio-task.rst"
 ],
 "locks": [
  "cp",
  "Doc/library/asyncio-sync.rst"
 ],
 "thr": [
  "cp",
  "Doc/library/threading.rst"
 ],
 "proc": [
  "cp",
  "Doc/library/multiprocessing.rst"
 ],
 "webhttp": [
  "cp",
  "Doc/library/http.client.rst"
 ],
 "sqlite": [
  "cp",
  "Doc/library/sqlite3.rst"
 ],
 "iters": [
  "cp",
  "Doc/library/itertools.rst"
 ],
 "stats": [
  "cp",
  "Doc/library/statistics.rst"
 ],
 "mem": [
  "cp",
  "Doc/library/tracemalloc.rst"
 ],
 "context": [
  "cp",
  "Doc/library/contextlib.rst"
 ],
 "mocking": [
  "cp",
  "Doc/library/unittest.mock.rst"
 ],
 "sockets": [
  "cp",
  "Doc/library/socket.rst"
 ],
 "llama": [
  "hf",
  "src/transformers/models/llama/modeling_llama.py"
 ],
 "generation": [
  "hf",
  "docs/source/en/generation_strategies.md"
 ],
 "tokens": [
  "hf",
  "docs/source/en/tokenizer_summary.md"
 ],
 "kv": [
  "hf",
  "docs/source/en/kv_cache.md"
 ],
 "quant": [
  "hf",
  "docs/source/en/quantization/overview.md"
 ],
 "mcpstart": [
  "mcp",
  "README.md"
 ],
 "mcpc": [
  "mcp",
  "src/mcp/client/session.py"
 ],
 "mcpt": [
  "mcp",
  "src/mcp/types/methods.py"
 ],
 "mlstart": [
  "mf",
  "README.md"
 ],
 "mltracking": [
  "mf",
  "examples/sklearn_logistic_regression/train.py"
 ],
 "lc1768": [
  "lc",
  "python/1768-merge-strings-alternately.py"
 ],
 "lc58": [
  "lc",
  "python/0058-length-of-last-word.py"
 ],
 "lc14": [
  "lc",
  "python/0014-longest-common-prefix.py"
 ],
 "lc27": [
  "lc",
  "python/0027-remove-element.py"
 ],
 "lc26": [
  "lc",
  "python/0026-remove-duplicates-from-sorted-array.py"
 ],
 "lc66": [
  "lc",
  "python/0066-plus-one.py"
 ],
 "lc88": [
  "lc",
  "python/0088-merge-sorted-array.py"
 ],
 "lc13": [
  "lc",
  "python/0013-roman-to-integer.py"
 ],
 "lc28": [
  "lc",
  "python/0028-find-the-index-of-the-first-occurrence-in-a-string.py"
 ],
 "lc238": [
  "lc",
  "python/0238-product-of-array-except-self.py"
 ],
 "lc53": [
  "lc",
  "python/0053-maximum-subarray.py"
 ],
 "lc121": [
  "lc",
  "python/0121-best-time-to-buy-and-sell-stock.py"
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
 "lc49": [
  "lc",
  "python/0049-group-anagrams.py"
 ],
 "lc383": [
  "lc",
  "python/0383-ransom-note.py"
 ],
 "lc205": [
  "lc",
  "python/0205-isomorphic-strings.py"
 ],
 "lc290": [
  "lc",
  "python/0290-word-pattern.py"
 ],
 "lc202": [
  "lc",
  "python/0202-happy-number.py"
 ],
 "lc36": [
  "lc",
  "python/0036-valid-sudoku.py"
 ],
 "lc128": [
  "lc",
  "python/0128-longest-consecutive-sequence.py"
 ],
 "lc125": [
  "lc",
  "python/0125-valid-palindrome.py"
 ],
 "lc392": [
  "lc",
  "python/0392-is-subsequence.py"
 ],
 "lc167": [
  "lc",
  "python/0167-two-sum-ii-input-array-is-sorted.py"
 ],
 "lc283": [
  "lc",
  "python/0283-move-zeroes.py"
 ],
 "lc11": [
  "lc",
  "python/0011-container-with-most-water.py"
 ],
 "lc15": [
  "lc",
  "python/0015-3sum.py"
 ],
 "lc344": [
  "lc",
  "python/0344-reverse-string.py"
 ],
 "lc3": [
  "lc",
  "python/0003-longest-substring-without-repeating-characters.py"
 ],
 "lc209": [
  "lc",
  "python/0209-minimum-size-subarray-sum.py"
 ],
 "lc567": [
  "lc",
  "python/0567-permutation-in-string.py"
 ],
 "lc424": [
  "lc",
  "python/0424-longest-repeating-character-replacement.py"
 ],
 "lc438": [
  "lc",
  "python/0438-find-all-anagrams-in-a-string.py"
 ],
 "lc1456": [
  "lc",
  "python/1456-maximum-number-of-vowels-in-a-substring-of-given-length.py"
 ],
 "lc20": [
  "lc",
  "python/0020-valid-parentheses.py"
 ],
 "lc155": [
  "lc",
  "python/0155-min-stack.py"
 ],
 "lc739": [
  "lc",
  "python/0739-daily-temperatures.py"
 ],
 "lc150": [
  "lc",
  "python/0150-evaluate-reverse-polish-notation.py"
 ],
 "lc232": [
  "lc",
  "python/0232-implement-queue-using-stacks.py"
 ],
 "lc71": [
  "lc",
  "python/0071-simplify-path.py"
 ],
 "lc704": [
  "lc",
  "python/0704-binary-search.py"
 ],
 "lc35": [
  "lc",
  "python/0035-search-insert-position.py"
 ],
 "lc69": [
  "lc",
  "python/0069-sqrtx.py"
 ],
 "lc74": [
  "lc",
  "python/0074-search-a-2d-matrix.py"
 ],
 "lc153": [
  "lc",
  "python/0153-find-minimum-in-rotated-sorted-array.py"
 ],
 "lc33": [
  "lc",
  "python/0033-search-in-rotated-sorted-array.py"
 ],
 "lc206": [
  "lc",
  "python/0206-reverse-linked-list.py"
 ],
 "lc21": [
  "lc",
  "python/0021-merge-two-sorted-lists.py"
 ],
 "lc141": [
  "lc",
  "python/0141-linked-list-cycle.py"
 ],
 "lc876": [
  "lc",
  "python/0876-middle-of-the-linked-list.py"
 ],
 "lc19": [
  "lc",
  "python/0019-remove-nth-node-from-end-of-list.py"
 ],
 "lc104": [
  "lc",
  "python/0104-maximum-depth-of-binary-tree.py"
 ],
 "lc100": [
  "lc",
  "python/0100-same-tree.py"
 ],
 "lc226": [
  "lc",
  "python/0226-invert-binary-tree.py"
 ],
 "lc102": [
  "lc",
  "python/0102-binary-tree-level-order-traversal.py"
 ],
 "lc543": [
  "lc",
  "python/0543-diameter-of-binary-tree.py"
 ],
 "lc110": [
  "lc",
  "python/0110-balanced-binary-tree.py"
 ],
 "lc98": [
  "lc",
  "python/0098-validate-binary-search-tree.py"
 ],
 "lc199": [
  "lc",
  "python/0199-binary-tree-right-side-view.py"
 ],
 "lc200": [
  "lc",
  "python/0200-number-of-islands.py"
 ],
 "lc695": [
  "lc",
  "python/0695-max-area-of-island.py"
 ],
 "lc994": [
  "lc",
  "python/0994-rotting-oranges.py"
 ],
 "lc133": [
  "lc",
  "python/0133-clone-graph.py"
 ],
 "lc207": [
  "lc",
  "python/0207-course-schedule.py"
 ],
 "lc210": [
  "lc",
  "python/0210-course-schedule-ii.py"
 ],
 "lc347": [
  "lc",
  "python/0347-top-k-frequent-elements.py"
 ],
 "lc703": [
  "lc",
  "python/0703-kth-largest-element-in-a-stream.py"
 ],
 "lc215": [
  "lc",
  "python/0215-kth-largest-element-in-an-array.py"
 ],
 "lc1046": [
  "lc",
  "python/1046-last-stone-weight.py"
 ],
 "lc70": [
  "lc",
  "python/0070-climbing-stairs.py"
 ],
 "lc746": [
  "lc",
  "python/0746-min-cost-climbing-stairs.py"
 ],
 "lc198": [
  "lc",
  "python/0198-house-robber.py"
 ],
 "lc62": [
  "lc",
  "python/0062-unique-paths.py"
 ],
 "lc322": [
  "lc",
  "python/0322-coin-change.py"
 ],
 "lc300": [
  "lc",
  "python/0300-longest-increasing-subsequence.py"
 ],
 "lc56": [
  "lc",
  "python/0056-merge-intervals.py"
 ],
 "lc57": [
  "lc",
  "python/0057-insert-interval.py"
 ],
 "lc435": [
  "lc",
  "python/0435-non-overlapping-intervals.py"
 ],
 "lc452": [
  "lc",
  "python/0452-minimum-number-of-arrows-to-burst-balloons.py"
 ]
});
Object.assign(guides,{
 cp:['Python Standard Library','Đọc tài liệu và ví dụ của CPython 3.12 về JSON, tiến trình, I/O, SQLite và asyncio.','Mở file .rst trên GitHub. Chạy ví dụ trong thư mục lab riêng bằng Python 3.12. Không cần biên dịch CPython.','python3 --version\npython3 -m venv .venv\nsource .venv/bin/activate\npython -m unittest discover -v'],
 hf:['Hugging Face Transformers','Theo dấu token, attention, sinh văn bản, KV cache và lượng tử hóa.','Chỉ đọc file cấu hình và đoạn hàm được giao. Dùng tensor nhỏ và mô hình cục bộ đã kiểm tra. Đọc giấy phép trước khi tải trọng số.','python3 -m venv .venv\nsource .venv/bin/activate\npython -m pip install torch transformers\npython -m pip freeze > versions.txt'],
 mcp:['MCP Python SDK','Đọc hợp đồng công cụ và luồng client. Dùng một máy chủ đọc dữ liệu giả qua stdio.','Khởi đầu từ quickstart của SDK trong môi trường riêng. Ghép phiên bản thư viện với tài liệu của chính bản đó. Chỉ chạy công cụ tự viết trong lab, không dùng tài khoản thật.','python3 -m venv .venv\nsource .venv/bin/activate\npython -m pip install "mcp[cli]"\npython -m pip show mcp'],
 mf:['MLflow','Theo dõi cấu hình, metric, phiên bản mô hình và quy trình phát hành.','Dùng kho thí nghiệm cục bộ riêng cho lab. Không ghi bí mật hoặc dữ liệu cá nhân vào artifact.','python3 -m venv .venv\nsource .venv/bin/activate\npython -m pip install mlflow scikit-learn numpy\nmlflow ui --host 127.0.0.1 --port 5001']
});
const standards=[
 ['NVIDIA · JR2029943','https://nvidia.wd5.myworkdayjobs.com/en-US/NVIDIAExternalCareerSite/job/SWQA-Test-Developer-Engineer--SDET_JR2029943','JD tham chiếu tại TP.HCM. Kiểm tra tình trạng tuyển dụng và yêu cầu khi nộp hồ sơ.'],
 ['Google Cloud · Professional ML Engineer','https://cloud.google.com/learn/certification/machine-learning-engineer','Dữ liệu, mô hình, triển khai, tự động hóa, quan sát và quản trị.'],
 ['Microsoft Learn · AI-103','https://learn.microsoft.com/en-gb/credentials/certifications/resources/study-guides/ai-103','Ứng dụng AI, truy xuất, công cụ, đánh giá và vận hành agent.'],
 ['NIST · AI Risk Management Framework','https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf','Lập hồ sơ rủi ro, định phạm vi sử dụng và phân công người chịu trách nhiệm.'],
 ['NVIDIA · AIPerf metrics','https://docs.nvidia.com/aiperf/reference/ai-perf-metrics-reference','Định nghĩa các mốc đo thời gian, token và request.'],
 ['NVIDIA · Inference Optimization','https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/','Prefill, decode, KV cache và batching.'],
 ['NVIDIA · NeMo Evaluator','https://docs.nvidia.com/nemo/evaluator/nightly/tutorials/compare','So sánh theo cặp, khoảng tin cậy và kết luận chưa đủ dữ liệu.'],
 ['NVIDIA · Đánh giá RAG','https://docs.nvidia.com/rag/latest/evaluate.html','Phân biệt chất lượng truy xuất và chất lượng câu trả lời.'],
 ['OpenAI · Evaluation best practices','https://developers.openai.com/api/docs/guides/evaluation-best-practices','Thiết kế bộ kiểm thử, hiệu chỉnh người chấm và kiểm tra tool call.'],
 ['PyTorch · Learn the Basics','https://docs.pytorch.org/tutorials/beginner/basics/','Tensor, dữ liệu, mô hình, đạo hàm tự động, tối ưu và lưu trọng số.'],
 ['NVIDIA · How we hire',HIRE,'Xem quy trình và quy định về công cụ trước buổi phỏng vấn.']
];


const viGuides={
 py:['Đọc các chương được gắn vào bài. Thực hành thêm trong thư mục Work của David Beazley.','Bộ lab Python tải ở tuần 1 chạy độc lập. Lệnh dưới chỉ dùng khi muốn làm thêm bài gốc. Dùng một thư mục khác ngoài repo lab. Không chép bài làm vào kho upstream.'],
 unix:['Đọc các bài MIT Missing Semester rồi áp dụng trên log của chính dự án.','Thực hành trên Linux cho các lệnh đặc thù như ss. Có thể dùng Ubuntu trong máy ảo trên Mac. Chỉ đổi quyền trên file thử.'],
 pytest:['Thử thay đổi phép kiểm tra toán học và fixture cho bộ đếm.','Chạy hai file này trước trong venv mới. Một số test khác của kho cần kết nối mạng.'],
 flask:['Đọc mã nguồn Flaskr, theo dấu từ test client tới SQLite.','Chỉ thao tác trong ví dụ tutorial với database tạm. Dùng tài khoản giả. Khi mở phiên browser, chạy ứng dụng theo README trên loopback.'],
 api:['Đọc route và test trước khi viết hợp đồng cho dịch vụ riêng.','Đặt các file tutorial được giao trong thư mục lab. Sao chép nguyên thư mục app_b, kể cả __init__.py. Chạy test từ thư mục cha.'],
 pw:['Đọc cách Playwright kiểm tra TodoMVC và chuyển cách làm sang ứng dụng local.','Các test gốc dùng trang demo công khai. Chỉ thử gây trễ và chạy lặp trên bản local của bạn.'],
 docker:['Đọc Compose, Dockerfile và lệnh Uvicorn trong ví dụ FastAPI.','Dùng Docker Compose v2, có thể dùng OrbStack. Trước khi chạy, sửa ports trong bản local thành 127.0.0.1:8000:8000. Dừng bằng docker compose down.'],
 ci:['Thiết kế kiểm tra tự động trên từng thay đổi và báo cáo theo lịch.','Đọc template rồi viết .github/workflows/tests.yml cho repo lab. Kiểm tra trigger, version, quyền và thư mục chạy trước khi bật.'],
 ai:['Đọc hướng dẫn như checklist đánh giá test do AI viết.','Không cần cài công cụ trong repository. Dùng mã và dữ liệu giả, kiểm tra từng thay đổi trước khi áp dụng.'],
 ml:['Học bằng ví dụ digits, kiểm tra chia tập, metric và rò rỉ dữ liệu.','Tải file ví dụ về thư mục riêng, ghi phiên bản gói đã cài. Nếu ví dụ dùng API mới, đối chiếu phiên bản của tài liệu.'],
 lm:['Chạy thử bộ chấm, kiểm tra mapping nhãn rồi viết task riêng.','Dùng môi trường Python 3.12 riêng. Lệnh mẫu tải model và dataset công khai, dùng CPU, chỉ kiểm tra đường chạy. Kiểm tra dung lượng và giấy phép trước. Chọn thư mục output mới cho từng lượt.'],
 eval:['So prompt bằng Ollama và tự kiểm định bộ chấm.','Dùng model đã cài ở máy cá nhân. Tạo local.yaml từ ví dụ, bỏ các provider và bộ chấm từ xa. Đọc kỹ script trước khi chạy.'],
 perf:['Lập benchmark có kiểm soát. Phân biệt dữ liệu mô phỏng và đo thật.','Chạy Ollama cục bộ trước, kiểm tra dung lượng. Lệnh này tải model và tokenizer. Bắt đầu tải thấp trên máy riêng, ghi rõ nếu thiếu tài nguyên.'],
 torch:['Theo dõi tensor, cập nhật trọng số và hai chế độ train, eval.','Đọc ví dụ MNIST. Có thể dùng digits từ sklearn cho bài chính. Ví dụ gốc cần tải thêm MNIST.'],
 gpu:['Đọc kernel và mã so sánh trên CPU trước khi đo tốc độ.','Đọc README của phiên bản đã chọn. Cần GPU NVIDIA và CUDA tương thích để chạy mẫu. Nếu chỉ có Mac, ghi đúng trạng thái mô phỏng.'],
 lc:['So sánh với 80 lời giải Python theo từng dạng sau khi tự làm.','Ghi ý tưởng và test trước. Đọc phần tham khảo, đóng nó rồi thử một input khác.']
};
for(let [k,[desc,help]] of Object.entries(viGuides)){guides[k][1]=desc;guides[k][2]=help}
const appliedLabs={
 28:['Chia dữ liệu lớn với PySpark','2 buổi','Tạo 100.000 dòng log, chia thành bốn phần theo ID. Dùng DataFrame, groupBy và window để lấy lần hợp lệ cuối. Phá phân phối bằng một ID chiếm 70% dòng. Đọc kế hoạch thực thi, ghi thời gian và đối chiếu từng ID với Python. Chạy local để học cách partition, ghi rõ nếu chưa thử cluster.','PySpark DataFrame','https://spark.apache.org/docs/latest/api/python/getting_started/quickstart_df.html'],
 36:['Thử fine-tuning bằng LoRA','3 buổi','Chọn model nhỏ có giấy phép phù hợp. Chia dữ liệu phân loại lỗi theo nguồn. Đo baseline trước, cố định tập test. Dùng PEFT tạo adapter, in số tham số có gradient, train thử rồi nạp lại adapter trong tiến trình mới. So F1 theo nhóm, lỗi mới, RAM và thời gian với baseline. Không thay cả prompt lẫn dữ liệu khi đo tác động.','Hugging Face PEFT','https://huggingface.co/docs/peft/main/en/quicktour'],
 40:['Truy xuất và xếp hạng lại','2 buổi','So mô hình từ khoá với embedding và phương án rerank trên cùng tập câu hỏi. Thay chunk size một lần, đo Recall@k, vị trí đoạn đúng đầu tiên, trích dẫn và p95. Đổi một tài liệu và kiểm tra index có cập nhật, xoá phiên bản hết hiệu lực.','NVIDIA RAG','https://docs.nvidia.com/rag/latest/evaluate.html'],
 42:['Điều phối và kiểm soát hành động của agent','2 buổi','Tách bước phân loại và tra cứu thành hai vai trò có schema bàn giao. Dùng fake tool mô phỏng một thao tác ghi cần phê duyệt. Xác minh khi chưa duyệt không có thay đổi, callback lặp không ghi hai lần và lỗi chuyển tiếp kết thúc trong ngân sách. Đối chiếu với agent đơn về chất lượng và số lượt gọi.','Agent evals','https://developers.openai.com/api/docs/guides/agent-evals'],
 47:['Thực hành triển khai cloud riêng tư','3 buổi','Nếu đã có sandbox được cấp quyền và ngân sách, triển khai image vào dịch vụ yêu cầu xác thực. Giới hạn instance, dùng tài khoản có quyền tối thiểu và theo dõi chi phí. Tạo revision mới chưa nhận traffic, smoke test, tăng dần, rollback và thu hồi tài nguyên lab. Lưu revision, log và chi phí thực. Nếu chưa có sandbox, diễn tập local và ghi cloud chưa xác minh.','Google Cloud Run','https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration'],
 48:['Thiết kế thí nghiệm và báo cáo rủi ro','2 buổi','Chọn đơn vị phân nhóm ổn định theo người dùng giả. Chốt metric, ngưỡng bảo vệ nhóm dễ tổn thương và điều kiện dừng. Mô phỏng A/A để tìm sai lệch phân nhóm trước A/B, kiểm tra phân bổ và nhãn đến trễ. Ghi giới hạn cỡ mẫu, người ra quyết định, cơ chế khiếu nại và thời hạn xoá dữ liệu.','NIST AI RMF','https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf']
};
