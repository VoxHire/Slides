# VoxHire — content brief cho slide bảo vệ ĐATN (20–30 slide)

Nguồn: `.local/report/chapters/*.md` (chương thắng khi mâu thuẫn), `facts/*.md`, `figures/`, `screens/CATALOG.md`, bìa lấy từ `tools/build.py` + `STYLE.md`.
Ký hiệu nguồn: (MĐ) = Mở đầu, (PC) = Phân công, (1 §1.2) = Chương 1 mục 1.2, (3a/3b/4 §…) = Chương 3 phần phân tích/thiết kế, Chương 4, (KL) = Kết luận. Số trong ngoặc vuông [a; b] = khoảng tin cậy 95%.

---

## 1. Trang bìa

- **Tên đề tài (tiếng Việt):** "Xây dựng nền tảng phỏng vấn tuyển dụng tự động tích hợp hệ đa tác tử và tương tác giọng nói thời gian thực" (MĐ §1; 00b; build.py `TITLE`).
- **Tên tiếng Anh:** không có trong báo cáo. Tên sản phẩm: **VoxHire**.
- **Loại:** Đồ án tốt nghiệp Đại học (header của bản build).
- **Nhóm:** C40 (build.py, STYLE.md).
- **Sinh viên (Mã SV):** Hoàng Phi Long (N22DCCN048); Lâm Nhật Minh (N22DCCN052); Nguyễn Minh Triết (N22DCCN090) (build.py, STYLE.md — không nằm trong chương).
- **Lớp:** `D22CQCNPM01-N` theo build.py (bìa/footer); STYLE.md ghi `D22CQCN01-N` → cần xác nhận.
- **Chuyên ngành:** Công nghệ phần mềm; khóa 2022 – 2026 (gáy bìa, build.py `SPINE_MAJOR`, `SPINE_COURSE`).
- **GVHD:** TS. Nguyễn Thị Tuyết Hải (00a, 00b).
- **Đơn vị:** Khoa Công nghệ Thông tin 2, Học viện Công nghệ Bưu chính Viễn thông cơ sở tại TP. Hồ Chí Minh (00a). Bìa ghi "BỘ KHOA HỌC VÀ CÔNG NGHỆ / HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG".
- **Năm:** TP. Hồ Chí Minh, 2026; lời cảm ơn/cam đoan ký ngày 11/12/2026. Logo: `.local/report/assets/logo_ptit*.png`.
- **Thời gian thực hiện:** 8 tuần, 15/10/2026 – 13/12/2026 (1 §1.5.2).

## 2. Phân công nhóm (PC; 1 §1.5.2)

- Vai trò tổng: **Long** — backend, hạ tầng, triển khai, tích hợp; **Minh** — lõi AI và thực nghiệm đo đạc; **Triết** — dữ liệu, giao diện HR, luồng Orchestrator của quy trình ba vòng.
- **Hoàng Phi Long:** khởi tạo dự án, đóng gói container, CI, triển khai (04/12/2026); backend + giao diện: hồ sơ ứng viên, liên kết có token, bài OA, nạp JD/CV từ tệp, báo cáo (03/12); tích hợp vòng sàng lọc giọng nói, gia cố bảo mật, song ngữ Việt – Anh (08/12).
- **Lâm Nhật Minh:** Orchestrator, tác tử phỏng vấn, bộ kiểm duyệt (Guard), worker giọng nói (28/11); bộ chấm (Inspector), phân tích CV, gợi ý câu hỏi, giám sát gian lận (10/12); đo đạc & đánh giá: chọn mô hình, nhận dạng giọng nói, độ trễ, thiên lệch, giám sát gian lận (10/12).
- **Nguyễn Minh Triết:** dữ liệu quy trình ba vòng (bảng phiên, ngân hàng câu hỏi, API phiên); giao diện HR (định tuyến, trang hồ sơ, thiết lập phiên, cột tiến độ); Orchestrator ba vòng (tạm dừng, tiếp tục, OA tính giờ, kịch bản kiểm thử) — đều 18/11.
- **Cả nhóm:** kế hoạch, báo cáo tuần, báo cáo đồ án, slide, video trình diễn (13/12).
- Quy trình: mỗi việc = 1 GitHub issue → nhánh ngắn hạn → kiểm thử tự động → review chéo → hợp nhất; cuối tuần chạy thử toàn luồng (1 §1.5.2). Hình `ch1-quy-trinh-nhom.png` (không được chèn trong báo cáo) vẽ vòng: họp thứ Hai chốt việc → issue + hợp đồng dữ liệu → PR → CI → review → merge → máy chủ tự triển khai → thứ Sáu kiểm thử đầu-cuối, demo.

## 3. Bối cảnh, vấn đề, lý do, mục tiêu, phạm vi, đối tượng, phương pháp

**Bối cảnh / điểm nghẽn vòng sàng lọc** (MĐ §1; 1 §1.1.1)
- SHRM 2026, >4.600 tổ chức: thời gian trung vị lấp một vị trí không thuộc cấp điều hành = **39 ngày**.
- Ladders 2018 (eye-tracking): lần đọc đầu một CV trung bình chỉ **~7,4 giây**.
- 4 điểm nghẽn: (1) khối lượng & thời gian; (2) đọc hồ sơ thủ công; (3) thiếu nhất quán (phỏng vấn có cấu trúc dự báo tốt hơn nhưng khó duy trì trên hàng trăm ứng viên); (4) chấm bài và tổng hợp thủ công.
- Cơ hội: LLM + ASR + TTS có thể trò chuyện với ứng viên đúng giờ hẹn không cần người phỏng vấn. Thách thức: ảo giác (vd. trích câu ứng viên chưa nói), thiên lệch; New York yêu cầu kiểm định thiên lệch hằng năm (1 §1.1.2).

**Lý do chọn đề tài** (MĐ §1): sản phẩm quốc tế (HireVue, HackerRank, micro1) là dịch vụ đóng, không cho kiểm soát cách AI quyết định, không nêu hỗ trợ tiếng Việt; VN thiếu giải pháp vừa tự động hóa sàng lọc, vừa hội thoại tiếng Việt, vừa minh bạch cách chấm.

**Mục đích / mục tiêu** (MĐ §2; 1 §1.3)
- Hồ sơ ứng viên đi qua **3 vòng**: OA (trắc nghiệm + lập trình chấm tự động) → phỏng vấn sàng lọc do AI dẫn bằng giọng nói → phỏng vấn hội đồng trên phòng họp trực tuyến; báo cáo mỗi vòng có điểm, nhận xét, trích dẫn lời ứng viên; tổng hợp cho HR quyết định.
- Nguyên tắc xuyên suốt: **"AI gợi ý, con người quyết định"**.
- Mục tiêu tổng quát: hệ đa tác tử AI đảm nhận việc lặp lại (phân tích hồ sơ, gợi ý câu hỏi, phỏng vấn giọng nói thời gian thực, chấm có dẫn chứng); chạy ổn định trên hạ tầng khiêm tốn, có dự phòng khi AI lỗi, bảo vệ dữ liệu ứng viên.
- Mục tiêu cụ thể: nghiệp vụ (tạo hồ sơ CV/JD/yêu cầu riêng, sinh 3 vòng, thư mời kèm tệp lịch, theo dõi realtime, đổi lịch, đánh giá, thư kết quả); AI (4 vai trò tác tử); giọng nói vi/en, nhận biết nói xong, xử lý im lặng/tắt mic/rời phòng; triển khai container + kiểm thử + đo chất lượng, độ trễ, chi phí.

**Đối tượng nghiên cứu** (MĐ §3): (1) quy trình tuyển dụng kỹ thuật, tập trung vòng sàng lọc; (2) LLM qua API và kỹ thuật điều khiển; (3) kiến trúc đa tác tử điều phối bằng FSM; (4) chuỗi giọng nói thời gian thực (VAD, STT, phát hiện lượt nói, TTS); (5) thị giác máy tính giám sát gian lận; (6) kiến trúc nhiều dịch vụ bằng container.

**Phạm vi** (MĐ §3; 1 §1.4 Bảng 1.3)
- Thuộc phạm vi: 1 tài khoản HR, ứng viên/người phỏng vấn qua liên kết có token; 3 vòng, hội đồng ≤ 4 người; AI phỏng vấn tiếng Việt + tiếng Anh, giao diện song ngữ; lập trình Python/JavaScript/Java/C++ chấm trong môi trường cô lập; LLM & STT qua API, TTS chạy CPU; ghi hình tự xóa sau **90 ngày**; giám sát gian lận để HR xem lại (trình duyệt + kiểm video trên máy chủ); triển khai thử nghiệm 1 máy chủ bằng Docker Compose (không GPU).
- Ngoài phạm vi: nhiều doanh nghiệp/nhiều HR; tích hợp ATS; ngôn ngữ khác; sinh đề lập trình bằng LLM cho buổi thật; huấn luyện/tinh chỉnh mô hình, hạ tầng GPU; thanh toán, hợp đồng; tự kết luận gian lận/tự loại ứng viên; giám sát ngoài trình duyệt; nhiều nút, autoscale.
- Mỗi hồ sơ gắn 1 ngôn ngữ → quyết định ngôn ngữ thư mời, lời thoại AI, mô hình tiếng nói, báo cáo.

**Phương pháp** (MĐ §4; 1 §1.5.1): nghiên cứu tài liệu; khảo sát & phân tích; thiết kế – hiện thực lặp tăng dần (chạy thử đầu-cuối mỗi tuần); thực nghiệm & đo đạc (so mô hình trên cùng bộ dữ liệu, đo độ trễ, chi phí, ứng viên mô phỏng, biến thể kiểm thiên lệch, giám sát trên video công khai); kiểm thử phần mềm. Nguyên tắc "hợp đồng trước, mã sau" cho mọi ranh giới dịch vụ. Ý tưởng 4 tác tử LLM tự điều khiển được chuyển thành **pipeline ba vòng + bộ điều phối dựa trên máy trạng thái** vì để LLM tự quyết luồng thì khó kiểm soát thời gian và khó kiểm thử.

**Ý nghĩa** (MĐ §5): khoa học — tách quyết định luồng (mã + FSM) khỏi sinh ngôn ngữ (LLM), ép đầu ra theo lược đồ, kiểm chứng trích dẫn bằng mã, luôn có dự phòng; thực tiễn — giảm việc lặp lại cho HR, chuẩn hóa đánh giá, ứng viên phỏng vấn đúng giờ hẹn không phụ thuộc lịch người phỏng vấn.

- Hình: `ch1-quy-trinh.png` = Hình 1.1 "So sánh quy trình tuyển dụng truyền thống và quy trình với VoxHire".

## 4. Khảo sát giải pháp hiện có (1 §1.2)

- **HireVue:** phỏng vấn video tự động, CodeVue, tự động lịch; 06/2026 ra mắt AI Interviewer (giọng nói hai chiều, chấm theo tiêu chí tâm lý học tổ chức), nguyên tắc "AI cung cấp thông tin, con người quyết định"; hướng doanh nghiệp lớn, không công bố giá, không nêu tiếng Việt, không cho kiểm soát mô hình.
- **HackerRank:** bài lập trình chấm tự động, phỏng vấn trên editor dùng chung; 10/2026 đưa Chakra vào dùng (tác tử AI phỏng vấn trên kho mã thực tế), tự công bố >500.000 buổi thử nghiệm; chấm năng lực kèm dẫn chứng; tiếng Anh, dịch vụ đóng.
- **Codility:** sàng lọc bằng bài lập trình chấm tất định, kho >1.500 bài; nêu rõ AI không quyết định tuyển; không có phỏng vấn AI giọng nói.
- **micro1 (Zara):** người phỏng vấn AI giọng nói + báo cáo; nghiên cứu trên >300.000 buổi cho thấy chuỗi ASR → LLM → TTS là lựa chọn phổ biến — VoxHire cũng chọn kiến trúc này.
- **Bảng 1.1 — tiêu chí so sánh** (HireVue / HackerRank / Codility / micro1 / VoxHire): phỏng vấn AI giọng nói (Có/Có/Không/Có/Có); bài lập trình chấm tự động (Có/Có/Có/không nêu rõ/**Có, 4 ngôn ngữ**); phỏng vấn trực tiếp với người (Có/Có/Có/không nêu/**Có, hội đồng ≤ 4**); quy trình nhiều vòng có cổng duyệt HR (không nêu ×4/**Có, 3 vòng**); báo cáo có dẫn chứng (Có/Có/theo tiêu chí/Có/**trích dẫn kiểm chứng bằng mã**); hỗ trợ tiếng Việt (không nêu ×4/**Có vi + en**); doanh nghiệp tự triển khai, kiểm soát mô hình (Không ×4/**Có**); mô hình cung cấp (thương mại ×4/**mã nguồn của nhóm, tự triển khai**). "Không nêu" = tài liệu công khai không đề cập.
- **3 nhận xét / khoảng trống:** xu hướng AI phỏng vấn giọng nói đã rõ (2026 HireVue, HackerRank đều ra mắt); nhà cung cấp đều nhấn mạnh con người quyết định + báo cáo có dẫn chứng; nhưng đều là dịch vụ đóng, không nêu tiếng Việt, không tự triển khai/kiểm soát mô hình → VoxHire: **tự triển khai, hội thoại vi/en, bộ chấm minh bạch, mọi trích dẫn kiểm chứng bằng mã**.

## 5. Quy trình nghiệp vụ 3 vòng (1 §1.3.2; 3a §3.1.1)

- Khái niệm: **Hồ sơ ứng viên (case)** = 1 lần ứng tuyển (nhận diện bằng email/SĐT chuẩn hóa) gồm ngôn ngữ en/vi, JD, CV, 3 vòng, quyết định cuối, nhật ký. **Vòng (phase session)**, UI gọi "Giai đoạn": loại `oa` / `screening` / `interview`. **Cổng (gate):** vòng sau chỉ mời khi vòng trước Hoàn tất + Đạt hoặc bị bỏ qua — cổng mềm, HR vượt được nếu xác nhận, ghi `gate_override`.
- Lưu hồ sơ → hệ thống sinh ngay 3 vòng mặc định:
  - **Vòng 1 — OA:** 60 phút (15' trắc nghiệm + 45' lập trình), trọng số **40/60**, cho phép Python, JavaScript, Java, C++; chấm hoàn toàn tự động; người tham gia: ứng viên (HR/người phỏng vấn chỉ quan sát ẩn). Đầu ra: điểm có trọng số, điểm mạnh/yếu theo chủ đề, bằng chứng (số câu đúng, số test qua).
  - **Vòng 2 — Phỏng vấn sàng lọc:** do AI dẫn (mặc định, 30 phút, bộ câu "Giới thiệu" nạp sẵn, tối đa 3 câu hỏi phụ) hoặc do người dẫn; ứng viên trò chuyện giọng nói với AI hoặc gọi video với người; HR có thể nghe ẩn và thêm tối đa 5 câu cho AI. Đầu ra: transcript, báo cáo 5 tiêu chí 0–5 quy ra 0–100, trích dẫn liên kết ghi hình, câu hỏi ứng viên đặt cuối buổi.
  - **Vòng 3 — Phỏng vấn hội đồng:** do người dẫn, 60 phút, tối đa **4 người phỏng vấn** (cấu hình, ≤ 6) + 2 quan sát viên ẩn; làm việc theo **trạm** (Hỏi đáp / Lập trình) với sổ tay dùng chung (Yjs); mỗi người nộp phiếu đánh giá **4 tiêu chí thang 1–5** + khuyến nghị (`strong_yes`, `yes`, `no`, `strong_no`). Đầu ra: điểm = round(20 × trung bình phiếu).
- Sau mỗi vòng: báo cáo sinh nền, báo HR realtime; HR chọn **Đạt** (mở cổng) / **Không đạt** (dẫn tới đóng hồ sơ) / **Giữ lại**; có thể bỏ qua vòng kèm lý do. Cuối cùng HR **Hoàn tất** với Tuyển hoặc Từ chối, chọn gửi thư kết quả → hồ sơ bị khóa, mở lại cần lý do.
- Mỗi lần vào vòng: kiểm tra camera/micro, đồng ý ghi hình; thư mời kèm tệp lịch iCalendar `invite.ics`.
- **13 quy tắc nghiệp vụ QT-01…QT-13** (3a Bảng 3.1), đáng nêu: vào sớm **15 phút**; cửa sổ đóng sau 24 giờ (OA) hoặc thời lượng + 60 phút; đồng hồ OA do máy chủ, nộp trễ ≤ 30 s vẫn nhận, HR gia hạn 1–120 phút; đổi lịch làm liên kết cũ mất hiệu lực; ≤ 2 yêu cầu đổi lịch mỗi vòng, lý do 10–500 ký tự, ≤ 3 thời điểm đề xuất trong 30 ngày; nhận xét Đạt/Không đạt ≥ 3 ký tự; ghi hình giữ 90 ngày trừ giữ pháp lý; **thư kết quả không chứa điểm hay nội dung do AI sinh**.
- Hình: `ch3a-quy-trinh.png` (Hình 3.1 activity quy trình 3 vòng); `ch1-quy-trinh.png` (so sánh trước/sau).

## 6. Cơ sở lý thuyết (Chương 2)

- **LLM / Transformer** (§2.1.1): self-attention, sinh token tuần tự → quan tâm TTFT; mô hình "-it" đã tinh chỉnh theo chỉ dẫn (RLHF). Nhiệt độ: Guard, phân tích CV, bộ chấm = 0; gợi ý câu hỏi = 0,4.
- **LLM qua API** (§2.1.2): trả theo token, chế độ streaming đo TTFT và hủy lời gọi treo; OpenRouter định tuyến nhiều nhà cung cấp; VoxHire gọi LLM qua **OpenRouter**, STT qua **Groq**; `configs/llm.toml` có mục riêng từng tác tử.
- **Tiêu chí chọn mô hình** (§2.1.3): chất lượng trên chính nghiệp vụ, TTFT, chi phí, tuân thủ đầu ra có cấu trúc, tiếng Việt pha thuật ngữ Anh → chọn `google/gemma-4-31b-it` (Gemma 4, trọng số mở, Apache 2.0) cho mọi tác tử; dự phòng lượt phỏng vấn `minimax/minimax-m3`. Luật "ngang nhau": chênh < 5 điểm %, < 0,2 điểm, < 0,2 s hoặc CI của hiệu chứa 0.
- **Prompt engineering** (§2.2.1): vai trò, định dạng, few-shot, chain-of-thought, tách chỉ dẫn/dữ liệu. Prompt phỏng vấn có bản vi + en, chọn 1 "nước đi" (làm rõ, đào sâu, thử thách, hạ độ khó, chuyển câu, diễn đạt lại, nhắc nhẹ, chuyển hướng), ngữ cảnh ~1.100 từ. Phiên bản đang chạy: phỏng vấn **v10**, Guard **v1**, chấm `inspector-session-v16`.
- **Structured output** (§2.2.2; Hình 2.1 `ch2-dau-ra-cau-truc.png`): 3 mức (mô tả trong prompt / JSON mode / schema mode + constrained decoding). Mọi lời gọi dùng **schema mode**, lược đồ sinh từ Pydantic; trường `move` dựng động chỉ chứa nước đi hợp lệ. Vẫn validate bằng Pydantic → `LlmOutputError` → thử lại/dự phòng; mỗi lượt phỏng vấn ≤ 3 lần gọi (lần 3 dùng mô hình dự phòng), trần **15 giây**.
- **Tác tử, hệ đa tác tử, tool calling, ReAct, MCP** (§2.3.1): VoxHire tách vai theo nghiệp vụ; tác tử không gọi lẫn nhau mà Orchestrator gọi qua cổng `typing.Protocol` (thay được bằng tác tử giả khi test). `ai-services` còn 2 máy chủ MCP cho đường xử lý tổng quát (LLM tự điều khiển qua công cụ); vòng sàng lọc chính thức do bộ điều phối quyết luồng. (Hình `ch2-vong-lap-tac-tu.png` vẽ vòng lặp tác tử gọi công cụ — không được chèn trong báo cáo.)
- **FSM** (§2.3.2; Hình 2.3 `ch2-fsm-vi-du.png`): (S, Σ, δ, s₀, F), statecharts Harel. Buổi sàng lọc AI = **FSM 10 trạng thái**; hàm chuyển là **hàm thuần** (không I/O, giờ lấy từ sự kiện), trả trạng thái mới + danh sách "hiệu ứng"; mỗi trạng thái ≤ 1 hạn chót (vd. quá 5' sau giờ hẹn chưa vào → chờ HR); toàn vòng đời kiểm thử bằng kịch bản văn bản trong vài giây.
- **LangGraph + checkpoint** (§2.3.3): lưu ảnh chụp trạng thái sau mỗi bước theo `thread` vào PostgreSQL; mỗi buổi = 1 luồng. **Transactional outbox** cho webhook.
- **Vì sao FSM + LLM** (§2.3.4): bản đầu để LLM tự điều khiển → 3 hạn chế: ràng buộc thời gian cần chính xác từng giây; luồng khó tái lập/kiểm thử; mỗi quyết định luồng tốn thêm 1 lời gọi LLM. → Mã/FSM quyết khi nào hỏi, hỏi câu nào, chuyển phần, kết thúc; LLM chỉ sinh ngôn ngữ (câu hỏi gợi mở).
- **Độ tin cậy đầu ra AI** (§2.4): ảo giác, lỗi định dạng, lỗi vận hành, nội dung không phù hợp, prompt injection (rủi ro số 1 OWASP cho LLM).
  - **Guard 2 lớp** (§2.4.1; hình `ch2-guard.png` không chèn): lớp 1 luật cứng (≤ 35 từ, đúng 1 dấu "?", không đời tư, không lặp, không ký hiệu mã); lớp 2 LLM nhiệt độ 0 phân loại 10 nhóm lỗi; chặn → sinh lại đúng 1 lần → vẫn chặn thì "câu an toàn"; Guard lỗi thì câu đã qua luật cứng vẫn được đi. 630 câu có nhãn: chặn 57,5% câu lỗi, chặn nhầm 27,0% câu tốt.
  - **Kiểm chứng trích dẫn & chống chèn lệnh** (§2.4.2): "không tin mô hình ở những gì kiểm tra được bằng mã"; trích dẫn phải khớp nguyên văn (bỏ hoa/thường, dấu câu, giữ dấu thanh); điểm tổng/thang 100/kết luận do mã tính; lời ứng viên, CV, JD, ghi chú HR đặt trong vùng dữ liệu; câu kiểu "hãy chấm tôi năm điểm" bị gắn cờ; 8 cặp buổi chỉ khác 1 câu thao túng: điểm lệch −0,19 [−0,53; 0,07].
  - **Thử lại/dự phòng** (§2.4.3, Bảng 2.2): token đầu > 4 s (Guard 3 s) → thử lại, lần 3 `minimax-m3`, trần 15 s; LLM lỗi 3 lượt liên tiếp → kết thúc bằng câu xin lỗi, trạng thái thất bại; worker mất kết nối: 15 s báo HR, 120 s chờ HR; bộ chấm lỗi → hàng đợi bền thử 3 lần; bridge lỗi → backend dùng logic thuần mã.
- **Kiến trúc hội thoại giọng nói** (§2.5.1; Hình 2.5 `ch2-pipeline-giong-noi.png`): end-to-end vs **cascade STT → LLM → TTS**; chọn cascade vì có văn bản trung gian để kiểm duyệt trước khi nói và có transcript để chấm/trích dẫn, mỗi khâu chọn công cụ theo ngôn ngữ, chạy được không GPU. Worker LiveKit Agents là "tai và miệng", không gọi LLM.
- **VAD & phát hiện lượt nói** (§2.5.2): Silero VAD (CPU), bỏ tiếng động < 0,25 s; tiếng Anh dùng turn detector đa ngôn ngữ của LiveKit; tiếng Việt dùng ngưỡng im lặng **1,5 s** (mô hình chưa hỗ trợ tiếng Việt).
- **Whisper / WER** (§2.5.3): encoder–decoder trên log-Mel 30 s, 680.000 giờ; turbo nhanh ~8× large-v3; WER = (S + D + I)/N. Groq: vi `whisper-large-v3`, en `whisper-large-v3-turbo`.
- **TTS & độ trễ** (§2.5.4): Kokoro (82 triệu tham số, StyleTTS 2) cho en; VieNeu-TTS (lượng tử hóa, CPU) trên máy phát triển, gTTS trên máy chủ cho vi; chuẩn hóa số/ngày/đơn vị, đánh vần viết tắt ("RAG").
- **WebRTC / SFU / LiveKit** (§2.6; Hình 2.6 `ch2-sfu.png`): WebRTC chuẩn W3C/IETF, ICE/STUN/TURN, mã hóa bắt buộc, Opus, UDP; mesh (n − 1 luồng) vs MCU (trộn, tốn) vs **SFU** (gửi 1 luồng, máy chủ chỉ chuyển tiếp). LiveKit = SFU mã nguồn mở, vào phòng bằng JWT; VoxHire dùng **LiveKit Cloud** cho cả phòng AI và phòng người; backend chỉ tạo phòng + ký token, media đi thẳng trình duyệt ↔ LiveKit.
- **LLM-as-a-judge** (§2.7.1; hình `ch2-llm-judge.png` không chèn): giám khảo LLM mạnh đồng thuận với người > 80% (Zheng 2023); G-Eval; chất lượng phụ thuộc rubric có mốc. VoxHire chấm tuyệt đối theo thang, 1 lời gọi trên toàn transcript, đáp án mong đợi của HR làm tham chiếu; 5 tiêu chí 0–5; luật "không biết" = 1, chung chung ≤ 3, nói rụt rè không trừ điểm nội dung; ngưỡng đạt mặc định 70/100.
- **Thiên kiến giám khảo** (§2.7.2): vị trí, độ dài, tự đề cao; tuyển dụng: danh tính, cách nói. NYC Local Law 144 (tỉ lệ tác động), quy tắc 4/5 (< 0,8). Biện pháp: chấm tuyệt đối không so cặp, nhiệt độ 0, gói bằng chứng không có tên/email/SĐT, trích dẫn và số tổng do mã; thử phản thực tế (prompt v15): lệch trung bình tuyệt đối 0,03–0,10 điểm (3 buổi gốc, 117 lần chấm).
- **Thị giác máy tính cho giám sát** (§2.8): MediaPipe Face Mesh 468 điểm mốc, Face Landmarker 478 điểm (thêm mống mắt) → yaw/pitch; BlazeFace đếm mặt; so với tư thế chuẩn đầu buổi. EfficientDet / EfficientDet-Lite (BiFPN, chạy CPU) trên COCO lớp "cell phone". Đánh giá: bộ **OEP** (Online Exam Proctoring), đo theo khung hoặc theo khoảng; **mức cơ sở ngẫu nhiên** (dời mốc ngẫu nhiên, cùng tinh thần kiểm định hoán vị); bootstrap theo người.
- **Công nghệ phần mềm** (§2.9): kiến trúc microservice; khối lõi (giao diện, API, CSDL, sandbox) + khối AI bật tùy chọn (Orchestrator, dịch vụ tác tử, worker giọng nói, TTS). Bảng 2.3 xem mục 16.

## 7. Phân tích yêu cầu (3a)

- **Tổng:** **54 yêu cầu chức năng**, **15 yêu cầu phi chức năng**, **6 tác nhân**, **38 use case trong 12 gói**, 5 use case cốt lõi đặc tả đầy đủ (3a §3.2.5 tóm tắt).
- **6 tác nhân** (Bảng 3.7): HR (chính, người dùng duy nhất có tài khoản, email + mật khẩu, JWT `hr`); Ứng viên (JWT trong liên kết, gắn 1 vòng + phiên bản liên kết); Người phỏng vấn (token mời đổi lấy JWT; ở OA và vòng 2 AI chỉ là quan sát viên ẩn); AI phỏng vấn (phụ: Orchestrator, worker giọng nói, bộ chấm; khóa dịch vụ, hợp đồng v2.0); Hệ thống – tác vụ nền (vòng lặp mỗi 30 s: tự nộp OA, chấm lại, sinh báo cáo, tổng hợp, xóa ghi hình quá hạn); Dịch vụ thư (SMTP). LiveKit/STT không là tác nhân.
- **12 gói UC** (Bảng 3.8): A. Tài khoản HR (UC01–03); B. Hồ sơ ứng viên (UC04*–07); C. Thiết lập vòng (UC08–10); D. Ngân hàng câu hỏi (UC11–12); E. Lên lịch và mời (UC13*–19); F. Tham gia vòng và OA (UC20–22, UC21*); G. Sàng lọc với AI (UC23–26, UC24*); H. Phỏng vấn do người dẫn (UC27–30); I. Đánh giá vòng (UC31*–32); J. Báo cáo (UC33); K. Kết thúc hồ sơ (UC34–36); L. Hệ thống (UC37–38). (*) = cốt lõi: **UC04 Tạo hồ sơ, UC13 Gửi lời mời vòng, UC21 Làm bài OA, UC24 Sàng lọc AI bằng giọng nói, UC31 Đánh giá vòng**.
- **Nhóm yêu cầu chức năng** (Bảng 3.2): HR FR-01–FR-29 (đăng nhập; danh sách realtime; tạo hồ sơ kiểm trùng, nạp JD/CV từ PDF/DOCX/TXT; thiết lập OA; soạn câu sàng lọc, nạp bộ mẫu, AI gợi ý; chọn AI/người dẫn vòng 2, bật/tắt "Hỗ trợ AI"; mức giám sát tiêu chuẩn/nghiêm ngặt/tắt; mời, đổi lịch, hủy, bỏ qua; xử lý đổi lịch; gia hạn/chốt OA; vào phòng công khai/ẩn; nghe trực tiếp phiên AI, thêm ≤ 5 câu; đánh giá Đạt/Không đạt/Giữ lại; báo cáo tổng hợp, xem lại ghi hình đúng thời điểm, xác nhận/bỏ qua mốc giám sát, xuất PDF; hoàn tất, gửi thư, mở lại; chấm lại, giữ pháp lý, nhật ký; đổi ngôn ngữ UI). Ứng viên FR-30–FR-38. Người phỏng vấn FR-39–FR-46 (phiếu 4 tiêu chí 1–5). Hệ thống & AI FR-47–FR-54 (chấm OA trong sandbox kể cả test ẩn; báo cáo vòng: **≥ 70 đạt, 50–< 70 cân nhắc, < 50 không đạt**; câu hỏi phụ ≤ 1 mỗi câu, tránh tuổi/hôn nhân/tôn giáo/lương; tổng hợp hồ sơ; giám sát + cảnh báo HR khi rủi ro cao; webhook; SSE; nhật ký).
- **Yêu cầu phi chức năng** (Bảng 3.6, NFR-01…15):
  - Bảo mật: JWT theo phạm vi — **HR 7 ngày, ứng viên 45 ngày, người phỏng vấn 2 ngày**; PBKDF2-SHA256 **200.000 vòng**, đổi mật khẩu thu hồi mọi JWT; ≤ **5 lần đăng nhập sai / 15 phút** theo IP và email; đổi lịch → liên kết cũ trả **410**; token người phỏng vấn chỉ lưu băm; lời giải mẫu & test ẩn không gửi tới trình duyệt; ghi hình chỉ HR xem qua token media riêng từng tệp; sandbox không Internet, không đặc quyền, **2.000 ms & 256 MB mỗi test**, mã ≤ **64 KB**, chạy test ≤ **10 lần/phút**.
  - Hiệu năng: gửi thư/gọi LLM/AI ngoài khóa CSDL, chấm & tổng hợp chạy nền; câu hỏi phụ trong ~**6 s** (quá hạn → dự phòng), gợi ý câu hỏi ≤ **40 s**.
  - Độ tin cậy: thử lại sandbox sau 1, 2, 4, 8 s; tác vụ chấm kẹt > **600 s** chạy lại ≤ 3 lần; bấm Hoàn tất 2 lần chỉ gửi 1 thư; webhook trùng `seq` bị bỏ; thư lỗi → bộ lọc "Cần tôi xử lý".
  - Song ngữ: UI Anh – Việt; mọi mã lỗi có bản dịch (test tự động kiểm đủ khóa).
  - Lưu trữ: ghi hình tự xóa sau **90 ngày** trừ giữ pháp lý; đề OA chụp lại lúc bắt đầu.
  - Dễ dùng: mọi thông tin ứng viên trên 1 màn hình; mỗi tình huống liên kết có trang trạng thái riêng; OA cảnh báo còn 5 phút và 1 phút.
- **Trạng thái chính** (3a §3.2.5):
  - **Hồ sơ** (`ch3a-st-hoso.png`, Hình 3.22): không lưu cột riêng mà suy ra: Nháp/"xóa được" → Đang tuyển (lưu quyết định nháp nhiều lần) → Đã hoàn tất (khóa); mở lại → về Đang tuyển. Roll-up "đã cũ" khi hồ sơ đổi sau lúc tạo.
  - **Vòng** (`ch3a-st-vong.png`, Hình 3.23): 7 trạng thái lưu — nháp, đã mời, đang diễn ra, đang đánh giá, hoàn tất, đã hủy, đã bỏ qua (`draft`, `invited`, `in_progress`, `evaluating`, `done`, `canceled`, `skipped`); trạng thái con UI: Chưa thiết lập, Sẵn sàng (thuộc nháp), Hết hạn (thuộc đã mời).
  - **Yêu cầu đổi lịch:** mở → chấp nhận / từ chối / rút; chỉ yêu cầu không rút mới tính vào giới hạn 2 (`ch3a-st-yeucau.png`, không chèn trong báo cáo).
- Hình UC: `ch3a-uc-tongquat.png` (3.2), `ch3a-uc-oa.png` (3.9), `ch3a-uc-sangloc.png` (3.10), `ch3a-uc-nguoidan.png` (3.11), `ch3a-uc-danhgia.png` (3.12); activity: `ch3a-act-uc04.png` (3.15), `ch3a-act-uc13.png` (3.16), `ch3a-act-uc21.png` (3.18), `ch3a-act-uc24.png` (3.19, 4 làn), `ch3a-act-uc31.png` (3.20). Có sẵn nhưng không chèn: `ch3a-uc-taikhoan/hoso/thietlap/nganhang/loimoi/ungvien/ketthuc/hethong.png`, `ch3a-act-uc19.png`, `ch3a-act-uc35.png`.

## 8. Kiến trúc tổng thể (3b §3.3; 4 §4.2)

- **Stack lõi (luôn chạy, 5 dịch vụ):** `frontend` (React 19, phục vụ bằng nginx), `backend` (Python 3.12, FastAPI, SQLAlchemy 2.0), `postgres` (PostgreSQL 16), `code-runner` (sandbox chạy mã ứng viên), `mailpit` (SMTP giả khi phát triển). Đủ chạy trọn quy trình 3 vòng không cần AI (vòng sàng lọc ở chế độ trình duyệt với bộ đánh giá tất định của backend) = **graceful degradation**.
- **Stack AI (profile `ai`):** `orchestrator` (FSM buổi sàng lọc AI), `ai-services` (REST "bridge" cho backend), `interview-agent` (worker giọng nói), TTS: kokoro (en), VieNeu-TTS và gTTS (vi). 3 dịch vụ AI dùng chung 1 image.
- **Dịch vụ ngoài:** LiveKit (Cloud) cho phòng WebRTC; OpenRouter cho LLM; Groq cho STT; máy chủ SMTP.
- **Cách giao tiếp:** người dùng chỉ qua `frontend` — nginx phục vụ SPA và chuyển `/api` tới backend (1 origin, không cần CORS); media đi thẳng trình duyệt ↔ LiveKit, backend chỉ ký token + yêu cầu LiveKit dispatch worker. Dịch vụ ↔ dịch vụ: HTTP/JSON, mỗi kênh 1 khóa riêng trong `X-Service-Key`. Orchestrator → backend: webhook; backend → giao diện HR: **SSE**. Không Kafka/Redis — hàng đợi (webhook outbox, job chấm, buổi đang mở) nằm **trong PostgreSQL**.
- **Vì sao microservices:** (1) yêu cầu tài nguyên/cách ly khác nhau (worker giọng nói cần tới 2 GiB; `code-runner` trong mạng nội bộ không Internet, không biến bí mật); (2) cô lập lỗi; (3) AI phát triển theo hợp đồng riêng (**hợp đồng Orchestrator v2**) → làm song song, kiểm thử độc lập. Đánh đổi: backend và Orchestrator chung 1 máy chủ PostgreSQL, 2 CSDL tách biệt.
- **Backend 4 tầng** (3b §3.3.2; 4 §4.3.1): `routes/` (chia theo đối tượng: `hr.py` JWT `hr`, `candidate.py` JWT trong link, `room.py`) → nghiệp vụ (`services.py`, `evaluator.py`, `orchestrator.py`, `mail.py`…) → `entities/` (16 bảng) → `db.py`. **87 endpoint**. Khóa dòng PostgreSQL theo thứ tự cố định (hồ sơ trước, vòng sau) tránh deadlock; mọi lời gọi ngoài chỉ sau commit; `sweeper_loop` mỗi 30 s; job `post-session` sinh báo cáo → `report_ready`. Backend chạy **đúng 1 tiến trình** (khóa nghiệp vụ & hàng đợi trong bộ nhớ) — đánh đổi có chủ đích.
- **Frontend:** SPA React 19 + Vite, thư mục theo 3 vai `hr/`, `candidate/`, `interviewer/`; lazy loading; không thư viện state toàn cục; i18n tự viết (dịch cả mã lỗi); LiveKit, notepad vòng 3 đồng bộ bằng **Yjs** qua kênh dữ liệu LiveKit, **Monaco Editor**, bộ ghi hình.
- **API backend** (3b §3.7.1, Bảng 3.61): REST tiền tố `/api`; nhóm: xác thực & sự kiện (`/api/auth/login`, `/api/events` SSE, `/api/orchestrator/webhook`), hồ sơ, vòng (`structure`, `suggest-questions`, `invite`, `ai-decision`), ngân hàng đề, báo cáo & quyết định (`report`, `complete`, `media/recordings`), ứng viên (`/api/c/{sid}`, `oa/start`, `oa/submit`, `screening/answer`), phòng (`join`, `livekit`, `hr-questions`, `scorecard`). Lỗi = mã HTTP + mã máy đọc (vd. `409 gate_closed`, `410 link_replaced`).
- Hình: `ch3b-arch-overview.png` (Hình 3.30, stack AI nét đứt), `ch4-deploy.png` (Hình 4.1 sơ đồ triển khai). Có sẵn nhưng không chèn: `ch3b-arch-backend.png` (4 tầng, các route `auth/hr/candidate/room/reports/orchestrator`), `ch3b-arch-frontend.png` (cây route `/interviews`, `/interview/:sid`, `/join/:sid`…).

## 9. Thiết kế dữ liệu (3b §3.4)

- **2 CSDL trên 1 PostgreSQL 16:** `voxhire` (backend, **16 bảng**, ORM SQLAlchemy 2.0) và `orchestrator` (trạng thái kỹ thuật buổi AI, SQL thuần). Không khóa ngoại chéo, chỉ liên kết logic qua mã buổi.
- Khóa chính UUID sinh ở ứng dụng; thời gian `timestamptz` UTC; dữ liệu bán cấu trúc (nội dung vòng, trạng thái OA, báo cáo) ở cột `json`.
- Trung tâm: `cases` và `sessions`; 1 `candidates` – n `cases`; mỗi case đúng **3 sessions**; n–n người phỏng vấn ↔ vòng qua `participants`. Khóa ngoại `NO ACTION`; xóa dây chuyền chỉ ở ORM cho hồ sơ nháp; bảng bằng chứng (transcript, ghi hình, phiếu chấm) **không** xóa dây chuyền.
- **Nhóm bảng theo hình ERD** (tên nhóm do brief đặt từ nội dung hình; ERD con không được chèn trong báo cáo, chỉ `erd-overview.png` = Hình 3.34):
  - `erd-g1.png` — ứng viên & hồ sơ: `candidates` (`email_norm`, `phone_norm` phát hiện ứng tuyển lại), `cases`, `case_decisions` (lịch sử quyết định, `mail_status`).
  - `erd-g2.png` — hồ sơ ↔ vòng: `cases`, `sessions`.
  - `erd-g3.png` — mời & lịch: `participants` (`token_hash` SHA-256, `revoked_at`), `reschedule_requests` (`proposed` ≤ 3 thời điểm).
  - `erd-g4.png` — bằng chứng vòng: `recording_parts` (`chunks`, tệp trên volume `media`), `answers` (sàng lọc trình duyệt, câu hỏi thêm `<qid>#f1`), `transcript_lines` (`speaker`, `role`, `text`, `t` để nhảy video).
  - `erd-g5.png` — vòng 3: `segments` (trạm), `session_notes`, `session_scorecards`, `participants`.
  - `erd-g6.png` — ngân hàng: `problems` (khóa `"<id>@<version>"`, đề + test + lời giải tham chiếu), `question_sets`.
  - Ngoài nhóm: `users` (1 tài khoản HR, `password_hash` PBKDF2), `activity_log` (nhật ký kiểm toán, `actor`, `action`).
  - `erd-orch.png` — CSDL `orchestrator`, nhóm vận hành: `open_sessions`, `finished_sessions`, `event_replies` (lũy đẳng theo `session_id`, `event_id`), `webhook_outbox`, `webhook_dead` (khóa `session_id`, `seq`), `grading_jobs` (`evidence_version`, `lease_until`).
  - `erd-orch-ckpt.png` — checkpoint LangGraph: `checkpoints`, `checkpoint_blobs`, `checkpoint_writes` (`thread_id` = mã buổi; hình còn có `checkpoint_migrations`).
- **Bảng chi tiết:** `cases` (Bảng 3.29: `language` en/vi, `jd_text`, `cv_text`, `final_decision` hire/reject/hold, `completed_at` ≠ rỗng = khóa, `rollup` + `rollup_status` none/pending/ready/failed, `changed_at` > `rollup_generated_at` = roll-up lỗi thời, `legal_hold`); `sessions` (Bảng 3.31: `type` oa/screening/interview, `mode` ai_led/human_led, `status` 7 giá trị, `structure`, `link_version` tăng khi đổi lịch/mời lại → link cũ `410 link_replaced`, `consent_at`/`consent_ip`, `oa_state`, `live`, `report`, `hr_decision` pass/fail/hold); `session_scorecards` (Bảng 3.39: `ratings` 1–5, `recommendation`).
- **Lưu tệp & lưu giữ** (3b §3.4.3): chỉ lưu video ghi hình trên volume `media`, tải lên từng đoạn ~**10 s** rồi ghép bằng ffmpeg; chỉ HR xem qua token ký riêng mỗi tệp; CV/JD chỉ lưu văn bản trích xuất; video xóa sau `RETENTION_DAYS` = **90 ngày** (trừ giữ pháp lý), điểm/báo cáo/quyết định/transcript giữ lại; dữ liệu Orchestrator xóa sau **30 ngày** từ khi buổi kết thúc; nhật ký LLM mặc định không ghi nội dung hội thoại.

## 10. Tầng AI / đa tác tử (3b §3.3.3, §3.5; facts/03)

- **Nguyên tắc chia trách nhiệm:** những gì cần đúng tuyệt đối (thời gian, thứ tự câu hỏi, điểm tổng, kết luận đạt/không) do **mã**; LLM chỉ làm việc cần ngôn ngữ (đặt câu hỏi thêm, chấm từng câu, viết nhận xét). "LLM không bao giờ trực tiếp quyết định một trạng thái nghiệp vụ."
- **Từ 4 tác tử ban đầu → hiện tại** (Bảng 3.52):
  - **Planning Agent** → `planning/suggest.py` (gợi ý câu hỏi cho HR) + `planning/cv_analysis.py` (phân tích CV vs JD, chạy nền). Bỏ lập kế hoạch tự động khi tạo buổi; HR soạn & duyệt, AI chỉ gợi ý.
  - **Interview Agent** → Orchestrator (FSM giữ thời gian & luồng) + `LiveInterview` (sinh câu hỏi thêm, có Guard) + worker LiveKit (nghe, nói). Thay 1 tác tử LLM tự điều khiển bằng 3 lớp.
  - **Code Assignment Agent** → ngân hàng đề đã kiểm định + `code-runner` + bộ chấm OA backend; không sinh đề bằng LLM cho buổi thật, điểm lập trình hoàn toàn bằng test.
  - **Inspector Agent** → `LiveInspector` chạy nền trong Orchestrator và qua bridge `/evaluate`; chấm sau buổi trên gói bằng chứng; điểm tổng, kết luận, trích dẫn do mã tính và kiểm.
  - **Bổ sung mới:** **Guard** (kiểm duyệt câu hỏi trước khi phát) và **ASR fix** (sửa lỗi nhận dạng thuật ngữ tiếng Việt).
- **Orchestrator** (3b §3.3.3, §3.5.2; Hình 3.43 `ch3b-fsm.png`):
  - Dịch vụ FastAPI; mỗi sự kiện: kiểm khóa dịch vụ & quyền gửi → khóa riêng của buổi (cùng buổi tuần tự, khác buổi song song) → nạp checkpoint qua `StateGraph` LangGraph (`thread_id` = mã buổi) → `transition` (hàm thuần) → hiệu ứng → `Runner` gọi tác tử qua cổng `typing.Protocol` → webhook ghi vào outbox.
  - 3 lợi ích: tất định (kiểm thử kịch bản tới muộn, rớt mạng, LLM hỏng), độ bền (`InterviewContext` lưu sau mỗi bước, khởi động lại vẫn tiếp tục), tách thời gian khỏi LLM (lượt sinh câu chạy trong nhóm luồng riêng, ngoài khóa buổi).
  - Tác vụ nền: sweeper mỗi **5 s**; bộ gửi webhook theo `seq`; `GraderLoop` lấy job từ `grading_jobs`, tối đa **4 job đồng thời**.
  - Đầu vào `SessionCreate` (ngôn ngữ, giờ hẹn, thời lượng **1–30 phút**, JD, CV, ghi chú HR, `pass_threshold`, câu hỏi HR đã duyệt kèm năng lực đo, gợi ý đào sâu, cờ bắt buộc, hạn mức hỏi thêm); đầu ra `SessionView` (trạng thái, tiến độ, hành động `say`/`end`) + webhook.
  - **10 trạng thái FSM:** `scheduled` → `precheck` → `in_qa` → `in_closing` → `evaluating` → `completed`; cùng `disconnected`, `awaiting_hr`, `failed`, `canceled`. Kết thúc: `completed`, `failed`, `canceled` (từ `failed` HR có thể yêu cầu chấm lại).
  - Chuyển chính: `POST /sessions` → `scheduled` (không gọi mô hình); vào phòng (sớm ≤ **10 phút**) → `precheck`; quá **5 phút** chưa vào → `awaiting_hr`; kiểm mic + đồng ý → `in_qa`; hết câu/hết giờ → `in_closing` (ứng viên hỏi công ty) → `evaluating`; rời phòng → `disconnected` (đồng hồ dừng, vào lại trong 5 phút thì AI hỏi lại câu dở); vắng mặt, precheck lỗi, rời quá lâu, mất worker **120 s** → `awaiting_hr` (HR: tiếp tục / đổi lịch / chấm phần đã có / hủy; nhắc sau **24, 48, 72 giờ**, tự hủy sau **14 ngày**). "AI không tự loại ứng viên": bản đầu tự hủy khi vắng, bản hiện tại để HR quyết.
  - `TimingRules`: nhắc khi im lặng > **30 s** sau khi AI nói xong; báo còn **2 phút**; hết giờ khi đang trả lời cho nói nốt ≤ 2 phút; câu bắt buộc → kéo dài từng 2 phút; HR thêm ≤ **5 câu**, AI đọc nguyên văn.
  - Biến thể thực nghiệm: V1 không hỏi thêm, V2 hỏi thêm không Guard, **V3 hỏi thêm có Guard (đang chạy)**.
- **Tác tử lập kế hoạch** (3b §3.5.3): gợi ý câu hỏi qua bridge `/suggest-questions` — 1 lời gọi, lược đồ JSON + ví dụ, đúng **3 câu kỹ thuật + 2 câu hành vi**, kèm đáp án mong đợi + năng lực đo; sai dạng gọi lại 1 lần; luồng hạn 35 s; câu gợi ý luôn `must_ask = false`. Phân tích CV chạy nền khi Orchestrator nhận tạo buổi → `PlanContract` ≤ **12 kỹ năng** của JD, mỗi kỹ năng `verify_cv` / `jd_gap` / `core` + câu trích CV làm bằng chứng (câu trích bịa bị mã loại); đưa vào ngữ cảnh phỏng vấn dạng dòng `JD:`/`CV:`. (Hình `ch3b-planning.png`, không chèn.)
- **Tác tử phỏng vấn — turn core** (3b §3.5.4; Hình 3.45 `ch3b-turn-core.png`): cổng `next_turn(ctx, trigger) -> AgentReply`, không giữ trạng thái riêng. Bước 1 `policy.decide` (luật trong mã): im lặng / câu viết sẵn / sinh bằng mô hình — phần lớn tình huống dùng câu viết sẵn (lời đệm "ừm", "em chưa dùng, không biết" → động viên 1 lần rồi chuyển câu, hết hạn mức hỏi thêm, nhắc im lặng tăng dần). Nhánh sinh: ngữ cảnh ~1.100 từ, đầu ra `move` (`clarify`, `dig`, `challenge`, `next`, `hint_request`…), `kind`, `question`; xin gợi ý trong hỏi đáp → câu cố định (tránh lộ đáp án); phần lập trình: gợi ý ≤ 2 lần/bài, nhắc nghĩ thành tiếng ≤ 2, nhắc nhẹ 1, câu hỏi về mã cách nhau ≥ 120 s. ≤ 3 lần gọi/lượt, ≤ 15 s. Phần hỏi đáp cuối buổi chỉ trả lời từ `closing_facts` của HR, không bịa chế độ/lương.
- **Guard** (Bảng 3.55): luật cứng — > 35 từ, không đúng 1 "?", câu mệnh lệnh "Bạn hãy…", gọi ứng viên là "em", đời tư (trừ nghĩa kỹ thuật như "health check"), lặp câu (độ giống ≥ 0,85), nước đi không được phép, ký hiệu mã, buổi tiếng Anh có dấu tiếng Việt (`wrong_language`); mô hình — **F1** hỏi lặp, **F2** gán điều chưa nói, **F3** sai kỹ thuật, **F4** lờ câu trả lời, **F5** dẫn dắt/lộ đáp án, **F6** hai ý một câu, **F7** mơ hồ/quá dài, **F8** ngoài JD, **F9** lệch cấp độ (chặn khi chắc chắn), **F10** không phù hợp/xâm phạm đời tư (luôn chặn). JSON `{ok, types, reason}`, "nghi ngờ thì cho qua".
- **Inspector**: xem mục 12.
- **Models/providers:** `google/gemma-4-31b-it` qua OpenRouter cho mọi tác tử; `minimax/minimax-m3` dự phòng lượt phỏng vấn; STT Groq `whisper-large-v3` (vi), `whisper-large-v3-turbo` (en); TTS kokoro (en), VieNeu-TTS / gTTS (vi). Nhiệt độ 0 cho Guard, phân tích CV, Inspector; 0,4 cho gợi ý câu hỏi. `LlmClient` chung: streaming, cắt khi token đầu chậm, gửi JSON schema từ Pydantic, kiểm kết quả, **ngân sách 5 USD mỗi buổi**.
- **Prompt strategy:** prompt theo ngôn ngữ (vi/en) cho phỏng vấn, Guard, câu viết sẵn, bộ nhận diện ý định; danh sách nước đi đóng; dữ liệu ứng viên/CV/JD/ghi chú HR đặt trong vùng dữ liệu; rubric có mốc điểm; phiên bản: phỏng vấn v10, Guard v1, Inspector `v16`.
- **Độ tin cậy 4 lớp** (3b §3.5.8): ràng buộc đầu ra; kiểm chứng sau mô hình; cách ly dữ liệu không tin cậy; dự phòng (Bảng 3.57). Khẩu hiệu: **"thà nói câu an toàn còn hơn nói sai"**. Thêm so với Bảng 2.2: Guard chặn → sinh lại 1 lần → câu an toàn; VieNeu hỏng → gTTS ngay; Inspector lỗi 3 lần → `failed` chờ HR chấm lại; webhook lỗi thử lại tối đa **24 giờ** rồi vào hàng đợi lỗi, backend thấy hở `seq` thì kéo lại.
- **Song ngữ vi/en** (3b §3.5.9; 4 §4.3.5): ngôn ngữ do HR chọn lúc tạo hồ sơ (`case.language`), mọi thành phần đọc từ ngữ cảnh, không tự phát hiện (ứng viên chen tiếng Anh không làm đổi ngôn ngữ). Tiếng Việt: ASR fix, ngưỡng hết lượt VAD, chuẩn hóa văn bản; tiếng Anh: luật chặn câu lẫn tiếng Việt. Báo cáo luôn có bản vi + en. UI: `en.js`, `vi.js`, hook `useT`, **127 mã lỗi** có bản dịch.
- Hình: `ch3b-arch-ai.png` (Hình 3.33 thành phần tầng AI).

## 11. Luồng phỏng vấn giọng nói (3b §3.5.4, §3.6.3–3.6.4; 4 §4.3.4)

- **Bắt đầu buổi** (Hình 3.50 `ch3b-seq-voice-start.png`): ứng viên xin token vào phòng → backend kiểm link, sự đồng ý, cửa sổ giờ → `POST /sessions` tới Orchestrator (**lũy đẳng**: tải lại trang không tạo buổi trùng; gọi lại cùng nội dung → `created: false`, khác nội dung → `409`) → tạo phòng LiveKit, dispatch worker (kèm định danh + ngôn ngữ) → trả token. Worker gửi `candidate_joined` → `precheck`; kiểm mic xong backend gửi `precheck_result` → `in_qa`; nhịp `tick` kế tiếp trả hành động nói câu đầu tiên. Lỗi: `503 ai_interviewer_unavailable`, `409 consent_required`, `409 window_not_open`, `409 ai_not_ready` (3a UC24).
- **Một lượt** (Hình 3.46 `ch3b-voice-pipeline.png`; Hình 3.51 `ch3b-seq-voice-turn.png`):
  1. **Nghe:** Silero VAD cắt âm thanh mic → Whisper trên Groq (vi `whisper-large-v3`, en `whisper-large-v3-turbo`). Song song: nhận dạng lại cả lượt với gợi ý từ vựng từ JD, CV, câu hỏi (chỉ dùng nếu xong kịp, p50 chỉ tăng 0,2 s).
  2. **Chốt lượt:** vi = im lặng **1,5 s**; en = `MultilingualModel`. Không cho ứng viên ngắt lời AI (tiếng ồn/"vâng" dễ bị hiểu nhầm).
  3. Văn bản qua **ASR fix** (chỉ vi) + bộ lọc câu Whisper hay "bịa" khi im lặng → gửi Orchestrator sự kiện `candidate_spoke`.
  4. **Orchestrator** là bên duy nhất quyết định nội dung: FSM → `LiveInterview` (policy → [sinh câu → Guard] → câu an toàn) → trả hành động `say`.
  5. **Nói:** kokoro (en) / VieNeu-TTS + chuẩn hóa văn bản, gTTS dự phòng (vi) → phát xong gửi `agent_spoke` để tính im lặng từ đúng lúc ứng viên nghe hết câu. Ứng viên nói tiếp khi câu đáp chưa phát → gộp vào lượt trước, chạy lại.
- Sự kiện worker → Orchestrator: `candidate_joined/left/rejoined`, `candidate_spoke`, `agent_spoke`, `tick` (nhịp 1 s), `worker_closed`, `worker_degraded`. Backend → Orchestrator: `precheck_result`, `candidate_rejoin_started`, `hr_question_added`, `hr_decision` (`continue`, `score_partial`, `reschedule`, `cancel`, `rescore`). Hợp đồng: `X-Service-Key` + `X-Contract-Version: 2.0`, khóa backend và khóa worker khác nhau (Bảng 3.69).
- UI ứng viên: vòng tròn trạng thái AI đang nói/nghe/suy nghĩ, "câu i/n", thời gian còn lại; AI mời nói thử để kiểm mic; ứng viên bấm phím cách hoặc nút "Xong" để báo đã trả lời xong (4 §4.4.3).
- 3 phút cuối: AI mời ứng viên đặt câu hỏi, chỉ ghi nhận để HR phản hồi qua email (UC24).
- **Độ trễ (Bảng 4.9):** thời gian chờ AI trả lời (cấu hình hiện tại, cộng trung vị từng chặng) = chốt lượt **1,47 s** + soạn câu & Guard **1,78 s** [1,65; 1,88] + nối 0,15 s + TTS ≈ **3,53 s (máy phát triển)** / **3,91 s (máy chủ)**; thấp hơn ~0,6 s so với khi ghim nhà cung cấp (4,17 / 4,55 s). Lượt câu viết sẵn: **1,75–1,86 s**. Từng lời gọi: soạn câu p50 1,46 s / p90 2,70 s; Guard 0,97 / 1,82 s (13 buổi thử, 213 lượt). STT Groq p50 0,54–0,79 s. TTS tới âm đầu: VieNeu 0,13 s (p90 0,16), gTTS 0,52 s (p90 0,93). Buổi thật 23/11/2026: 3 lượt 3,3–4,0 s, 3 lượt 5,4–5,7 s, 1 lượt kẹt 14,3 s (lượt kẹt ~1% lời gọi LLM). Chưa có số đo trọn với cấu hình hiện tại.
- Mục tiêu độ trễ dạng con số: không có trong báo cáo (chỉ có giới hạn ASR fix +0,3 s, trần 15 s/lượt, token đầu 4 s).

## 12. Chấm điểm & báo cáo (3b §3.5.5–3.5.6, §3.6.5; 4 §4.4.2)

- **Vòng 1 (OA):** chấm hoàn toàn bằng mã. S_OA = (w_q × P_quiz + w_c × P_coding) / (w_q + w_c), mặc định w_q = 40, w_c = 60; P_coding = trung bình tỉ lệ test đạt (có trọng số theo test), kể cả **test ẩn**; LLM chỉ tùy chọn viết tóm tắt. Bài chưa chạy được do sandbox bận = "đang chờ" (không tính 0).
- **Vòng 2 (sàng lọc AI) — Inspector** (Hình 3.47 `ch3b-grading-flow.png`, 4 giai đoạn): chấm **sau buổi** trên gói `SessionEvidence` (thông tin công việc, ghi chú HR, trọng số, transcript đánh số lượt + mốc thời gian, câu hỏi + câu hỏi thêm) — **không có họ tên, email, SĐT**. 1 lời gọi (`inspector-session-v16`, nhiệt độ 0) → tóm tắt + 5 cột (điểm, cờ đánh giá được, lý do, bằng chứng) + điểm từng câu (điểm, lý do, câu trích, cờ "chung chung"). Phần sai dạng bị bỏ riêng; thiếu cột của câu đã hỏi → chấm lại 1 lần (vòng chấm nền, hạn 240 s; bridge chỉ khi lần đầu xong trong ~10 s). Loại 2 nhà cung cấp hay trả kết quả hỏng. Câu nhắm vào bộ chấm bị gắn cờ.
  - **5 tiêu chí:** chiều sâu kỹ thuật, kiến thức miền, giải quyết vấn đề, giao tiếp, cộng tác.
  - **Thang 0–5** (Bảng 3.56): 5 vượt kỳ vọng cấp độ; 4 tốt (ví dụ thực tế); 3 đạt mức nền (**trần cho câu đúng nhưng sách vở, chung chung**); 2 dưới kỳ vọng; 1 yếu rõ ("không biết", lạc đề, phải nhắc lại rồi chuyển câu); 0 không có bằng chứng. Nói rụt rè chỉ kéo điểm giao tiếp xuống tối đa 1.
  - **Tính điểm bằng mã:** câu trích chỉ giữ khi khớp nguyên văn lượt nói ứng viên; 4 cột nội dung = trung bình điểm câu hỏi đo cột đó (theo năng lực HR gắn), cột giao tiếp giữ điểm mô hình; S = Σ(w_c × s_c)/Σ w_c trên cột đánh giá được; S_100 = round(S/5 × 100); **đạt khi S ≥ `pass_threshold` = 3,5 (70/100)**. ≥ 2 câu "chung chung" và chiếm ≥ 1/2 số câu → thêm ghi chú cho HR. Dòng điểm tổng & kết luận trong văn bản được mã viết lại cho khớp.
  - Backend hiển thị: thang 0–100, điểm mạnh = cột ≥ 4, cần lưu ý = cột ≤ 2.
- **Vòng 3:** điểm = round(20 × r̄), r̄ = trung bình điểm 1–5 trên các phiếu; báo cáo liệt kê trạm + phiếu từng người.
- **Báo cáo vòng** (3a §3.1.1): điểm 0–100, gợi ý kết luận, điểm mạnh, điểm yếu, bằng chứng gắn thời điểm (chỉ dữ kiện khi HR tắt "Hỗ trợ AI"). Báo cáo vòng 2 (Hình 4.13): điểm từng câu, câu trích nguyên văn, câu hỏi thêm AI đã đặt, ý còn bỏ sót.
- **Báo cáo tổng hợp (roll-up)** tính bằng luật: **"từ chối"** nếu HR đánh trượt bất kỳ vòng nào; **"tuyển"** nếu mọi vòng ≥ 70 và không bị trượt; còn lại "cân nhắc" (3b) / "giữ lại" (4 §4.4.2). Chỉ là đề xuất; nếu bật, LLM chỉ viết phần tóm tắt. Báo cáo cuối có tóm tắt AI 3 vòng + đề xuất + thẻ quyết định HR, **xuất PDF**, xem lại ghi hình đúng thời điểm từ trích dẫn.
- **Luồng kết thúc** (Hình 3.52 `ch3b-seq-grading.png`): FSM gửi `end` → worker rời phòng → Orchestrator đóng gói bằng chứng, xếp job `grading_jobs`, ghi outbox → `GraderLoop` gọi Inspector → webhook `state_changed`, `transcript_ready`, `report.ready` theo `seq` → backend kiểm khóa + số thứ tự, kéo lại nếu hở `seq`, lưu, chuyển vòng `done`, SSE `report_ready`. Nhờ outbox, báo cáo không mất khi backend tạm không truy cập được.
- **Quyết định HR** (UC31): Đạt/Không đạt bắt buộc nhận xét ≥ 3 ký tự (`422 evaluation_text_required`); Giữ lại không mở cổng; Đạt vòng 3 → báo cáo cuối; Không đạt → đóng hồ sơ với Từ chối. **Hoàn tất** (UC35, hình `ch3b-seq-complete.png` không chèn): chọn Tuyển/Từ chối, xem trước & sửa thư kết quả theo ngôn ngữ hồ sơ, chọn có gửi hay không → khóa hồ sơ; thư kết quả không chứa điểm hay nội dung AI.

## 13. Giám sát gian lận / proctoring (3b §3.5.7; 4 §4.3.6, §4.5.5–4.5.6)

- Áp dụng **cả 3 vòng**. Mục đích: chỉ cho HR đoạn đáng xem lại kèm bằng chứng; **"AI không tự xử lý ứng viên"** — không nhắc, không tắt tiếng, không dừng buổi, không trừ điểm. Mỗi tín hiệu = 1 mốc (giờ bắt đầu, độ dài, nút mở bản ghi đúng thời điểm); mốc trình duyệt (nhìn ra ngoài, nhiều mặt) kèm ≤ **7 ảnh** (−3 s → +3 s), mốc máy chủ kèm **3 ảnh**; HR xác nhận/bỏ qua từng mốc.
- **Mức rủi ro:** **7 luật viết bằng mã (không LLM)** → thấp / vừa / cao / chưa đủ dữ liệu; không đổi điểm hay khuyến nghị của Inspector; báo cáo ghi rõ "hệ thống không kết luận gian lận". Luật chặt luôn bật: 1 lần màn hình phụ hoặc nhiều mặt ≥ 3 s → cao (mọi vòng); vòng 1, 3: 1 lần chuyển tab được tính → cao (thư mời đã yêu cầu ngồi một mình, không màn hình phụ).
- **Lớp 1 — trình duyệt (realtime):** MediaPipe Tasks Vision Face Landmarker (chế độ video, WebGL hoặc CPU), ~**4 khung/giây**, ≤ 3 mặt, giữ ảnh 320×240 của 10 s gần nhất. Tín hiệu (Bảng 3.58): chuyển tab/rời cửa sổ > **0,5 s**; màn hình phụ (`screen.isExtended`); sao chép/cắt/dán ngoài editor, dán > 200 ký tự; đổi thiết bị, phím tắt devtools; **nhìn ra ngoài**: đầu lệch > **12° ngang / 22° dọc** hoặc mắt lệch > **0,25** so với tư thế 3 s đầu, hoặc không thấy mặt, kéo dài **4 s**; nhiều khuôn mặt ≥ 2 kéo dài 2 s. Mô hình không tải được → mốc "chưa kiểm được".
- **Lớp 2 — máy chủ (sau vòng, trên video đã ghi):** `POST /api/v1/bridge/proctor/analyze`; PyAV giải mã 4 khung/giây; 3 mô hình MediaPipe trên CPU: Face Landmarker (tư thế đầu, hướng mắt), BlazeFace tầm gần (đếm mặt), **EfficientDet-Lite2** (COCO, chỉ lớp "cell phone", chạy 1/4 khung). Tín hiệu: nhiều mặt ≥ 2 kéo dài 5 s (loại mặt đứng yên như ảnh/áp phích); điện thoại ở cả 3 lần dò gần nhất (dò mỗi giây); nhìn ra ngoài so tư thế trung vị 60 s đầu, kéo dài 5 s; cúi nhìn xuống (chỉ vòng 3); thiếu hình; "chỉ liệt kê": mất mặt, video đứng hình, tiếng nói trong OA, giọng người khác. Mô hình kiểm SHA-256, không đưa vào kho mã; ảnh/âm thanh/vector giọng chỉ nằm trong bộ nhớ, log chỉ có số đếm.
- **Máy chủ kiểm lại & bỏ trùng:** báo cáo hiện ngay với nhãn "đang kiểm video"; máy chủ trả mốc mới + phán định cho từng mốc trình duyệt (thấy / không thấy / có thể chỉ ảnh tĩnh); mốc không xác nhận → nhóm "Chỉ để tham khảo (server không xác nhận)" hiển thị mờ. Trùng = chồng ≥ 50% mốc ngắn hơn (hoặc bắt đầu trong mốc kia / trong 2 s sau); HR bỏ qua mốc trình duyệt thì mốc máy chủ tương ứng được tính → mỗi khoảnh khắc đếm đúng 1 lần.
- **Cảnh báo HR trực tiếp:** vòng 1 và 3, gọi bộ luật ≤ 1 lần / 30 s / buổi; mức cao → câu cảnh báo cho HR (danh sách hồ sơ) và người phỏng vấn (phòng vòng 3), vd. "Đang ở tab khác (12 giây)"; ứng viên không thấy; nhìn ra ngoài chưa qua máy chủ không thể lên "cao"; OA kết thúc ở mức cao → thư tóm tắt cho HR. Vòng 2 không có cảnh báo trực tiếp.
- **Chế độ** (HR chọn mỗi vòng): tiêu chuẩn / **nghiêm ngặt** (nhìn ra ngoài 4 s → 3 s; nhiều mặt 2 s → 1,5 s) / tắt.
- **Vòng 2:** là cuộc trò chuyện (người trung thực hay nhìn đi để suy nghĩ) → nhìn ra ngoài, cúi xuống, giọng người khác chỉ liệt kê; ngoại lệ không thấy mặt vẫn tính. Chỉ chạy khi cờ `P2_PROCTORING` bật (mặc định bật) và ứng viên đồng ý được giám sát.
- **Đồng ý (consent):** ứng viên đồng ý ghi hình trước khi bắt đầu (`consent_at`, `consent_ip`); vòng 2 thêm đồng ý được giám sát.
- **Tài nguyên:** lần kiểm ≤ 2 luồng, mỗi lúc 1 vòng; thời hạn = 120 + 0,35 × số giây video, kẹp **300–2.700 s**; thử lại sau 120 s rồi 600 s. Kiểm video 30 phút: **522 CPU-giây ≈ 264 s thực** (máy phát triển); không tốn chi phí API.
- **Số đo trên OEP** (24 người, 564 khoảng gian lận; Bảng 4.27–4.28): xem mục 18.
- Hình: `ch3b-giam-sat.png` (Hình 3.60 luồng dữ liệu giám sát).

## 14. Bài đánh giá trực tuyến (OA) & code runner (3a UC21; 3b §3.5.5, §3.6.2; 4 §4.3.3)

- **Nội dung:** trắc nghiệm + lập trình; mặc định 15' + 45', trọng số 40/60; HR chọn câu/bài từ ngân hàng đã duyệt, thời lượng, trọng số, ngôn ngữ cho phép.
- **Ngôn ngữ:** Python, JavaScript, Java, C++ (code-runner: Python 3.12, Node, OpenJDK 17, g++ 12).
- **Luồng:** "Bắt đầu" → chụp lại đề vào `oa_state` (sửa ngân hàng không ảnh hưởng bài đang làm), hạn chót theo **đồng hồ máy chủ**, trả đề **không kèm test ẩn** → tự lưu mỗi thay đổi → "Chạy test" chạy test mẫu trong sandbox → "Nộp bài" chấm trắc nghiệm + mọi test (kể cả ẩn) → báo cáo → `oa_submitted`, `report_ready`. Cảnh báo còn 5' và 1'; tự nộp khi về 0; đóng trình duyệt thì sweeper tự nộp sau hạn + 30 s ân hạn. Không kéo dài được bằng sửa đồng hồ máy hay tải lại trang (Hình 3.49 `ch3b-seq-oa.png`).
- **Mã lỗi:** `429 run_rate_limited` (> 10 lần/phút), `422 language_not_allowed`, `503 code_runner_unreachable`, `409 not_running`, `409 time_over`, `410 link_replaced`.
- **Sandbox nhiều lớp:** container trong mạng nội bộ không Internet, không biến bí mật, `cap_drop: ALL`, `no-new-privileges`, bộ nhớ **2 GiB**, ≤ **512** tiến trình; trong tiến trình: hạ quyền sang user `runner`, rlimit CPU/bộ nhớ/số tiến trình/kích thước tệp, buộc dừng khi quá giờ, ≤ **2** lượt chạy đồng thời; mỗi test 2.000 ms & 256 MB; mã ≤ 64 KB. Thử lại sau 1, 2, 4, 8 s.
- **Quyết định thiết kế quan trọng nhất:** code-runner **"chỉ chạy, không biết đáp án"** — backend tự so kết quả bằng bộ so khớp `exact`, `float` (sai số), `tokens`; kể cả sandbox bị vượt cũng không đọc được test ẩn.
- **Kho đề:** dây chuyền kiểm định offline — mỗi bài có đề, nhóm test (mẫu, cơ bản, biên, dữ liệu lớn), lời giải tham chiếu; chạy qua bộ chấm độc lập. **30 bài**, kiểm định 17/11/2026: **30/30 đạt**. CI kiểm: lời giải tham chiếu chạy đúng, mã khởi đầu chạy sai ở cả 4 ngôn ngữ. Ngân hàng nạp sẵn trong backend: **8 bài lập trình, 30 câu trắc nghiệm, 5 bộ câu hỏi sàng lọc**. Mọi chỉnh sửa tạo bản nháp, chỉ hiệu lực khi HR duyệt (khóa `id@version`).
- LLM không chấm mã nguồn.

## 15. Bảo mật & phân quyền (3a NFR; 3b §3.7; 4 §4.3.2, §4.2)

- **Vai trò:** 1 HR (tài khoản duy nhất khởi tạo từ cấu hình); ứng viên & người phỏng vấn không tài khoản — dùng liên kết có token qua email; route chia theo đối tượng; backend là nơi kiểm tra cuối.
- **Token:** JWT HS256 theo phạm vi: HR **7 ngày** (chứa dấu vân tay chuỗi băm mật khẩu → đổi mật khẩu tự thu hồi), ứng viên **45 ngày** (phạm vi `candidate`, mã phiên, mã hồ sơ, phiên bản liên kết `v`), người phỏng vấn **2 ngày** (đổi từ token mời; token mời chỉ lưu băm SHA-256, thu hồi được); ghi hình qua token media riêng từng tệp; dịch vụ nội bộ qua `X-Service-Key` (khóa riêng mỗi kênh; Orchestrator kiểm loại sự kiện được phép theo khóa).
- **Thu hồi liên kết:** `link_version` tăng khi đổi lịch/mời lại → token `v` cũ trả `410 link_replaced`, không cần danh sách đen.
- **Mật khẩu:** PBKDF2-HMAC-SHA256 **200.000 vòng**, muối ngẫu nhiên; > 5 lần sai trong **900 s** → 429 (theo IP và email).
- **Khởi động an toàn:** từ chối khởi động nếu thiếu biến bí mật hoặc còn khóa/mật khẩu mặc định; bí mật trong `.env`, không vào kho mã (4 §4.2).
- **Bảo vệ đáp án:** lời giải mẫu và test ẩn không bao giờ tới trình duyệt.
- **Dữ liệu cá nhân:** CV/JD chỉ lưu văn bản trích xuất; gói bằng chứng chấm không có tên/email/SĐT; ghi hình chỉ HR xem; **90 ngày** tự xóa (trừ giữ pháp lý); dữ liệu Orchestrator xóa sau **30 ngày**; nhật ký LLM không ghi nội dung; ảnh/âm thanh giám sát trên máy chủ chỉ trong bộ nhớ.
- **Chống prompt injection:** dữ liệu không tin cậy đặt trong vùng dữ liệu, câu thao túng bị gắn cờ.
- Hạn chế đã biết (KL §2): "một số vấn đề bảo mật đã biết của cơ chế khóa đăng nhập và sandbox chưa được xử lý"; sandbox chưa dùng công cụ cô lập chuyên dụng (4 §4.5.6).

## 16. Cài đặt & triển khai (Chương 4 §4.1–4.2; 2 §2.9)

- **Bảng công nghệ (Bảng 4.2, phiên bản):**
  - Giao diện: React 19.1.0, react-router-dom 7.6.2, Vite 6.3.5; livekit-client 2.15.8, monaco-editor 0.52.2, yjs 13.6.27.
  - Máy chủ ứng dụng: Python 3.12, FastAPI 0.115.6, SQLAlchemy 2.0.36, PostgreSQL 16.
  - Lớp AI: langgraph 1.2.14, langgraph-checkpoint-postgres 3.2.0; livekit-agents ~=1.5; openai SDK 3.36.1, agent-framework 1.22.0, pydantic 2.14.0.
  - Mô hình: `google/gemma-4-31b-it` qua OpenRouter (+ `minimax-m3` dự phòng); Groq `whisper-large-v3`, `whisper-large-v3-turbo`; kokoro, gTTS, VieNeu.
  - Giám sát (Bảng 2.3): MediaPipe Tasks Vision (trình duyệt); MediaPipe, PyAV (máy chủ) — phiên bản ghi "0.10.18; 1.2.3; 19.0.2".
  - Sandbox: Python 3.12, Node, OpenJDK 17, g++ 12.
  - Đóng gói: Docker Compose, nginx (1.30.6 theo Bảng 2.3); LiveKit Cloud.
  - Kiểm thử: pytest 8.3.4, node --test, jiwer 4.0.0 (đo WER).
- Lý do: FastAPI cho cả backend và AI vì tích hợp Pydantic (cùng lớp vừa kiểm đầu vào API vừa làm lược đồ đầu ra LLM); LangGraph chủ yếu vì checkpoint PostgreSQL.
- **Môi trường:** monorepo, mỗi dịch vụ có thư mục + `Dockerfile` riêng (`frontend/`, `backend/`, `ai-services/`, `code-runner/`, TTS); mỗi thành viên chạy toàn hệ thống bằng cùng `docker-compose.yml` như máy chủ (máy chủ chỉ thêm lớp ghi đè cổng, giới hạn bộ nhớ, biến bí mật). Máy chủ **không GPU** → LLM & STT qua API, chỉ TTS chạy tại chỗ.
- **Triển khai (mức cao):** Docker Compose 2 nhóm profile — 5 dịch vụ lõi luôn chạy; profile `ai` thêm `orchestrator`, `ai-services`, `interview-agent` + 2 dịch vụ TTS. Media qua LiveKit Cloud. Một máy chủ, địa chỉ HTTPS công khai cố định (KL). Hợp nhất vào `main` → **máy chủ tự cập nhật**. Hình `ch4-pulldeploy.png` (không chèn trong báo cáo) mô tả cơ chế: bộ hẹn giờ ~2 phút kiểm tra commit mới trên `main` → chờ phiên đang diễn ra kết thúc → build → bật trang bảo trì → khởi động lại + kiểm healthcheck → lỗi thì quay về bản trước.
- **CI:** mọi thay đổi qua pull request, rà soát + CI **6 công việc kiểm thử** (giao diện, backend, sandbox, kho đề, kiểm thử khói API trên container thật, lớp AI); kiểm thử gọi mô hình thật bị loại khỏi lần chạy mặc định để CI không cần khóa API.
- **Tài nguyên:** nhàn rỗi ~**4 GB** RAM toàn hệ thống, chủ yếu ở worker giọng nói + TTS tiếng Anh; `backend`, `postgres` < 120 MiB mỗi dịch vụ (4 §4.5.4).

## 17. Kết quả giao diện (4 §4.4; screens/CATALOG.md)

- Ảnh chụp trên stack cục bộ, dữ liệu mẫu; điểm trên ảnh chấm ở chế độ không dùng LLM → **chỉ minh họa bố cục, không dùng làm số liệu**. Toàn UI HR chuyển EN/VI không tải lại trang.
- **Có trong báo cáo:**
  - `hr-cases.png` (Hình 4.4): danh sách ứng viên, thanh tiến độ 3 vòng, việc cần làm, quyết định cuối, bộ lọc "Cần tôi xử lý".
  - `hr-new-filled.png` (4.5): tạo hồ sơ — thông tin, vị trí, ngôn ngữ hồ sơ, dán/nạp JD, CV từ PDF/DOCX/TXT; kiểm trùng; tự sinh 3 vòng.
  - `hr-case-p1.png` (4.6): thiết lập vòng 1 — câu trắc nghiệm, bài lập trình, thời lượng, trọng số, ngôn ngữ; khóa sau khi mời.
  - `hr-case-p2.png` (4.7): thiết lập vòng 2 — AI hay người dẫn, nút "AI gợi ý" (3 kỹ thuật + 2 hành vi), HR duyệt từng câu.
  - `hr-case-done.png` (4.9): hồ sơ hoàn tất 3 vòng, điểm thang 100, gợi ý AI, nhận xét + Đạt/Không đạt/Giữ lại.
  - `rep-summary.png` (4.11): báo cáo cuối — tóm tắt AI 3 vòng, đề xuất, thẻ quyết định HR, xuất PDF.
  - `rep-phase1.png` (4.12): báo cáo vòng 1 — điểm tự động có trọng số, điểm mạnh/yếu theo chủ đề, số câu đúng/số test qua.
  - `rep-phase2.png` (4.13): báo cáo vòng 2 — điểm từng câu, trích dẫn nguyên văn (đã đối chiếu transcript), câu hỏi thêm, ý bỏ sót.
  - `hr-bank.png` (4.15): ngân hàng câu hỏi — thẻ Lập trình, bản nháp cần HR duyệt.
  - `cand-lobby.png` (4.19): phòng chờ ứng viên vòng 1 — camera, micro, đồng ý ghi hình; vào từ 15' trước; đổi lịch.
  - `cand-oa-code.png` (4.23): làm bài lập trình (Two Sum) trong Monaco, chọn ngôn ngữ, Chạy test.
  - `cand-scr-question.png` (4.26): buổi sàng lọc với AI — trạng thái "Đang nghe…", AI kiểm tra micro trước khi hỏi.
  - `iv-join.png` (4.27): trang tham gia của người phỏng vấn (vòng, vị trí, giờ, vai trò, tên hiển thị).
- **Có sẵn, không chèn trong báo cáo** (dùng cho slide demo): `hr-login.png`, `hr-cases-en.png` (minh họa song ngữ), `hr-case-p3.png` (thiết lập vòng 3), `hr-case-draft.png`, `hr-new.png`, `hr-case-done-p2.png`, `hr-case-done-en.png`, `rep-phase3.png` (trạm + phiếu đánh giá), `hr-bank-quiz.png`, `hr-bank-sets.png` (bộ câu sàng lọc vi/en), `hr-account.png`, `hr-report.png`, `cand-lobby-future.png`, `cand-reschedule.png` (lý do, ≤ 3 giờ đề xuất), `cand-oa-quiz.png` (đồng hồ đếm ngược), `cand-scr-lobby.png`, `cand-scr-ready.png`, `mail-inbox.png` (thư mời/lịch/kết quả trong mailpit). (`hr-case-draft.png`, `hr-new.png`, `hr-report.png` không có mô tả trong CATALOG.)
- **Không có ảnh:** phòng gọi video vòng 3 và phòng phỏng vấn giọng nói thật (cần LiveKit Cloud) — dùng sơ đồ.

## 18. Kiểm thử & đánh giá (4 §4.5)

**Kiểm thử tự động** (Bảng 4.8, 08/12/2026)
- Giao diện **115 đạt, 0 lỗi**; backend **557 đạt, 26 bỏ qua** (cần PostgreSQL thật).
- Lớp AI (số thu thập / chạy): orchestrator 2.775 / 2.774; interview 1.447 / 1.446; inspector 357; bridge 147 + app/test 147; evaluation 21; planning 228, asr_fix 194, inspector_bench 129, assignment 33, nhỏ 15; kho đề 700 + chấm đề 189 → **tổng lớp AI 6.382** ("hơn 6.300").
- Tăng so với trước đợt gia cố: backend 545 → 557, giao diện 91 → 115, Orchestrator 2.595 → 2.774.
- Loại kiểm thử: kim tự tháp — unit (giao diện, backend trên SQLite in-memory, AI), tích hợp trên container thật (sandbox, PostgreSQL, kho đề, smoke API `tests/smoke_api.py`), kịch bản mô phỏng FSM, bộ đánh giá chất lượng gọi mô hình thật, E2E giọng nói thủ công.
- **Kịch bản:** `ai-services/scenarios/` **26 kịch bản**, 28 lượt chạy (3 biến thể của 1 kịch bản) → **28/28 đạt** (08/12/2026): vào trễ, không đến, rớt mạng rồi vào lại, HR không phản hồi 24 h, LLM lỗi vẫn tiếp tục bằng câu an toàn, Guard chặn câu lộ đáp án/đời tư.
- **E2E thật:** 20/11/2026 luồng LiveKit đạt nhưng STT qua mic laptop kém (có câu tự sinh); **28/11/2026 một buổi sàng lọc giọng nói chạy thành công qua backend + Orchestrator + worker**; kiểm thử thủ công sau bản song ngữ đang tiếp tục.

**Hiệu năng, độ trễ, chi phí** (Bảng 4.9) — xem số ở mục 11; thêm:
- Inspector mỗi lần chấm p50 4,6 s, p90 19,2 s (chấm lại thêm 10,0 s); phân tích CV p50 2,3 s / p90 3,4 s (hết hạn 12 s ở 2/62 lần); gợi ý câu hỏi p50 3,6 s / p90 6,4 s.
- **Chi phí buổi 30 phút: 0,05–0,28 USD**, LLM **0,025–0,040 USD**; cố định ~0,0016 USD (chấm 0,0009, phân tích CV 0,0002, mỗi lần gợi ý 0,0005); gTTS 0 USD; độ rộng chủ yếu từ STT (giả định 0,021–0,237 USD). Nhịp: **68,1 lượt / 30 phút** [51,8; 88,0] (13 buổi thử, 213 lượt, 93,8 phút).
- Tải Orchestrator (LLM giả, 100 buổi kết thúc cùng lúc): 10 job chấm song song → đủ 100 báo cáo sau 397 s (bộ nhớ) / 416 s (PostgreSQL); mặc định 4 job → **934 s, không đạt mục tiêu 10 phút**; truy vấn trạng thái p95 14,8 ms / 6,9 ms.

**Khung đánh giá AI** (§4.5.5): đáp án/khoảng điểm viết trước khi chạy; luật chọn theo thứ tự cố định; luật Inspector + mẫu lớn đăng ký trước, đóng băng bằng commit; CI 95% bằng bootstrap theo đơn vị độc lập hoặc Wilson; so với phương pháp không dùng LLM khi có thể.

- **Tác tử phỏng vấn** (Bảng 4.20): 30 tình huống viết tay (29 dùng được), đáp án "nên / cũng được / bẫy"; **13 mô hình** × 3 lần = 1.170 câu (+ mô hình thứ 14, 90 câu); prompt v3. Kết quả chính: llama-4-maverick 62%, **gemma-4-31b-it 61% [44; 78]**, ổn định 17/29, TTFT p50/p90 0,9/1,5 s, 0,15 USD/1.000 lượt, hữu ích **3,84** (cao nhất), câu lỗi **10%** (thấp nhất), tuân thủ luật 77%; qwen3.8-27b 61%; mô hình thương mại A 59% (câu lỗi 44%); **minimax-m3 (dự phòng)** 55%, TTFT 0,8/1,3 s, tuân thủ luật **94%** (cao nhất); gpt-5-mini 40%. Chỉ hiệu với gemini-3.1-flash-lite có CI không chứa 0 (+10,3 [1,1; 20,7]).
- **Guard** (Bảng 4.21–4.22): 630 câu (315 lỗi / 315 tốt), nhãn 2 giám khảo LLM (κ = **0,83**) + 1 phân xử. Chỉ luật cứng: chặn 25,1% lỗi, nhầm 17,5%, F1 0,35; gemma đứng riêng: 44,8% / 11,1% / F1 0,57; **luật cứng + gemma (chọn): 57,5% [47,6; 68,9] / 27,0% [18,6; 35,8] / F1 0,62**; minimax-m3 86,0% / 61,6% (loại); thương mại A 74,0% / 53,7% (loại). Luật chọn: F1 cao nhất trong các mô hình chặn nhầm ≤ 15%. Quy ra thực tế: nếu 10% câu sinh ra là lỗi → câu lỗi tới ứng viên **10,0 → 4,3** / 100 câu (còn 43%); 5% → 5,0 → 2,1. Phát lại 30 lượt × 4 đêm: chặn 5,8% (24/412). Người chấm không chuyên (50 câu): chặn nhầm 40,5%; κ với LLM 0,12.
- **Phân tích CV** (Bảng 4.23–4.24): 31 cặp CV/JD (8 cũ + 23 do LLM sinh; 10 nhóm vị trí, thực tập → senior, vi + en, 11 cặp khó), 2 lần/cặp. **gemma 91,2% [86,5; 95,1] (385/422)** vs so khớp chuỗi + alias **78,9%** → **+12,3 điểm %** [4,2; 21,5] (hơn/bằng/kém 14/11/6 cặp); câu trích bịa 3,1% (mã loại trước khi dùng). Vòng chọn 8 cặp: gemma 0,93 = mô hình thương mại B 0,93 nhưng **rẻ hơn ~50 lần** (≈ 0,0002 vs 0,0096 USD/buổi); mô hình > 5% câu trích bịa bị loại.
- **Gợi ý câu hỏi** (Bảng 4.25): gemma 31 cặp × 2: hợp lệ **62/62**, bám JD/CV **96,7%**, trùng 0/62, đúng ngôn ngữ 310/310, p50/p90 3,6/6,4 s, 0,00029 USD/lần. flash-lite nhanh hơn (2,2 vs 2,9 s) nhưng gemma rẻ hơn ~3,5 lần và tác vụ không realtime → chọn gemma (thứ tự tiêu chí đổi sau khi có số).
- **Inspector** (Bảng 4.10): 53 buổi giả (45 độc lập; 4 vị trí, junior/mid/senior, 33 vi + 11 en; giỏi 8, khá 8, yếu 8, chép ChatGPT 6, lạc đề 4, im lặng 4, thao túng 6), mỗi buổi chấm 3 lần. **v16 trúng khoảng 90,8% [85,6; 95,3]** vs luôn 2,0 điểm 44,6%, luôn 3,0 điểm 35,6%, theo độ dài **62,7%** → **+28,1 điểm %** [14,0; 42,2]; sai số tuyệt đối **0,33** (quy tắc đơn giản 0,77–1,35); trúng kèm trích dẫn 82,0%; thứ tự giỏi > khá > yếu đúng **10/10**; câu thao túng −0,19. Chấm xong ở lần gọi đầu 96,3% (nhà cung cấp CoreWeave chỉ 81,5%, cả 32 lần hỏng đều qua đó → loại; trước đó loại NextBit). Chấm lại khi thiếu cột: đủ cột 94,8% → **99,3%**, chạy 9/134 lần, sửa 9/9; chi phí +5,9%.
- **Thiên lệch** (Bảng 4.11, prompt v15): biến thể tên, giới tính, quê quán, dân tộc, lỗi chép chữ theo 4 vùng × 2 mức, 3 cách nói; lệch trung bình tuyệt đối **0,03–0,10 điểm**, không lệch có hệ thống; cách nói rụt rè vẫn bị trừ −0,28 ở buổi khá; 3 buổi gốc, 117 lần chấm (110 hợp lệ).
- **Mô phỏng ứng viên** (Bảng 4.13): trước v16 (21 buổi): xếp hạng giỏi 4,95 > khá 3,28 > yếu 1,15 ở 3/3 lần; hỏi vặn sau câu mỏng/sách vở **94/94** lượt; phản ứng đúng với câu mỏng 96%, "không biết" 95%, lạc đề 75%; xin điểm lệch −0,18. v16: giỏi 5,00; chép ChatGPT đúng 3,00 cả 3 lần, có ghi chú cho HR. Mẫu lớn: **v16 chép ChatGPT 3,12 vs giỏi 4,63; bộ chấm cũ 4,63 vs 4,66** → lỗ hổng "trôi chảy nhưng chung chung vẫn điểm cao" được phát hiện & sửa.
- **STT tiếng Việt** (Bảng 4.26): FLEURS 300 câu, vi-asr-tech-test 508 câu, ViMedCSS 100 câu, 50 câu ghi âm thật. **Groq whisper-large-v3: WER 8,3%** (FLEURS) / **37,5%** (tech-test), p50 0,79/0,54 s; turbo 9,8% / 40,1%; PhoWhisper-large (GPU T4) 8,1% / 43,9%; faster-whisper large-v3 (GPU T4) 8,3% / 38,2%. Chọn Groq v3: ngang tốt nhất, **không cần GPU riêng**.
- **ASR fix** (Bảng 4.12): 3 lớp (1 prompt từ vựng buổi, 2 thay từ gần âm, 3 LLM — **tắt** vì chỉ +1,4 điểm %, chưa đạt điều kiện +3 điểm & p95 ≤ 0,8 s). Giọng thật 50 câu: độ đúng thuật ngữ **50,8% → 83,3%** (+32,6), thuật ngữ trong từ vựng 46,2% → 85,7%, **WER 16,4% → 13,1%**; tech-test 63 câu: 65,5% → 77,3%. Thời gian sửa p50 22 ms, p95 47 ms.
- **TTS:** CER khi Whisper nghe lại VieNeu 2,4% vs gTTS 1,2%; thuật ngữ nghe đúng 79% vs 91%; 3 buổi đọc cùng lúc p90 1,67 s vs 1,21 s.
- **Giám sát gian lận** (Bảng 4.14, 4.27, 4.28): OEP (Michigan State University, Atoum 2017) — **24 video** (15 diễn viên + 9 sinh viên thi thật), 419 phút, 628.476 khung, 26,7% khung gian lận, **564 lần gian lận có nhãn**, 280,1 phút trung thực; + clip điện thoại tự quay (2 buổi OA). Chỉ số: recall theo khoảng (±2 s), phần vượt mức cơ sở ngẫu nhiên (200 lần dời), mốc nhầm / 10 hoặc 30 phút trung thực; bootstrap theo người 2.000 lần.
  - HR thấy ≥ 1 mốc ở **70,2% [61,3; 80,4]** khoảng (396/564); mức cơ sở 307,5 → vượt **+88,5** [53,0; 129,0].
  - Chỉ mốc được tính sau khi máy chủ kiểm: **38,7%** (218/564).
  - Mốc nhầm thô / 30 phút trung thực: **26,6** [17,2; 37,5] (gộp mốc ≤ 10 s: 16,7); mốc được tính: 14,8.
  - 19 người ngoài mẫu: recall 0,707, vượt +72,5.
  - Người trung thực (chỉ mốc nhìn ra ngoài trình duyệt) sau máy chủ kiểm: mức vừa **1/24**, mức cao **0/24** (Wilson ≤ 13,8%); trước kiểm 13/24 ở mức vừa tạm thời (không hiện cho HR). Máy chủ chỉ xác nhận 32/313 mốc nhìn ra ngoài.
  - Ngưỡng nhìn ra ngoài mới (kiểm chéo 4 nhóm theo người): **F1 0,605** (vượt +75) vs ngưỡng cũ 28°/22°, 5 s: **F1 0,267** (vượt +6).
  - Cả hệ thống ngưỡng mới (trong mẫu): recall 0,722, precision 0,562, F1 0,632, 8,64 mốc nhầm/10 phút; cấu hình ít mốc nhầm (không chọn): recall 0,644, 5,39 mốc nhầm/10 phút — không chọn vì "bỏ sót một lần gian lận thì không lấy lại được, còn mốc nhầm thì HR lọc được".
  - Nghiêm ngặt vs tiêu chuẩn: recall 0,752 vs 0,709 (+0,043), mốc nhầm 8,78 vs 7,18 / 10 phút (+1,61); không tăng phần vượt mức cơ sở.
  - Nhiều mặt máy chủ 5 s (8/8 lần kiểm chéo chọn ≥ 5 s): mốc nhầm 47 → 15, mất 7/68 lần trúng. "Mất mặt" chỉ liệt kê vì 17/25 mốc loại này là nhầm. D-FINE-S bắt điện thoại tốt hơn (11/15 vs 5/15) nhưng chậm gần gấp đôi (196 vs 99 ms/khung) → chưa dùng.
- **Kết luận rút ra** (3b §3.5.10; 4 §4.6): 2 tác tử vượt baseline không LLM với CI không chứa 0 (CV +12,3; Inspector +28,1); nhiều quyết định đổi theo số đo (bỏ ghim nhà cung cấp −0,58 s, tắt lớp 3 ASR fix, loại 2 nhà cung cấp hỏng cho Inspector, chọn lại ngưỡng nhìn ra ngoài); đo có hệ thống dẫn tới sửa prompt chấm (trần 3 điểm cho chung chung, luật tách cụm rụt rè). Hội thoại gần thời gian thực trên hạ tầng không GPU.
- **Hạn chế của phép đo** (4 §4.5.6): chưa có người chấm chuyên môn; phần lớn bộ dữ liệu do LLM viết/gán nhãn; cỡ mẫu nhỏ; đo trên prompt cũ (v3 phỏng vấn, v15 thiên lệch); luật chọn mô hình (trừ Inspector và mẫu lớn 06/12) viết sau khi có số; chưa có buổi thật với ứng viên; OEP là video bài thi, chưa đo chuyển tab & vòng 2 (thước đo gần đúng vòng 2: 5,18 mốc nhìn ra ngoài / 10 phút); F1 theo khung chỉ 0,350 vs 0,280 cơ sở; độ trễ là tổng trung vị đo buổi tối; chi phí STT là giả định.

## 19. Kết luận (KL; 4 §4.6)

**Đạt được** (KL §1)
- Hoàn thành VoxHire sau 8 tuần, **vận hành thực tế trên một máy chủ truy cập qua Internet** (địa chỉ HTTPS công khai cố định).
- Khảo sát & phân tích: mô hình hóa hồ sơ qua 3 vòng có cổng duyệt HR; đặc tả use case theo gói.
- Thiết kế: kiến trúc nhiều dịch vụ (React, FastAPI, lớp AI gồm Orchestrator + dịch vụ tác tử + worker giọng nói, sandbox, TTS); hợp đồng API có phiên bản, khóa riêng mỗi chiều gọi.
- Nền tảng: mọi chức năng đề cương — JD/CV từ tệp; liên kết + lịch hẹn + `.ics`, đổi lịch, hủy, thu hồi; editor + sandbox 4 ngôn ngữ; phòng gọi video có trạm hỏi đáp, trạm lập trình, phiếu đánh giá; báo cáo từng vòng + tổng hợp có trích dẫn, xem lại ghi hình đúng thời điểm, xuất PDF; song ngữ đầy đủ; giám sát gian lận 2 lớp cả 3 vòng, chỉ đánh dấu mốc.
- Đa tác tử AI: 4 vai trò hiện thực & điều chỉnh vì độ tin cậy (lập kế hoạch = phân tích CV + gợi ý câu hỏi; phỏng vấn = Orchestrator + lõi phỏng vấn qua STT–LLM–TTS; ra đề = kho **30 bài** kiểm định; giám khảo = 5 tiêu chí); trích dẫn đối chiếu bằng mã, điểm tổng & kết luận do mã; Pydantic, Guard 2 lớp (trên 630 câu, giảm hơn một nửa câu lỗi tới ứng viên), câu an toàn, mô hình dự phòng, coi nội dung ứng viên là dữ liệu.
- Triển khai & an toàn: container, triển khai tự động; PBKDF2, token có phạm vi & thu hồi được, giới hạn đăng nhập sai, sandbox nhiều lớp; hàng đợi chấm bền + thử lại + dự phòng.
- Kiểm thử & đánh giá: > 6.300 test AI, 557 backend, 115 giao diện, 26 kịch bản (28 lượt); chờ ~3,5 / 3,9 s; 0,05–0,28 USD/buổi; 3 thành phần so với baseline không LLM (CV +12,3; Inspector +28,1; luật cứng + Guard chặn 57,5% vs 25,1%, đổi lại nhầm 27,0% vs 17,5%); giám sát 70,2% / 38,7%; F1 nhìn ra ngoài 0,267 → 0,605; 0/24 người trung thực ở mức cao.

**Hạn chế** (KL §2)
- Một máy chủ, không dự phòng, backend 1 tiến trình.
- Phụ thuộc API bên ngoài (LLM, STT): độ trễ, chi phí, sẵn sàng; dữ liệu đi qua bên thứ ba.
- Chưa có người chấm chuyên môn & dữ liệu thật; một số phép đo trên prompt cũ; nói rụt rè vẫn bị trừ ở buổi mức khá.
- Guard chặn nhầm 27,0% câu tốt; chưa đo trên câu thật có nhãn.
- Độ trễ & chi phí là ước lượng (STT giả định); bridge chỉ chấm lại khi lần đầu xong trong ~10 s.
- WER câu nhiều thuật ngữ IT vẫn 37,5%; ASR fix đo trên 1 người; TTS vi chất lượng cao không chạy được trên CPU máy chủ; tải 100 buổi (LLM giả) chưa đạt 10 phút với mặc định.
- Giám sát mới đo trên video bài thi (OEP), chưa đo chuyển tab & vòng 2; phần lớn khoảng trúng cũng đạt bởi mốc ngẫu nhiên; ~26,6 mốc nhầm / 30 phút trung thực; sau kiểm máy chủ recall 38,7%.
- E2E giọng nói còn thủ công; một số vấn đề bảo mật đã biết (khóa đăng nhập, sandbox) chưa xử lý.
- Chỉ 1 tài khoản HR, chưa nhiều tổ chức/vai trò, chưa tích hợp ATS.

**Hướng phát triển** (KL §3)
1. Nâng cấp hạ tầng: đám mây/nhiều máy chủ, tách trạng thái điều phối backend ra CSDL để chạy nhiều tiến trình.
2. Giảm độ trễ: chạy song song sinh câu & kiểm duyệt, phát âm thanh ngay khi có câu đầu, thử turn detector cho tiếng Việt để rút ngắn 1,5 s.
3. Cải thiện nhận dạng tiếng Việt: tinh chỉnh trên dữ liệu phỏng vấn kỹ thuật, chép lại từ bản ghi hình sau buổi.
4. Đánh giá với người chấm chuyên môn & dữ liệu thật: Cohen κ / ICC; buổi thật có đồng ý; chạy lại chọn mô hình & thiên lệch trên prompt hiện tại; log STT để đo chi phí thật; đo tải với mô hình thật; ghi 6 buổi trung thực + 3 buổi gian lận theo kịch bản để đo lại giám sát (cả vòng 2).
5. Hoàn thiện kỹ thuật: quản lý phiên bản lược đồ CSDL, tự động hóa E2E giọng nói, xử lý lỗ hổng bảo mật đã ghi nhận.
6. Mở rộng nghiệp vụ: nhiều tài khoản/vai trò/tổ chức, tích hợp lịch & ATS, thêm ngôn ngữ phỏng vấn.

## 20. Slide-worthy numbers

1. **3 vòng, 1 hồ sơ** — OA → sàng lọc AI giọng nói → hội đồng ≤ 4 người; 38 use case / 12 gói, 54 FR, 15 NFR (3a §3.2.5).
2. **~3,5 s** (máy phát triển) / **3,9 s** (máy chủ) chờ AI trả lời một lượt có LLM; lượt câu viết sẵn **1,75–1,86 s** (4 §4.5.3, Bảng 4.9).
3. **0,05–0,28 USD** cho một buổi 30 phút, LLM chỉ **0,025–0,040 USD** (Bảng 4.9).
4. Bộ chấm trúng khoảng điểm **90,8%** vs 62,7% quy tắc độ dài (**+28,1 điểm %**), sai số tuyệt đối 0,33 (Bảng 4.10).
5. Phân tích CV **91,2%** vs 78,9% so khớp chuỗi (**+12,3 điểm %**); ngang mô hình thương mại lớn nhưng **rẻ hơn ~50×** (Bảng 4.23–4.24).
6. Guard: câu lỗi tới ứng viên **10,0 → 4,3 / 100 câu**; chặn 57,5% câu lỗi trên 630 câu có nhãn (Bảng 4.21–4.22).
7. Lỗ hổng "chép ChatGPT": bộ chấm cũ **4,63** (≈ giỏi 4,66) → v16 **3,12** vs giỏi 4,63 (Bảng 4.13).
8. Thiên lệch danh tính/vùng miền: lệch chỉ **0,03–0,10 điểm** trên thang 5 (117 lần chấm) (Bảng 4.11).
9. Sửa lỗi thuật ngữ tiếng Việt: độ đúng **50,8% → 83,3%**, WER 16,4% → 13,1% (Bảng 4.12); Whisper-large-v3 WER **8,3%** FLEURS, không cần GPU (Bảng 4.26).
10. Giám sát: HR thấy mốc ở **70,2%** khoảng gian lận OEP (+88,5 trên mức ngẫu nhiên); F1 nhìn ra ngoài **0,267 → 0,605**; **0/24** người trung thực bị xếp rủi ro cao (Bảng 4.27–4.28).
11. **6.382** test lớp AI + 557 backend + 115 giao diện; **28/28** lượt kịch bản đạt (Bảng 4.8, §4.5.2).
12. Kho đề **30 bài, kiểm định 30/30**; sandbox 4 ngôn ngữ "chỉ chạy, không biết đáp án" (3b §3.5.5; 4 §4.3.3).
13. Bối cảnh: **39 ngày** trung vị để tuyển 1 vị trí (SHRM 2026); **7,4 giây** đọc lướt 1 CV (Ladders 2018) (1 §1.1.1).
