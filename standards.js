'use strict';
const focusKeys=['python','systems','linux','api','design','ui','ml','deep','agents','rag','ops','interview','gpu'];
const goalWeeks={python:4,systems:8,linux:13,api:17,design:21,ui:26,qa:26,ml:30,deep:35,agents:39,rag:43,ops:48,interview:52,gpu:56,dsa:49};
const moreExams=[
 ['systems','Python & systems',45,'terminal','Build a measurable command-line tool that handles failure.',
 'Implement a one-pass report for one million predictions and preserve only ten invalid rows as examples. Prove that peak allocation stays bounded when the number of distinct IDs is fixed.',
 'Wrap a command in a deadline and structured logger. Test a crash, nonzero exit and timeout. Preserve the original failure and explain cleanup.',
 ['A runnable result reproduces the failure.','Input and output are separate from diagnostics.','A control removes the fault without masking it.','Resource bounds are stated and measured.','A clean environment reproduces the report.']],
 ['design','Framework design',45,'layers','Separate test contracts from client, data and reporting concerns.',
 'Move one RSVP assertion from a fake to an HTTP adapter. Use one contract suite to expose a schema drift. Explain your dependency choices and fixture boundaries.',
 'Design a two-worker run where one process exits mid-test. Reproduce a stale state leak, isolate it and show how you preserve the right evidence for each worker.',
 ['One runnable test catches the target defect.','Fixtures have explicit scope and cleanup.','A new adapter does not change domain checks.','Failures can be correlated to a run and worker.','You justify the cost of the design.']],
 ['deep','Deep learning & inference',45,'chip','Trace shapes and debug a small neural network.',
 'Given a preloaded CPU network, diagnose why repeated inference differs. Check preprocessing, dropout and gradients separately. Compare logits after reloading weights.',
 'Implement single-head attention on three tokens. Replace a future token and test prefix invariance. Account for each tensor shape and the attention score memory cost.',
 ['A controlled input exposes the underlying issue.','Shapes and dtypes are correct.','A deterministic control is present.','A failing and repaired run are recorded.','The explanation connects mechanism to measurement.']],
 ['rag','RAG, MCP & agent quality',45,'nodes','Evaluate a tool-using agent beyond its final answer.',
 'Use the local server to reproduce a response with the correct total for a wrong event and a second response that spills an unapproved field into trace logs. Design independent checks.',
 'On pre-indexed synthetic records, split retrieval errors from unsupported claims. Replace the context with the gold passage. Add a missing source and a clarification case.',
 ['A replay catches the intended fault.','Tool, retrieval and final answer are scored separately.','A missing source is handled explicitly.','No restricted field appears in output or logs.','A report distinguishes live behavior and replay.']],
 ['ops','ML systems & MLOps',45,'roadmap','Use evidence to deploy, monitor and roll back an AI service.',
 'Using two prepared endpoints and a frozen input set, compare quality and latency. Include warm-up, successful throughput and error rate. Revert the candidate after a critical slice fails.',
 'A deployed pipeline shows higher p95 and later labels than usual. Using a manifest and timing data, isolate one cause, propose an alert and show how rollback restores the exact model and transform.',
 ['A measured result supports the decision.','Run IDs and settings are comparable.','Failed or missing samples stay visible.','Uncertainty and cost are quantified.','The rollback is run and verified.']],
 ['gpu','GPU validation',40,'chip','Verify a numerical kernel on NVIDIA hardware.',
 'On a CUDA device, run a controlled vector operation at sizes 255, 256 and 257. Compare coverage with a CPU oracle and check an invalid-number fixture.',
 'On a CUDA device, separate transfers from execution and validate a matrix result. Identify the warm-up boundary and justify synchronization and tolerances.',
 ['A real NVIDIA run identifies the device and software.','An independent reference is present.','Boundary cases are explicit.','Measurements use correct synchronization.','Unsupported situations are disclosed.']]
];
for(const [id,name,limit,icon,goal,a,b,rubric] of moreExams)skills[id]={id,name,limit,icon,goal,prompts:[a,b],rubric};
const requirements=[
 ['NVIDIA','Python, Linux và shell','Tự viết công cụ xử lý log, hiểu process, kiểm tra exit code và phân tích hiệu năng.',[1,4,6,8,9,11,50],'systems'],
 ['NVIDIA','Test plan, test matrix và quản lý chất lượng','Phân rã yêu cầu, ưu tiên theo rủi ro, chọn tiêu chuẩn pass/fail, báo tiến độ và rủi ro cho quản lý.',[16,18,26,52],'qa'],
 ['NVIDIA','Tự động hoá API, UI và kiến trúc framework','Xây client và fixture thay thế được, chạy độc lập, kiểm tra qua SQL và browser trace.',[15,17,19,20,22,23,51],'design'],
 ['NVIDIA','Điều tra lỗi và xác minh bản sửa','Tái hiện phản ánh khách hàng, tách nguyên nhân cạnh tranh, theo dõi owner, retest và đóng hoặc mở lại.',[8,10,23,26,50],'ui'],
 ['NVIDIA','Dùng AI để phát triển test','Tạo test từ đặc tả tổng hợp, review oracle và so lỗi bắt được với độ phủ nhánh.',[21,25,39],'design'],
 ['NVIDIA','Model testing','Phát hiện leakage, kiểm định nhãn, chi phí sai, hồi quy theo lớp và ngưỡng trước phát hành.',[27,28,29,30,33],'ml'],
 ['NVIDIA','LLM benchmarking','Đo bằng model thật, kiểm tra scorer, kiểm soát tải và bảo vệ kết luận bằng dữ liệu theo cặp.',[36,37,38,39,44,45],'agents'],
 ['NVIDIA','Tiếng Anh, làm việc nhóm và tự chủ','Trình bày mỗi tuần. Nhờ người khác review PR, tái hiện lỗi và chất vấn một lựa chọn kỹ thuật. Ghi phần việc cá nhân.',[25,26,49,50,51,52],'interview'],
 ['AI Engineer','Dữ liệu, huấn luyện và deep learning','Quản lý schema, so baseline, tối ưu và train PyTorch, chuẩn hoá quy trình lưu và phục hồi.',[14,27,28,31,32,33,46],'deep'],
 ['AI Engineer','Transformer và lựa chọn kỹ thuật','Tự kiểm attention, phân tích token, bộ nhớ và giới hạn thiết bị. So prompting, RAG và fine-tuning.',[34,35,36,37],'deep'],
 ['AI Engineer','RAG, công cụ và AI có trách nhiệm','Đánh giá retrieval, căn cứ, lựa chọn tool, MCP, quyền, riêng tư và quy trình người duyệt.',[39,40,41,42,43],'rag'],
 ['AI Engineer','MLOps, hạ tầng và chi phí','Pipeline dữ liệu, quản lý artifact, triển khai canary, chi phí tải, giám sát, drift, cảnh báo và rollback.',[24,25,44,45,46,47,48,51],'ops'],
 ['Phỏng vấn','DSA và lập trình độc lập','80 bài, 12 nhóm. Tự giải biến thể, chứng minh độ phức tạp và làm đề mới không dùng AI.',[3,13,49,51],'dsa'],
 ['Lợi thế','GPU NVIDIA, framework học sâu và CUDA','Ghi bằng chứng thiết bị riêng. Chỉ mô phỏng CPU thì phần thực hành CUDA vẫn cần kiểm chứng.',[31,32,53,54,55,56],'gpu']
];
const diagnostics=[
 ['Python','Hai dòng JSON cùng ID, attempt 2 đến trước attempt 1. Cần lấy lần mới nhất. Giữ dòng nào?',['Dòng đọc cuối','Dòng có attempt 2','Cộng cả hai'],1,'So số thứ tự nghiệp vụ trước khi cập nhật bảng theo ID.',4],
 ['Linux','Python thoát 2, tee thoát 0. Pipeline Bash mặc định báo mã nào?',['2','1','0'],2,'Mặc định mã thoát lấy từ lệnh cuối. Thử lại bằng pipefail.',9],
 ['Backend','API báo lưu thành công. Phép kiểm tra nào cho thấy giao dịch đã commit?',['Đọc lại bằng kết nối độc lập','Kiểm tra màu nút','Đọc biến tạm trong handler'],0,'Đọc dữ liệu bền vững ở biên độc lập sẽ bắt được cập nhật chưa commit.',16],
 ['Automation','Test chỉ thất bại khi chạy song song. Thí nghiệm đầu tiên?',['Tăng sleep cho mọi test','Tách namespace dữ liệu và chạy lại cùng số worker','Bỏ assertion'],1,'Giữ các điều kiện khác cố định để kiểm nghiệm tranh chấp.',20],
 ['ML','Ảnh gốc trong train, ảnh xoay từ cùng nguồn trong test. Rủi ro gì?',['Nhãn bị thiếu','Số lớp tăng','Rò rỉ dữ liệu giữa hai tập'],2,'Chia theo ID nguồn trước khi biến đổi.',28],
 ['LLM','30 prompt chạy 3 lượt. Có tối đa bao nhiêu câu hỏi độc lập?',['30','90','3'],0,'Lượt lặp giúp đo dao động trong từng câu. Lấy mẫu lại theo ID.',30],
 ['AI Agent','Agent trả đúng số người của sự kiện A nhưng đã gọi tool cho B. Kết luận?',['Đạt vì số đúng','Lỗi tham số công cụ','Chỉ là vấn đề latency'],1,'Đối chiếu cả ID, dữ liệu, tool và câu trả lời.',42],
 ['Vận hành','Input bị drift nhưng nhãn chưa về. Có thể khẳng định accuracy giảm?',['Có, luôn giảm','Chỉ cần nhìn p95','Chưa, cần nhãn đối chứng'],2,'Drift là tín hiệu cần kiểm tra. Độ chính xác cần dữ liệu thật có nhãn.',48]
];
