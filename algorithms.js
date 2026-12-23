'use strict';
const weekProblems=[[],[],[1768],[58],[14,27],[26],[66,13],[28],[88,121],[217,383],[242,205],[1,290],[49],[202,36],[128],[344,125],[392,283],[167,11],[15],[1456,3],[209],[567,438],[424],[20,155],[232,150],[71],[739,704],[35,69],[74],[153,33],[206,876],[21,141],[19],[104,100],[226,102],[543],[110,98],[199],[200],[695,994],[133],[207,210],[1046],[703,215],[347],[70,746],[198,62],[322],[300],[56,57],[435,452],[238,53]];
const patternsById=[[1768,58,14,27,26,66,88,13,28,238,53,121],[217,242,1,49,383,205,290,202,36,128],[125,392,167,283,11,15,344],[3,209,567,424,438,1456],[20,155,739,150,232,71],[704,35,69,74,153,33],[206,21,141,876,19],[104,100,226,102,543,110,98,199],[200,695,994,133,207,210],[347,703,215,1046],[70,746,198,62,322,300],[56,57,435,452]];
const techniques=[
 ['Mảng và chuỗi','Chỉ số bắt đầu từ 0. Duyệt lần lượt và ghi điều đã biết sau mỗi vị trí. Trước khi tối ưu, thử liệt kê bằng hai vòng lặp. Đo số lần đọc và số phần tử tạm.','Đọc toàn bộ n phần tử một lần là O(n). Nối nhiều chuỗi bằng phép cộng lặp có thể sao chép lại dữ liệu.','Đổi đầu vào thành log nhiều dòng. Phần nào có thể tính ngay khi đọc?'],
 ['Hash map và set','Set trả lời “đã gặp chưa”. Dictionary giữ giá trị như số lần hoặc vị trí. Xác định chính xác khoá trước khi lưu. Hai khoá có thể va chạm hash nên cần so bằng nhau.','Tra cứu trung bình O(1), xấu nhất O(n). Bộ nhớ tăng theo số khóa khác nhau.','Dùng khoá gồm cả mã lần chạy và mã ca kiểm thử. Nếu số ID vượt RAM, sẽ phân vùng ra sao?'],
 ['Hai con trỏ','Hai vị trí cùng đi tới hoặc đi từ hai đầu. Chứng minh phần bị bỏ đi không còn chứa đáp án. Dữ liệu có cần sắp xếp trước không?','Nếu mỗi con trỏ chỉ đi một chiều, lượt quét O(n). Cộng thêm thời gian sắp xếp nếu có.','Dữ liệu cần giữ thứ tự ban đầu. Có thể trả về cả ID gốc không?'],
 ['Cửa sổ trượt','Giữ một đoạn liên tiếp. Khi thêm phần tử bên phải làm vi phạm quy tắc, tăng đầu trái tới khi hợp lệ. Phân biệt độ dài cố định và thay đổi.','Nếu mỗi phần tử vào và ra tối đa một lần và cập nhật O(1), tổng O(n).','Chuyển sang tìm cửa sổ có nhiều lỗi nhất trong 60 giây. Quy ước biên nào bị loại?'],
 ['Stack và queue','Stack lấy phần tử mới nhất. Queue lấy phần tử cũ nhất. Với stack đơn điệu, lưu cả chỉ số của những phần tử còn chờ kết quả.','Một phần tử push và pop một lần cho tổng O(n), kể cả khi có vòng while bên trong.','Nếu luồng kết thúc khi còn dữ liệu đang chờ, trạng thái trả về là gì?'],
 ['Tìm kiếm nhị phân','Nêu rõ đoạn tìm còn lại là đóng hay nửa mở. Mỗi bước loại được ít nhất một vị trí, dựa trên điều kiện có tính đơn điệu.','O(log n) khi loại được khoảng một nửa mỗi lượt. Kiểm tra trùng lặp trước khi áp dụng với mảng xoay.','Tìm build lỗi đầu tiên. Điều gì thay đổi nếu test thỉnh thoảng fail?'],
 ['Danh sách liên kết','Một node giữ giá trị và tham chiếu đến node tiếp theo. Lưu tham chiếu trước khi sửa. Kiểm tra riêng địa chỉ node với giá trị trùng.','Duyệt O(n). Một số cách dùng O(1) bộ nhớ phụ bằng cách tận dụng liên kết hiện có.','Đầu vào một node, đầu vào có chu kỳ, hoặc không cho phép sửa liên kết. Bạn sẽ đổi giả định nào?'],
 ['Cây','DFS trả một kết quả từ cây con. BFS chụp số node mỗi tầng trước khi thêm con vào hàng đợi. Vẽ cây rỗng và cây lệch trước.','Quét một lần O(n). Stack DFS phụ thuộc chiều cao, queue BFS phụ thuộc độ rộng.','Cây là các suite lồng nhau rất sâu. Đổi đệ quy sang vòng lặp để tránh tràn stack.'],
 ['Đồ thị','Đánh dấu node đã thấy khi đưa vào hàng chờ. Với phụ thuộc có hướng, bậc vào cho biết còn bao nhiêu điều kiện phải thỏa.','Danh sách kề cho DFS/BFS thường tốn O(V+E), gồm cả node cô lập.','Nếu mỗi job có thời lượng, tính thời điểm sớm nhất chạy hết pipeline.'],
 ['Heap','Nút gốc của min-heap luôn nhỏ nhất. Muốn giữ k giá trị lớn nhất trong stream, bỏ gốc khi kích thước vượt k.','push và pop O(log k) với heap cỡ k. Tính riêng chi phí tạo bảng tần suất.','Báo k request chậm nhất mà không lưu toàn bộ log. Xử lý các giá trị bằng nhau.'],
 ['Quy hoạch động','Đặt tên cho kết quả con, viết trường hợp cơ sở rồi mới viết công thức chuyển. Kiểm tra xem hai trạng thái có thể dùng chung kết quả không.','Tổng thời gian phụ thuộc số trạng thái nhân chi phí chuyển. Chỉ bỏ bảng nếu không cần truy ngược.','Thay vì chỉ trả giá trị tối ưu, trả cả các quyết định dẫn tới nó.'],
 ['Khoảng thời gian','Vẽ các khoảng và quy ước hai đầu có được tính hay không. Sắp xếp theo đầu hoặc cuối tùy mục tiêu hợp nhất hay chọn các đoạn rời nhau.','Sắp xếp thường mất O(n log n), quét sau đó O(n). Dữ liệu đã sắp xếp có thể chỉ cần một lượt.','Áp dụng cho cửa sổ bảo trì. Hai khoảng chỉ chạm nhau có tạo một sự cố không?']
];
const exampleRows=`
1768|"ab", "pqr"|Ghi hai con trỏ. Luân phiên lấy một ký tự còn lại của mỗi chuỗi.|"apbqr". Hai lượt cho ap và bq, sau đó chép r.
58|"  api ok  "|Bỏ phần trắng cuối trước khi đếm.|2, từ cuối là ok.
14|["trace","train","trap"]|Đối chiếu từng cột tới khi có khác biệt.|"tra". Ký tự thứ tư khác.
27|[1,2,1,3], loại 1|Ghi phần tử giữ lại vào vùng đầu.|k=2, hai phần tử đầu là 2 và 3, thứ tự tuỳ cách làm.
26|[1,1,2,2,4]|Chỉ ghi khi khác phần tử cuối đã giữ.|k=3, prefix [1,2,4].
66|[9,9]|Truyền nhớ từ cuối về đầu.|[1,0,0]. Thêm vị trí đầu khi còn nhớ.
88|[1,4,0,0], m=2 và [2,3], n=2|Điền từ cuối để không chép đè số chưa đọc.|[1,2,3,4].
13|"XIV"|Quan sát số nhỏ đứng trước số lớn.|14 vì IV bằng 4.
28|"aaaab", "aab"|Hai lần bắt đầu sai có thể chồng lấn.|2 theo chỉ số 0.
238|[2,0,4]|Nhân prefix và suffix không chứa chính nó.|[0,8,0]. Thử thêm một số 0.
53|[-4,-2,-7]|Khởi tạo với phần tử thật, không chọn đoạn rỗng.|−2 là tổng lớn nhất của đoạn không rỗng.
121|[8,2,6,1]|Lưu giá thấp nhất ở các ngày trước.|4, mua ở 2 bán ở 6.
217|[7,3,7]|Kiểm tra trước khi thêm vào set.|True do số 7 cuối đã xuất hiện.
242|"aab", "abb"|So tần suất thay vì chỉ kiểm tra có mặt.|False vì số lượng a khác nhau.
1|[3,3], target=6|Tìm phần bù rồi mới lưu chỉ số đang xét.|[0,1]. Không dùng lại index 0.
49|["tea","ate","at"]|Tạo khoá không phụ thuộc thứ tự chữ.|tea và ate cùng nhóm, at riêng.
383|"aa" từ "ab"|Mỗi chữ chỉ được dùng một lần.|False, thiếu một a.
205|"ab", "cc"|Kiểm tra phép ánh xạ ở cả hai chiều.|False vì hai chữ khác nhau cùng trỏ đến c.
290|"abba", "go stop stop go"|Liên kết ký hiệu với từ và kiểm tra chiều ngược lại.|True. a đi với go và b đi với stop.
202|19|Lặp tổng bình phương các chữ số, ghi nhận chu kỳ.|True. 19 → 82 → 68 → 100 → 1.
36|Bảng 9×9 rỗng trừ số 5 tại (0,0) và (1,1)|Kiểm tra hàng, cột và ô 3×3 riêng.|False do trùng trong cùng ô 3×3.
128|[100,4,2,1,3,2]|Chỉ bắt đầu từ giá trị không có số ngay trước.|4 với dãy 1 đến 4. Số trùng không tăng độ dài.
125|"R, 2 r"|Bỏ ký hiệu và thống nhất hoa thường.|True, chuỗi chuẩn là r2r.
392|"ac" trong "abc"|Chỉ di chuyển chỉ số của mẫu khi khớp.|True. "ca" thì False.
167|[1,2,4,7], target=9|Tận dụng thứ tự và đọc quy ước chỉ số.|[2,4] theo chỉ số bắt đầu từ 1.
283|[0,1,0,2]|Dồn các phần tử khác 0 theo thứ tự gốc.|[1,2,0,0], sửa tại chỗ.
11|[2,1,2]|Diện tích bị giới hạn bởi cạnh thấp.|4, hai cạnh ngoài cách nhau 2.
15|[-1,0,1,2,-1]|Cố định một số sau khi sort. Bỏ trùng ở mỗi tầng.|[-1,-1,2] và [-1,0,1].
344|["q","a","!"]|Hoán đổi đối xứng và dừng khi hai con trỏ gặp.|["!","a","q"] tại chỗ.
3|"abba"|Biên trái không lùi khi gặp ký tự đã nằm ngoài đoạn.|2. Đoạn ab hoặc ba.
209|target 7, [2,3,1,2,4,3]|Khi đủ tổng, thu từ bên trái khi còn được.|2 do [4,3].
567|"ab" trong "eidbaooo"|So tần suất trong cửa sổ dài 2.|True do "ba".
424|"ABAB", k=2|Số cần thay bằng chiều dài trừ tần suất cao nhất.|4, thay hai B bằng A.
438|"cbaebabacd", "abc"|Dịch một ký tự vào, một ký tự ra.|[0,6], ứng với cba và bac.
1456|"abciiidef", k=3|Cập nhật số nguyên âm của cửa sổ cố định.|3 cho iii.
20|"([)]"|Dấu đóng phải khớp với dấu mở gần nhất.|False ngay ở dấu đóng đầu tiên.
155|Push 4,1,1 rồi pop một lần|Giữ min tại từng độ sâu.|Min vẫn là 1. Pop tiếp sẽ còn 4.
739|[70,70,72,69]|Lưu vị trí chờ nhiệt độ cao hơn hẳn.|[2,1,0,0], bằng nhau không tính.
150|["4","2","-","3","*"]|Khi pop, toán hạng phải ra trước toán hạng trái.|6 vì (4−2)×3.
232|push 1, push 2, pop, push 3, peek|Chỉ đảo stack khi đầu ra đã rỗng.|Pop 1, peek 2.
71|"/a/./b/../c/"|Bỏ phần rỗng, xử lý .. bằng pop nếu có.|"/a/c".
704|[1,3,5,7], target=6|Giữ khoảng tìm đóng và bỏ mid sau mỗi lần sai.|−1 vì không có 6.
35|[1,3,5,7], target=4|Tìm phần tử đầu tiên lớn hơn hoặc bằng đích.|2 là vị trí chèn giữa 3 và 5.
69|8|Tìm số nguyên lớn nhất có bình phương không vượt x.|2, làm tròn xuống.
74|[[1,3,5],[7,8,9]], target=7|Quy đổi chỉ số thành hàng và cột.|True ở hàng 1 cột 0, tính từ 0.
153|[4,5,1,2,3]|So giá trị giữa với cuối để giữ nửa có điểm xoay.|1, tại index 2.
33|[4,5,6,1,2,3], target=2|Tìm nửa có thứ tự rồi kiểm tra đích có thuộc nửa đó.|4 là chỉ số của 2.
206|A → B → C|Lưu next trước khi đảo từng liên kết.|C → B → A → null.
21|[1,4] và [2,3]|Mỗi lượt lấy node nhỏ hơn rồi nối phần dư.|[1,2,3,4].
141|Hai node giá trị 4, node cuối trỏ null|Kiểm tra danh tính node, không chỉ giá trị.|False. Cho node cuối quay về đầu thì True.
876|1 → 2 → 3 → 4|Một con trỏ đi hai bước, con kia đi một.|Trả node 3 theo quy ước giữa thứ hai.
19|[1,2,3], n=3|Dùng node giả để xử lý xóa đầu.|[2,3].
104|Cây có ba node nối tiếp bên phải|Quy định độ sâu cây rỗng.|3 nếu đếm node. Cây rỗng là 0.
100|[1,2] và [1,null,2]|Phải so cả cấu trúc và giá trị.|False do hướng nhánh khác.
226|[4,2,7]|Đổi hai cây con ở mỗi node.|[4,7,2].
102|[8,2,7,5]|Chụp kích thước queue trước khi thêm con.|[[8],[2,7],[5]].
543|[1,2,3,4,5]|Xét tổng chiều cao trái và phải tại từng node.|3 cạnh, chẳng hạn 4 → 2 → 1 → 3.
110|[1,2,null,3]|Truyền chiều cao từ dưới lên và kiểm tra từng node.|False, tại gốc chênh lệch 2.
98|[5,1,7,null,null,4,8]|Mang theo khoảng ràng buộc từ tất cả tổ tiên.|False. 4 nằm bên phải 5.
199|[1,2,3,null,5]|Lấy node cuối mỗi tầng theo thứ tự trái sang phải.|[1,3,5].
200|Hai hàng "10", "01"|Chỉ đi ngang và dọc.|2 đảo. Hai ô chỉ chạm góc.
695|[[1,1,0],[0,1,1]]|Đếm ô khi đánh dấu lần đầu.|Diện tích lớn nhất 4.
994|[[2,1,1],[0,1,1]]|BFS từ tất cả ô hỏng cùng lúc, đếm theo lớp.|3 phút tới ô dưới cùng bên phải.
133|A và B cùng tham chiếu đến nhau|Lưu mapping node cũ sang mới trước khi duyệt hàng xóm.|Bản sao có hai node mới trỏ nhau, không trỏ về A hay B.
207|2 môn và [[1,0],[0,1]]|Đếm điều kiện đầu vào chưa thoả.|False, không môn nào có bậc vào 0.
210|3 môn, [[2,0],[2,1]]|Dùng hàng đợi cho các môn đã đủ điều kiện.|[0,1,2] hoặc [1,0,2].
347|[2,2,1,3,3,3], k=2|Đếm trước khi lấy top k.|3 và 2 theo bất kỳ thứ tự.
703|k=2, [4,1], thêm 3 rồi 5|Giữ hai phần tử lớn nhất đã thấy.|Sau mỗi lần thêm, kết quả là 3 rồi 4.
215|[4,4,1,9], k=3|Phần tử trùng vẫn chiếm một vị trí.|4 trong thứ tự 9,4,4,1.
1046|[8,5,3]|Lấy hai viên lớn nhất mỗi lượt.|0 vì 8−5=3 rồi 3−3=0.
70|4 bậc, mỗi bước 1 hoặc 2|Nhóm theo độ dài bước cuối.|5 cách, từ 3 cách tới bậc 3 và 2 cách tới bậc 2.
746|[10,15,20]|Có thể bắt đầu tại bậc 0 hoặc 1.|15 khi đi từ bậc 1 tới đích.
198|[2,7,9,3,1]|So bỏ qua với lấy hiện tại cộng kết quả cách hai vị trí.|12 nhờ 2+9+1.
62|3 hàng, 2 cột|Tới mỗi ô từ trên hoặc trái.|3 đường.
322|[1,3,4], tổng 6|So mọi lựa chọn đồng cuối thay vì tham lam lấy 4.|2 đồng 3.
300|[3,1,2,5,4]|Dãy con giữ thứ tự và tăng nghiêm ngặt.|3 với 1,2,4 hoặc 1,2,5.
56|[[5,7],[1,3],[3,6]]|Sort theo đầu rồi mở rộng cuối xa nhất.|[[1,7]], hai đầu chạm nhau được gộp.
57|[[1,2],[5,7]], thêm [2,6]|Chia các khoảng trước, giao và sau.|[[1,7]].
435|[[1,2],[2,3],[1,3]]|Giữ khoảng kết thúc sớm và cho phép chạm đầu.|Xóa 1 khoảng là [1,3].
452|[[1,2],[2,3],[4,6]]|Bắn ở đầu cuối của khoảng kết thúc sớm nhất.|2 mũi tại 2 và 6.
`.trim().split('\n');
const tasks=exampleRows.map(r=>{
 let [num,input,hint,result]=r.split('|');num=+num;
 const slug=sourcePath('lc'+num).split('/').pop().slice(5,-3);
 return {num,input,hint,result,slug,name:slug.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join(' ').replace('3sum','3Sum').replace('Sqrtx','Sqrt(x)'),week:weekProblems.findIndex(a=>a.includes(num))+1,group:patternsById.findIndex(a=>a.includes(num))}
});
