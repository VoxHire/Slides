import type { CSSProperties, ReactNode } from "react";
import { Band, Body, Caption, Deck, Head, In, Logo, Page, Row, Scene3D, Slide, Steps, Tile } from "../kit";
import type { IconName } from "../kit";
import "./deck.css";
import { BRAND } from "./brand";
import { SCENES } from "./scenes";
import hrCases from "./assets/shots/hr-cases.jpg";
import hrNew from "./assets/shots/hr-new-filled.jpg";
import hrP2 from "./assets/shots/hr-case-p2.jpg";
import candLobby from "./assets/shots/cand-lobby.jpg";
import candCode from "./assets/shots/cand-oa-code.jpg";
import candScr from "./assets/shots/cand-scr-question.jpg";
import repSummary from "./assets/shots/rep-summary.jpg";
import repP2 from "./assets/shots/rep-phase2.jpg";
import hrDone from "./assets/shots/hr-case-done.jpg";

const v = (o: Record<string, string>) => o as CSSProperties;

/** Glass card with an icon tile and a title, then free content. */
function Card({ icon, title, eyebrow, at, children, style }: {
  icon?: IconName; title: ReactNode; eyebrow?: string; at?: number; children: ReactNode; style?: CSSProperties;
}) {
  const inner = (
    <>
      <div className="card-head">
        {icon ? <Tile icon={icon} /> : null}
        <div>{eyebrow ? <div className="gn-eyebrow">{eyebrow}</div> : null}<h3 className="gn-card-title">{title}</h3></div>
      </div>
      {children}
    </>
  );
  return at === undefined
    ? <article className="gn-glass gn-pad card" style={style}>{inner}</article>
    : <In at={at} as="article" className="gn-glass gn-pad card" style={style}>{inner}</In>;
}

function Shot({ src, cap, className }: { src: string; cap: ReactNode; className?: string }) {
  return (
    <figure className={"shot " + (className ?? "")}>
      <div className="img"><img src={src} alt="" /></div>
      <figcaption>{cap}</figcaption>
    </figure>
  );
}

/* ─── 1. Mở đầu ─────────────────────────────────────────── */

function Cover() {
  return (
    <Page theme="midnight">
      <Logo dark />
      <div className="cover-school">HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG<span>Cơ sở TP. Hồ Chí Minh · Khoa Công nghệ Thông tin 2</span></div>
      <div className="cover-copy">
        <div className="t-eyebrow">ĐỒ ÁN TỐT NGHIỆP ĐẠI HỌC · NHÓM C40</div>
        <h1 className="gn-grad-text">VoxHire</h1>
        <p className="cover-sub">Xây dựng nền tảng phỏng vấn tuyển dụng tự động tích hợp hệ đa tác tử và tương tác giọng nói thời gian thực</p>
        <div className="cover-meta">
          <b>GVHD</b><span>TS. Nguyễn Thị Tuyết Hải</span>
          <b>Sinh viên</b><span>Hoàng Phi Long · N22DCCN048<br />Lâm Nhật Minh · N22DCCN052<br />Nguyễn Minh Triết · N22DCCN090</span>
          <b>Lớp</b><span>D22CQCNPM01-N · Công nghệ phần mềm · 2022 – 2026</span>
        </div>
      </div>
      <Scene3D def={SCENES.cover} className="cover3d" />
    </Page>
  );
}

function Agenda() {
  const parts: [string, string, string[]][] = [
    ["01", "Tổng quan", ["Bối cảnh và bài toán", "Khảo sát giải pháp hiện có", "Mục tiêu, phạm vi"]],
    ["02", "Cơ sở lý thuyết", ["LLM, đầu ra có cấu trúc", "Đa tác tử, máy trạng thái", "Giọng nói, WebRTC, thị giác máy tính"]],
    ["03", "Phân tích yêu cầu", ["Tác nhân, use case", "Quy trình tuyển dụng 3 vòng"]],
    ["04", "Thiết kế hệ thống", ["Kiến trúc, dữ liệu", "Tầng AI: Orchestrator, phỏng vấn, chấm điểm", "OA, giám sát, bảo mật"]],
    ["05", "Cài đặt & kết quả", ["Công nghệ, triển khai", "Giao diện HR, ứng viên, báo cáo"]],
    ["06", "Đánh giá & kết luận", ["Kiểm thử, đo chất lượng AI", "Độ trễ, chi phí, giám sát", "Hạn chế, hướng phát triển"]],
  ];
  return (
    <Page>
      <Head title="Nội dung trình bày" section="AGENDA" />
      <Body>
        <div className="agenda">
          {parts.map(([n, t, items]) => (
            <article key={n} className="gn-glass">
              <span className="no">{n}</span>
              <h3 className="gn-card-title">{t}</h3>
              <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </article>
          ))}
        </div>
      </Body>
    </Page>
  );
}

function Problem() {
  const pains: [IconName, string, string][] = [
    ["chart", "Khối lượng lớn", "Hàng trăm hồ sơ cho một vị trí; vòng sàng lọc chiếm phần lớn thời gian."],
    ["notebook", "Đọc hồ sơ thủ công", "HR đọc từng CV, đối chiếu với JD bằng tay."],
    ["tuning", "Thiếu nhất quán", "Phỏng vấn có cấu trúc dự báo tốt hơn nhưng khó giữ trên nhiều ứng viên."],
    ["layers", "Chấm và tổng hợp tay", "Chấm bài, ghi nhận xét và gom kết quả mỗi vòng đều làm thủ công."],
  ];
  return (
    <Page>
      <Head title="Bối cảnh & bài toán" section="TỔNG QUAN" lead="Vòng sàng lọc là điểm nghẽn của tuyển dụng kỹ thuật: tốn thời gian, làm tay và khó nhất quán." />
      <Body>
        <Row>
          {pains.map(([ic, t, d], i) => (
            <In key={t} at={1} as="article" className="gn-glass gn-pad pcard" style={{ padding: "20px 22px" }}>
              <div className="head"><Tile icon={ic} /><span className="num">{String(i + 1).padStart(2, "0")}</span></div>
              <h3 className="gn-card-title">{t}</h3>
              <p className="gn-card-body" style={{ fontSize: 18 }}>{d}</p>
            </In>
          ))}
        </Row>
        <In at={2} className="gn-glass kpis">
          <div className="kpi"><b>39 ngày</b><span>trung vị để lấp một vị trí không thuộc cấp điều hành (SHRM 2026)</span></div>
          <div className="kpi"><b>~7,4 giây</b><span>cho lần đọc đầu tiên một CV (Ladders 2018, eye-tracking)</span></div>
        </In>
        <In at={3} className="gn-mint gn-band"><i className="dot" /><p className="txt">Cơ hội: LLM + nhận dạng và tổng hợp tiếng nói đủ tốt để AI tự phỏng vấn ứng viên đúng giờ hẹn. Thách thức: ảo giác, thiên lệch, độ trễ.</p></In>
      </Body>
    </Page>
  );
}

function Survey() {
  const Y = <span className="ok">Có</span>, N = <span className="no">Không</span>, U = <span className="no">không nêu</span>;
  const rows: [string, ReactNode[], string][] = [
    ["Phỏng vấn AI bằng giọng nói", [Y, Y, N, Y], "Có, Việt + Anh"],
    ["Bài lập trình chấm tự động", [Y, Y, Y, U], "Có, 4 ngôn ngữ"],
    ["Phỏng vấn trực tiếp với người", [Y, Y, Y, U], "Hội đồng ≤ 4 người"],
    ["Nhiều vòng, có cổng duyệt HR", [U, U, U, U], "3 vòng"],
    ["Báo cáo có dẫn chứng", [Y, Y, <span className="ok">Theo tiêu chí</span>, Y], "Trích dẫn kiểm bằng mã"],
    ["Hỗ trợ tiếng Việt", [U, U, U, U], "Có"],
    ["Tự triển khai, kiểm soát mô hình", [N, N, N, N], "Có"],
  ];
  return (
    <Page>
      <Head title="Khảo sát giải pháp hiện có" section="TỔNG QUAN" lead="AI phỏng vấn bằng giọng nói đã thành xu hướng, nhưng đều là dịch vụ đóng, không nêu tiếng Việt." />
      <Body>
        <div className="gn-glass gn-pad" style={{ padding: "14px 22px" }}>
          <table className="tbl cmp">
            <thead><tr><th>Tiêu chí</th><th>HireVue</th><th>HackerRank</th><th>Codility</th><th>micro1</th><th className="vx">VoxHire</th></tr></thead>
            <tbody>
              {rows.map(([t, cells, vx]) => (
                <tr key={t}><td><b>{t}</b></td>{cells.map((c, i) => <td key={i}>{c}</td>)}<td className="vx">{vx}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <Band>Khoảng trống VoxHire lấp: tự triển khai, hội thoại Việt – Anh, bộ chấm minh bạch, mọi trích dẫn được kiểm chứng bằng mã.</Band>
      </Body>
    </Page>
  );
}

function Goals() {
  return (
    <Page>
      <Head title="Mục tiêu & phạm vi" section="TỔNG QUAN" lead="Mỗi hồ sơ ứng viên đi qua ba vòng; AI làm phần lặp lại, HR giữ mọi quyết định." />
      <Body>
        <Row grow>
          <Card at={1} icon="chart" eyebrow="MỤC TIÊU" title="Hệ thống cần làm được">
            <ul className="list sm">
              <li>HR tạo hồ sơ từ <b>CV + JD + yêu cầu riêng</b>; hệ thống sinh 3 vòng, gửi thư mời kèm lịch <span className="mono">.ics</span>.</li>
              <li>AI phân tích CV, gợi ý câu hỏi, <b>phỏng vấn bằng giọng nói</b> thời gian thực, chấm có dẫn chứng.</li>
              <li>Tiếng Việt và tiếng Anh; xử lý im lặng, tắt mic, rời phòng.</li>
              <li>Chạy ổn định trên hạ tầng khiêm tốn, có dự phòng khi AI lỗi.</li>
            </ul>
          </Card>
          <Card at={2} icon="shield" eyebrow="TRONG PHẠM VI" title="Đồ án làm">
            <ul className="list sm">
              <li>1 tài khoản HR; ứng viên, người phỏng vấn vào bằng liên kết có token.</li>
              <li>Hội đồng ≤ 4 người; lập trình Python, JavaScript, Java, C++.</li>
              <li>LLM và STT qua API, TTS chạy CPU; 1 máy chủ không GPU.</li>
              <li>Ghi hình tự xóa sau <b>90 ngày</b>; giám sát gian lận để HR xem lại.</li>
            </ul>
          </Card>
          <Card at={3} icon="layers" eyebrow="NGOÀI PHẠM VI" title="Chưa làm">
            <ul className="list sm">
              <li>Nhiều doanh nghiệp, nhiều tài khoản HR; tích hợp ATS.</li>
              <li>Huấn luyện hay tinh chỉnh mô hình, hạ tầng GPU.</li>
              <li>Sinh đề lập trình bằng LLM cho buổi thật.</li>
              <li>Tự kết luận gian lận, tự loại ứng viên.</li>
            </ul>
          </Card>
        </Row>
        <In at={4} className="gn-mint gn-band"><i className="dot" /><p className="txt">Nguyên tắc xuyên suốt: “AI gợi ý, con người quyết định”.</p></In>
      </Body>
    </Page>
  );
}

/* ─── 2. Cơ sở lý thuyết ────────────────────────────────── */

function Theory() {
  const items: [IconName, string, string][] = [
    ["inference", "LLM & đầu ra có cấu trúc", "Gọi LLM qua API, streaming để cắt lời gọi chậm. Mọi lời gọi dùng schema mode, lược đồ sinh từ Pydantic."],
    ["tuning", "Đa tác tử & FSM", "Buổi sàng lọc là FSM 10 trạng thái, hàm chuyển thuần. LangGraph lưu checkpoint vào PostgreSQL sau mỗi bước."],
    ["app", "Giọng nói cascade", "STT → LLM → TTS: có văn bản để kiểm duyệt trước khi nói và transcript để chấm. Silero VAD, Whisper, Kokoro."],
    ["globe", "WebRTC & LiveKit", "SFU chỉ chuyển tiếp, mỗi người gửi một luồng. Backend tạo phòng, ký JWT; media đi thẳng trình duyệt ↔ LiveKit."],
    ["chart", "LLM-as-a-judge", "Chấm tuyệt đối theo rubric có mốc, nhiệt độ 0. Kiểm thiên kiến bằng phép thử đổi tên, giới tính, vùng miền."],
    ["shield", "Thị giác máy tính", "MediaPipe Face Landmarker ước lượng hướng đầu, mắt; BlazeFace đếm mặt; EfficientDet-Lite tìm điện thoại."],
  ];
  return (
    <Page>
      <Head title="Cơ sở lý thuyết" section="CHƯƠNG 2" lead="Sáu nhóm kiến thức nền mà các quyết định thiết kế của VoxHire dựa vào." />
      <Body>
        <div className="grid3">
          {items.map(([ic, t, d], i) => (
            <In key={t} at={i < 3 ? 1 : 2} as="article" className="gn-glass gn-pad card">
              <div className="card-head"><Tile icon={ic} /><h3 className="gn-card-title">{t}</h3></div>
              <p className="gn-card-body sm">{d}</p>
            </In>
          ))}
        </div>
        <In at={3} className="gn-mint gn-band"><i className="dot" /><p className="txt">Vì sao FSM + LLM: thời gian cần chính xác từng giây và luồng phải kiểm thử được, nên mã quyết luồng, LLM chỉ sinh ngôn ngữ.</p></In>
      </Body>
    </Page>
  );
}

/* ─── 3. Phân tích ──────────────────────────────────────── */

function Requirements() {
  return (
    <Page>
      <Head title="Phân tích yêu cầu" section="CHƯƠNG 3" lead="Sáu tác nhân, 38 use case trong 12 gói; năm use case cốt lõi được đặc tả đầy đủ." />
      <Body>
        <div className="gn-glass kpis" style={{ flex: "none" }}>
          <div className="kpi"><b>6</b><span>tác nhân</span></div>
          <div className="kpi"><b>38</b><span>use case · 12 gói</span></div>
          <div className="kpi"><b>54</b><span>yêu cầu chức năng</span></div>
          <div className="kpi"><b>15</b><span>yêu cầu phi chức năng</span></div>
        </div>
        <Row grow>
          <Card at={1} icon="app" eyebrow="TÁC NHÂN" title="Ai tương tác với hệ thống">
            <ul className="list sm">
              <li><b>HR</b>: người dùng duy nhất có tài khoản.</li>
              <li><b>Ứng viên</b>, <b>người phỏng vấn</b>: vào bằng liên kết có token.</li>
              <li><b>AI phỏng vấn</b>: Orchestrator, worker giọng nói, bộ chấm.</li>
              <li><b>Tác vụ nền</b> (mỗi 30 s) và <b>dịch vụ thư</b>.</li>
            </ul>
          </Card>
          <Card at={2} icon="notebook" eyebrow="USE CASE CỐT LÕI" title="Năm luồng chính">
            <ul className="list sm">
              <li>UC04 Tạo hồ sơ ứng viên</li>
              <li>UC13 Gửi lời mời vòng</li>
              <li>UC21 Làm bài OA</li>
              <li>UC24 Sàng lọc AI bằng giọng nói</li>
              <li>UC31 Đánh giá vòng</li>
            </ul>
          </Card>
          <Card at={3} icon="shield" eyebrow="PHI CHỨC NĂNG" title="Ràng buộc có số">
            <ul className="list sm">
              <li>JWT theo phạm vi: HR 7 ngày, ứng viên 45, người PV 2.</li>
              <li>Sandbox: 2.000 ms, 256 MB mỗi test; mã ≤ 64 KB.</li>
              <li>Ghi hình xóa sau 90 ngày; UI song ngữ Việt – Anh.</li>
              <li>Câu hỏi phụ trong ~6 s, quá hạn thì dự phòng.</li>
            </ul>
          </Card>
        </Row>
      </Body>
    </Page>
  );
}

function Rounds() {
  return (
    <Page>
      <Head title="Quy trình tuyển dụng 3 vòng" section="NGHIỆP VỤ" lead="Lưu hồ sơ là có ngay ba vòng mặc định; vòng sau chỉ mở khi HR đánh giá Đạt vòng trước." />
      <Body>
        <div className="rounds">
          <In at={1} as="article" className="gn-glass round">
            <span className="tag">VÒNG 1 · OA</span>
            <h3>Bài đánh giá trực tuyến</h3>
            <span className="who">Ứng viên tự làm · chấm hoàn toàn tự động</span>
            <ul className="list sm">
              <li>60 phút: 15' trắc nghiệm + 45' lập trình, trọng số 40/60.</li>
              <li>Python, JavaScript, Java, C++ chạy trong sandbox.</li>
              <li>Đồng hồ do máy chủ giữ; tự nộp khi hết giờ.</li>
            </ul>
          </In>
          <In at={2} as="article" className="gn-glass round ai">
            <span className="tag">VÒNG 2 · AI</span>
            <h3>Phỏng vấn sàng lọc</h3>
            <span className="who">AI dẫn bằng giọng nói (hoặc người dẫn)</span>
            <ul className="list sm">
              <li>30 phút, câu hỏi do HR duyệt, AI hỏi thêm ≤ 3 câu.</li>
              <li>HR nghe ẩn, thêm tối đa 5 câu cho AI đọc.</li>
              <li>Báo cáo 5 tiêu chí, trích dẫn gắn thời điểm ghi hình.</li>
            </ul>
          </In>
          <In at={3} as="article" className="gn-glass round">
            <span className="tag">VÒNG 3 · HỘI ĐỒNG</span>
            <h3>Phỏng vấn trực tiếp</h3>
            <span className="who">≤ 4 người phỏng vấn + 2 quan sát viên ẩn</span>
            <ul className="list sm">
              <li>Gọi video theo trạm Hỏi đáp / Lập trình, sổ tay chung.</li>
              <li>Mỗi người nộp phiếu 4 tiêu chí, thang 1–5.</li>
              <li>Điểm vòng = round(20 × trung bình phiếu).</li>
            </ul>
          </In>
        </div>
        <In at={4} className="gn-mint gn-band"><i className="dot" /><p className="txt">Sau mỗi vòng HR chọn Đạt / Không đạt / Giữ lại; cuối cùng Hoàn tất với Tuyển hoặc Từ chối. Thư kết quả không chứa điểm hay nội dung do AI sinh.</p></In>
      </Body>
    </Page>
  );
}

/* ─── 4. Thiết kế ───────────────────────────────────────── */

function Architecture() {
  return (
    <Page>
      <Head title="Kiến trúc tổng thể" section="THIẾT KẾ" lead="Năm dịch vụ lõi đủ chạy trọn quy trình; stack AI bật thêm và có thể tắt mà hệ thống vẫn chạy." />
      <Body>
        <Scene3D def={SCENES.arch} flows={["all", "all", "ans", "syn", "syn", "ans"]} style={{ height: 372 }}
          label="Sơ đồ 3D: HR, ứng viên, người phỏng vấn vào qua frontend; backend nối PostgreSQL, code-runner, SMTP và LiveKit; stack AI gồm orchestrator, interview-agent, ai-services, TTS, gọi LLM qua OpenRouter và STT qua Groq." />
        <div className="cap-row">
          <Caption items={[
            { t: "Toàn cảnh", d: "Monorepo, mỗi dịch vụ một container, chạy chung một docker-compose.yml trên máy phát triển và máy chủ. Các bước sau đi qua từng khối." },
            { t: "Một cửa vào", d: <>Người dùng chỉ gặp <code>frontend</code>: nginx phục vụ SPA và chuyển <code>/api</code> tới backend, cùng một origin nên không cần CORS.</> },
            { t: "Lõi nghiệp vụ", d: <>Backend FastAPI 4 tầng, 87 endpoint, 16 bảng. Hàng đợi nằm trong PostgreSQL, không cần Kafka hay Redis; <code>code-runner</code> không có Internet.</> },
            { t: "Stack AI", d: <>Orchestrator giữ FSM buổi sàng lọc, worker là tai và miệng, <code>ai-services</code> là bridge REST. Mỗi kênh gọi có một <code>X-Service-Key</code> riêng; kết quả về backend qua webhook.</> },
            { t: "Dịch vụ ngoài", d: "LiveKit Cloud cho phòng WebRTC (media đi thẳng trình duyệt ↔ LiveKit), LLM qua OpenRouter, STT qua Groq. Máy chủ không có GPU." },
            { t: "Tắt AI vẫn chạy", d: "Không có stack AI, vòng sàng lọc chuyển sang chế độ trình duyệt với bộ đánh giá tất định của backend: graceful degradation." },
          ]} />
          <div className="legend gn-glass">
            <span><i className="sw sw-core" />VoxHire</span><span><i className="sw sw-client" />Người dùng</span><span><i className="sw sw-ext" />Bên ngoài</span>
            <span><i className="ln" />Nghiệp vụ</span><span><i className="ln syn" />AI · thời gian thực</span><span className="hint">Kéo để xoay</span>
          </div>
        </div>
      </Body>
    </Page>
  );
}

function Data() {
  return (
    <Page>
      <Head title="Backend, frontend & dữ liệu" section="THIẾT KẾ" lead="Backend là nơi kiểm tra cuối cho mọi quyền và trạng thái; dữ liệu AI tách sang CSDL riêng." />
      <Body>
        <Row grow>
          <Card at={1} icon="layers" eyebrow="BACKEND · FASTAPI" title="Bốn tầng">
            <ul className="list sm">
              <li><span className="mono">routes/</span> chia theo đối tượng: <span className="mono">hr</span>, <span className="mono">candidate</span>, <span className="mono">room</span>.</li>
              <li>Nghiệp vụ → <span className="mono">entities/</span> (16 bảng) → <span className="mono">db.py</span>.</li>
              <li>Khóa dòng theo thứ tự cố định: hồ sơ trước, vòng sau.</li>
              <li>Gọi ra ngoài chỉ sau commit; <span className="mono">sweeper_loop</span> mỗi 30 s.</li>
              <li>Đẩy sự kiện cho HR bằng SSE.</li>
            </ul>
          </Card>
          <Card at={2} icon="notebook" eyebrow="FRONTEND · REACT 19" title="Ba vai, một SPA">
            <ul className="list sm">
              <li>Thư mục theo vai: <span className="mono">hr/</span>, <span className="mono">candidate/</span>, <span className="mono">interviewer/</span>; lazy loading.</li>
              <li>Monaco Editor cho bài lập trình.</li>
              <li>Sổ tay vòng 3 đồng bộ bằng Yjs qua kênh dữ liệu LiveKit.</li>
              <li>i18n tự viết, dịch cả 127 mã lỗi.</li>
            </ul>
          </Card>
          <Card at={3} icon="volume" eyebrow="POSTGRESQL 16" title="Hai CSDL">
            <ul className="list sm">
              <li><span className="mono">voxhire</span>: 16 bảng; trung tâm là <span className="mono">cases</span> (1 hồ sơ) – <span className="mono">sessions</span> (đúng 3 vòng).</li>
              <li><span className="mono">orchestrator</span>: checkpoint LangGraph, outbox webhook, hàng đợi chấm.</li>
              <li>Bằng chứng (transcript, ghi hình, phiếu) không xóa dây chuyền.</li>
              <li>Vòng có 7 trạng thái, từ <span className="mono">draft</span> tới <span className="mono">done</span>.</li>
            </ul>
          </Card>
        </Row>
      </Body>
    </Page>
  );
}

function Agents() {
  const rows: [string, string, string][] = [
    ["Planning Agent", "Phân tích CV ↔ JD (≤ 12 kỹ năng) và gợi ý câu hỏi: 3 kỹ thuật + 2 hành vi", "HR soạn và duyệt câu; câu trích CV bịa bị mã loại"],
    ["Interview Agent", "Orchestrator (FSM) + LiveInterview (hỏi thêm) + worker LiveKit (nghe, nói)", "Mã quyết khi nào hỏi, hỏi câu nào, kết thúc"],
    ["Code Assignment Agent", "Ngân hàng 30 bài đã kiểm định + code-runner + bộ chấm OA", "Không sinh đề bằng LLM; điểm hoàn toàn bằng test"],
    ["Inspector Agent", "Chấm sau buổi trên gói bằng chứng, 5 tiêu chí", "Điểm tổng, kết luận, trích dẫn do mã tính và kiểm"],
    ["Mới: Guard, ASR fix", "Kiểm duyệt câu hỏi trước khi phát; sửa thuật ngữ tiếng Việt", "Luật cứng chạy trước, LLM sau"],
  ];
  return (
    <Page>
      <Head title="Từ 4 tác tử tới hệ đa tác tử thực tế" section="TẦNG AI" lead="Mỗi vai trò ban đầu được tách thành phần LLM làm và phần mã kiểm soát." />
      <Body>
        <div className="gn-glass gn-pad" style={{ padding: "12px 22px" }}>
          <table className="tbl">
            <thead><tr><th style={{ width: 220 }}>Vai trò</th><th>Hiện thực</th><th style={{ width: 330 }}>Phần mã giữ</th></tr></thead>
            <tbody>{rows.map(([a, b, c]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td><td>{c}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="gn-glass portal-bar">
          <span className="gn-eyebrow">MÔ HÌNH</span>
          {["gemma-4-31b-it · mọi tác tử", "minimax-m3 · dự phòng", "whisper-large-v3 · STT", "kokoro · VieNeu · gTTS"].map((c) => <span key={c} className="gn-chip">{c}</span>)}
        </div>
        <Band>LLM không bao giờ trực tiếp quyết định một trạng thái nghiệp vụ.</Band>
      </Body>
    </Page>
  );
}

function Orchestrator() {
  return (
    <Page>
      <Head title="Orchestrator: máy trạng thái buổi sàng lọc" section="TẦNG AI" lead="Mọi sự kiện đi qua một hàm chuyển thuần, nên cả vòng đời buổi kiểm thử được." />
      <Body>
        <Row grow>
          <article className="gn-glass gn-pad card" style={{ flex: 1.35 }}>
            <div className="gn-eyebrow">10 TRẠNG THÁI</div>
            <div className="fsm">
              {["scheduled", "precheck", "in_qa", "in_closing", "evaluating", "completed"].map((s, i, a) => (
                <span key={s} style={{ display: "contents" }}><span className={"st" + (s === "in_qa" ? " hot" : "")}>{s}</span>{i < a.length - 1 ? <span className="ar">→</span> : null}</span>
              ))}
            </div>
            <div className="fsm side">
              <span className="lbl">Nhánh phụ</span>
              {["disconnected", "awaiting_hr", "failed", "canceled"].map((s) => <span key={s} className="st">{s}</span>)}
            </div>
            <div className="gn-eyebrow" style={{ marginTop: 6 }}>MỖI SỰ KIỆN</div>
            <ol className="list sm">
              <li>Kiểm khóa dịch vụ và quyền gửi loại sự kiện đó.</li>
              <li>Khóa riêng của buổi: cùng buổi tuần tự, khác buổi song song.</li>
              <li>Nạp checkpoint LangGraph (<span className="mono">thread_id</span> = mã buổi).</li>
              <li><span className="mono">transition</span> trả trạng thái mới + danh sách hiệu ứng.</li>
              <li>Runner gọi tác tử; webhook ghi vào outbox theo <span className="mono">seq</span>.</li>
            </ol>
          </article>
          <Card icon="tuning" eyebrow="TIMINGRULES" title="Luật thời gian trong mã" style={{ flex: 1 }}>
            <ul className="list sm">
              <li>Vào sớm ≤ 10 phút; quá 5 phút chưa vào → <span className="mono">awaiting_hr</span>.</li>
              <li>Im lặng &gt; 30 s sau khi AI nói xong → nhắc.</li>
              <li>Còn 2 phút → báo; hết giờ khi đang trả lời → cho nói nốt.</li>
              <li>Rời phòng: đồng hồ dừng, vào lại trong 5 phút thì hỏi lại câu dở.</li>
              <li>Mất worker 120 s → chờ HR; nhắc sau 24/48/72 giờ, tự hủy sau 14 ngày.</li>
            </ul>
          </Card>
        </Row>
        <Band>AI không tự loại ứng viên: mọi tình huống bất thường dừng ở awaiting_hr để HR chọn tiếp tục, đổi lịch, chấm phần đã có hoặc hủy.</Band>
      </Body>
    </Page>
  );
}

function VoiceTurn() {
  return (
    <Page>
      <Head title="Một lượt phỏng vấn bằng giọng nói" section="TẦNG AI" lead="Worker là tai và miệng, Orchestrator là bên duy nhất quyết định nội dung câu AI nói." />
      <Body>
        <Row grow>
          <Scene3D def={SCENES.turn} style={{ flex: 1, height: "100%" }}
            label="Sơ đồ 3D: giọng ứng viên qua LiveKit tới worker; worker gọi STT Groq, gửi văn bản cho Orchestrator; LiveInterview sinh câu bằng LLM và Guard; Orchestrator trả câu cho worker đọc bằng TTS." />
          <Steps label="TỪNG BƯỚC" items={[
            { t: "Nghe", d: "Âm thanh mic đi qua LiveKit tới worker; Silero VAD cắt đoạn có tiếng nói, bỏ tiếng động dưới 0,25 s." },
            { t: "Nhận dạng", d: <>Whisper trên Groq: <code>whisper-large-v3</code> cho tiếng Việt, bản turbo cho tiếng Anh. Song song nhận dạng lại với từ vựng từ JD, CV.</> },
            { t: "Chốt lượt", d: "Tiếng Việt: im lặng 1,5 s; tiếng Anh: turn detector đa ngôn ngữ. ASR fix sửa thuật ngữ IT bị nghe sai." },
            { t: "Gửi Orchestrator", d: <>Sự kiện <code>candidate_spoke</code> vào FSM. Orchestrator quyết định: im lặng, câu viết sẵn hay sinh câu mới.</> },
            { t: "Sinh câu + Guard", d: "LiveInterview chọn một “nước đi” (làm rõ, đào sâu, chuyển câu…), LLM viết câu, Guard duyệt. Bị chặn thì sinh lại một lần, rồi dùng câu an toàn." },
            { t: "Nói", d: <>Hành động <code>say</code> về worker; TTS đọc, phát xong gửi <code>agent_spoke</code> để tính im lặng đúng từ lúc ứng viên nghe hết câu.</> },
          ]} />
        </Row>
        <Band>AI trả lời sau ~3,5 s (máy phát triển) hay ~3,9 s (máy chủ); câu viết sẵn chỉ ~1,8 s.</Band>
      </Body>
    </Page>
  );
}

function Reliability() {
  return (
    <Page>
      <Head title="Guard & độ tin cậy đầu ra AI" section="TẦNG AI" lead="Không tin mô hình ở những gì kiểm tra được bằng mã; mọi lỗi của AI đều có đường dự phòng." />
      <Body>
        <Row grow>
          <Card at={1} icon="shield" eyebrow="GUARD 2 LỚP" title="Duyệt câu hỏi trước khi phát">
            <ul className="list sm">
              <li><b>Luật cứng</b>: ≤ 35 từ, đúng một dấu “?”, không đời tư, không lặp, không ký hiệu mã, đúng ngôn ngữ.</li>
              <li><b>LLM nhiệt độ 0</b> phân loại 10 nhóm lỗi:</li>
            </ul>
            <div className="chips">
              {["F1 hỏi lặp", "F2 gán điều chưa nói", "F3 sai kỹ thuật", "F4 lờ câu trả lời", "F5 lộ đáp án", "F6 hai ý", "F7 mơ hồ", "F8 ngoài JD", "F9 lệch cấp độ", "F10 xâm phạm đời tư"].map((c) => <span key={c} className="gn-chip">{c}</span>)}
            </div>
          </Card>
          <Card at={2} icon="layers" eyebrow="4 LỚP" title="Độ tin cậy">
            <ol className="list sm">
              <li><b>Ràng buộc đầu ra</b>: schema mode + Pydantic; ≤ 3 lần gọi, trần 15 s mỗi lượt.</li>
              <li><b>Kiểm chứng sau mô hình</b>: trích dẫn phải khớp nguyên văn lời ứng viên.</li>
              <li><b>Cách ly dữ liệu</b>: CV, JD, lời ứng viên nằm trong vùng dữ liệu; câu thao túng bị gắn cờ.</li>
              <li><b>Dự phòng</b>: mô hình thứ hai, câu an toàn, gTTS, hàng đợi chấm bền thử lại 3 lần.</li>
            </ol>
          </Card>
        </Row>
        <In at={3} className="gn-mint gn-band"><i className="dot" /><p className="txt">Thà nói câu an toàn còn hơn nói sai: trên 630 câu có nhãn, câu lỗi tới ứng viên giảm từ 10,0 còn 4,3 trên 100 câu.</p></In>
      </Body>
    </Page>
  );
}

function Grading() {
  return (
    <Page>
      <Head title="Chấm điểm & báo cáo" section="TẦNG AI" lead="LLM chấm từng câu và viết nhận xét; điểm tổng, ngưỡng đạt và kết luận do mã tính." />
      <Body>
        <Row grow>
          <Card at={1} icon="code" eyebrow="VÒNG 1 · OA" title="Chấm bằng test">
            <div className="formula">S = (40·P<sub>quiz</sub> + 60·P<sub>code</sub>) / 100</div>
            <ul className="list sm">
              <li>P<sub>code</sub> = tỉ lệ test đạt, kể cả test ẩn.</li>
              <li>Sandbox bận thì “đang chờ”, không tính 0.</li>
            </ul>
          </Card>
          <Card at={2} icon="chart" eyebrow="VÒNG 2 · INSPECTOR" title="Một lời gọi trên toàn transcript" style={{ flex: 1.45 }}>
            <ul className="list sm">
              <li>Gói bằng chứng <b>không có họ tên, email, SĐT</b>; nhiệt độ 0.</li>
              <li>5 tiêu chí thang 0–5: chiều sâu kỹ thuật, kiến thức miền, giải quyết vấn đề, giao tiếp, cộng tác.</li>
              <li>Câu đúng nhưng sách vở, chung chung: <b>trần 3 điểm</b>.</li>
              <li>Mã giữ câu trích khớp nguyên văn, tính S = Σw·s / Σw; <b>đạt khi S ≥ 3,5 (70/100)</b>.</li>
            </ul>
          </Card>
          <Card at={3} icon="app" eyebrow="VÒNG 3 · HỘI ĐỒNG" title="Phiếu của người">
            <div className="formula">S = round(20 × r̄)</div>
            <ul className="list sm">
              <li>r̄ = trung bình phiếu 4 tiêu chí, thang 1–5.</li>
              <li>Báo cáo liệt kê trạm và phiếu từng người.</li>
            </ul>
          </Card>
        </Row>
        <In at={4} className="gn-mint gn-band"><i className="dot" /><p className="txt">Tổng hợp bằng luật: HR đánh trượt vòng nào → từ chối; mọi vòng ≥ 70 → tuyển; còn lại → giữ lại. Chỉ là đề xuất; báo cáo cuối xuất PDF, trích dẫn mở ghi hình đúng thời điểm.</p></In>
      </Body>
    </Page>
  );
}

function OA() {
  return (
    <Page>
      <Head title="Bài OA & sandbox chạy mã" section="THIẾT KẾ" lead="Đồng hồ và đáp án đều nằm ở máy chủ; trình duyệt không bao giờ thấy test ẩn." />
      <Body>
        <Row grow>
          <Card at={1} icon="notebook" eyebrow="LUỒNG LÀM BÀI" title="Từ bắt đầu tới nộp">
            <ol className="list sm">
              <li>Bắt đầu: chụp lại đề vào <span className="mono">oa_state</span>, hạn chót theo đồng hồ máy chủ.</li>
              <li>Tự lưu mỗi thay đổi; “Chạy test” chỉ chạy test mẫu (≤ 10 lần/phút).</li>
              <li>Nộp bài: chấm trắc nghiệm và mọi test, kể cả test ẩn.</li>
              <li>Hết giờ thì tự nộp; đóng trình duyệt thì sweeper nộp sau 30 s ân hạn.</li>
            </ol>
          </Card>
          <Card at={2} icon="shield" eyebrow="SANDBOX NHIỀU LỚP" title="code-runner">
            <ul className="list sm">
              <li>Mạng nội bộ không Internet, không biến bí mật, <span className="mono">cap_drop: ALL</span>.</li>
              <li>Hạ quyền sang user <span className="mono">runner</span>, rlimit CPU, bộ nhớ, số tiến trình.</li>
              <li>Mỗi test 2.000 ms, 256 MB; mã ≤ 64 KB; Python, Node, OpenJDK 17, g++ 12.</li>
              <li><b>Chỉ chạy, không biết đáp án</b>: backend tự so kết quả.</li>
            </ul>
          </Card>
        </Row>
        <In at={3} className="gn-glass kpis" style={{ flex: "none" }}>
          <div className="kpi"><b>30/30</b><span>bài trong kho đề qua kiểm định</span></div>
          <div className="kpi"><b>4</b><span>ngôn ngữ lập trình</span></div>
          <div className="kpi"><b>8 · 30 · 5</b><span>bài code · câu trắc nghiệm · bộ câu sàng lọc nạp sẵn</span></div>
        </In>
      </Body>
    </Page>
  );
}

function Proctoring() {
  return (
    <Page>
      <Head title="Giám sát gian lận hai lớp" section="THIẾT KẾ" lead="Hệ thống chỉ đánh dấu những đoạn đáng xem lại kèm bằng chứng; HR là người kết luận." />
      <Body>
        <Row grow>
          <Card at={1} icon="globe" eyebrow="LỚP 1 · TRÌNH DUYỆT" title="Thời gian thực">
            <ul className="list sm">
              <li>MediaPipe Face Landmarker ~4 khung/giây.</li>
              <li>Nhìn ra ngoài: đầu lệch &gt; 12° ngang / 22° dọc hoặc mắt lệch &gt; 0,25, kéo dài 4 s.</li>
              <li>Nhiều khuôn mặt, chuyển tab &gt; 0,5 s, màn hình phụ, dán &gt; 200 ký tự.</li>
              <li>Mỗi mốc kèm ≤ 7 ảnh quanh thời điểm.</li>
            </ul>
          </Card>
          <Card at={2} icon="gpu" eyebrow="LỚP 2 · MÁY CHỦ" title="Kiểm lại trên video">
            <ul className="list sm">
              <li>Sau vòng: giải mã 4 khung/giây, chạy trên CPU.</li>
              <li>Face Landmarker, BlazeFace đếm mặt, EfficientDet-Lite2 tìm điện thoại.</li>
              <li>Xác nhận hoặc bác mốc của trình duyệt, bỏ trùng.</li>
              <li>Video 30 phút: ~264 s, không tốn chi phí API.</li>
            </ul>
          </Card>
          <Card at={3} icon="chart" eyebrow="MỨC RỦI RO" title="7 luật viết bằng mã">
            <ul className="list sm">
              <li>Thấp / vừa / cao / chưa đủ dữ liệu; không dùng LLM.</li>
              <li>Không đổi điểm của Inspector.</li>
              <li>Mức cao ở vòng 1 và 3 → cảnh báo trực tiếp cho HR.</li>
              <li>HR xác nhận hay bỏ qua từng mốc.</li>
            </ul>
          </Card>
        </Row>
        <In at={4} className="gn-mint gn-band"><i className="dot" /><p className="txt">Áp dụng cả 3 vòng, ứng viên đồng ý trước khi bắt đầu. AI không nhắc, không dừng buổi, không trừ điểm.</p></In>
      </Body>
    </Page>
  );
}

function Security() {
  const items: [IconName, string, ReactNode][] = [
    ["key", "Token theo phạm vi", <>JWT HS256: HR 7 ngày, ứng viên 45 ngày, người phỏng vấn 2 ngày; đổi mật khẩu thu hồi mọi token HR.</>],
    ["layers", "Thu hồi liên kết", <>Đổi lịch hay mời lại tăng <span className="mono">link_version</span>; liên kết cũ trả <span className="mono">410 link_replaced</span>, không cần danh sách đen.</>],
    ["shield", "Mật khẩu & đăng nhập", <>PBKDF2-SHA256 200.000 vòng, muối ngẫu nhiên; quá 5 lần sai trong 15 phút thì chặn theo IP và email.</>],
    ["tuning", "Dịch vụ nội bộ", <>Mỗi kênh một <span className="mono">X-Service-Key</span>; Orchestrator kiểm loại sự kiện được phép theo từng khóa.</>],
    ["volume", "Dữ liệu cá nhân", <>Video xóa sau 90 ngày, dữ liệu Orchestrator sau 30 ngày; gói chấm không có tên, email, SĐT.</>],
    ["code", "Không lộ đáp án", <>Lời giải mẫu và test ẩn không bao giờ tới trình duyệt; ghi hình chỉ HR xem qua token riêng từng tệp.</>],
  ];
  return (
    <Page>
      <Head title="Bảo mật & phân quyền" section="THIẾT KẾ" lead="Ứng viên, người phỏng vấn không có tài khoản; mọi quyền đi theo token thu hồi được." />
      <Body>
        <div className="grid3">
          {items.map(([ic, t, d], i) => (
            <In key={t} at={i < 3 ? 1 : 2} as="article" className="gn-glass gn-pad card">
              <div className="card-head"><Tile icon={ic} /><h3 className="gn-card-title">{t}</h3></div>
              <p className="gn-card-body sm">{d}</p>
            </In>
          ))}
        </div>
      </Body>
    </Page>
  );
}

/* ─── 5. Cài đặt ────────────────────────────────────────── */

function Deploy() {
  const stack: [string, string][] = [
    ["Giao diện", "React 19, Vite, Monaco Editor, livekit-client, Yjs"],
    ["Máy chủ", "Python 3.12, FastAPI, SQLAlchemy 2.0, PostgreSQL 16"],
    ["Lớp AI", "LangGraph + checkpoint PostgreSQL, livekit-agents, Pydantic"],
    ["Mô hình", "gemma-4-31b-it (OpenRouter), Whisper (Groq), kokoro, VieNeu, gTTS"],
    ["Giám sát", "MediaPipe Tasks Vision, PyAV"],
    ["Đóng gói", "Docker Compose, nginx, LiveKit Cloud"],
    ["Kiểm thử", "pytest, node --test, jiwer (đo WER)"],
  ];
  return (
    <Page>
      <Head title="Công nghệ & triển khai" section="CHƯƠNG 4" lead="Cùng một docker-compose.yml chạy trên máy từng thành viên và trên máy chủ không GPU." />
      <Body>
        <Row grow>
          <article className="gn-glass gn-pad card" style={{ flex: 1.25 }}>
            <div className="gn-eyebrow">CÔNG NGHỆ</div>
            <table className="tbl"><tbody>{stack.map(([a, b]) => <tr key={a}><td style={{ width: 120 }}><b>{a}</b></td><td>{b}</td></tr>)}</tbody></table>
          </article>
          <Card icon="cloud" eyebrow="TRIỂN KHAI" title="Một máy chủ, tự cập nhật" style={{ flex: 1 }}>
            <ul className="list sm">
              <li>5 dịch vụ lõi luôn chạy; profile <span className="mono">ai</span> thêm orchestrator, ai-services, interview-agent, 2 dịch vụ TTS.</li>
              <li>Mọi thay đổi qua pull request + CI 6 công việc kiểm thử.</li>
              <li>Hợp nhất vào <span className="mono">main</span>: máy chủ tự build, bật trang bảo trì, kiểm healthcheck, lỗi thì quay về bản trước.</li>
              <li>Truy cập qua địa chỉ HTTPS công khai cố định; nhàn rỗi ~4 GB RAM.</li>
            </ul>
          </Card>
        </Row>
      </Body>
    </Page>
  );
}

function UiHr() {
  return (
    <Page>
      <Head title="Giao diện HR" section="KẾT QUẢ" lead="Mọi thông tin của một ứng viên trên một màn hình; chuyển Việt – Anh không tải lại trang." />
      <Body>
        <div className="shots">
          <Shot className="big" src={hrCases} cap={<><b>Danh sách ứng viên</b> · tiến độ 3 vòng, việc cần làm, bộ lọc “Cần tôi xử lý”</>} />
          <Shot src={hrNew} cap={<><b>Tạo hồ sơ</b> · nạp JD, CV từ PDF/DOCX/TXT, kiểm trùng</>} />
          <Shot src={hrP2} cap={<><b>Thiết lập vòng 2</b> · AI gợi ý câu hỏi, HR duyệt từng câu</>} />
        </div>
      </Body>
    </Page>
  );
}

function UiCand() {
  return (
    <Page>
      <Head title="Giao diện ứng viên" section="KẾT QUẢ" lead="Ứng viên chỉ cần mở liên kết trong thư mời: kiểm tra thiết bị, đồng ý ghi hình rồi vào vòng." />
      <Body>
        <div className="shots">
          <Shot className="big" src={candCode} cap={<><b>Bài lập trình</b> · Monaco Editor, chọn ngôn ngữ, chạy test mẫu, đồng hồ máy chủ</>} />
          <Shot src={candLobby} cap={<><b>Phòng chờ</b> · camera, micro, đồng ý ghi hình</>} />
          <Shot src={candScr} cap={<><b>Sàng lọc với AI</b> · AI kiểm tra micro trước khi hỏi</>} />
        </div>
      </Body>
    </Page>
  );
}

function UiReport() {
  return (
    <Page>
      <Head title="Báo cáo đánh giá" section="KẾT QUẢ" lead="Báo cáo từng vòng có điểm, trích dẫn nguyên văn và nút mở ghi hình; HR chốt quyết định cuối." />
      <Body>
        <div className="shots">
          <Shot className="big" src={repP2} cap={<><b>Báo cáo vòng 2</b> · điểm từng câu, trích dẫn đã đối chiếu transcript, câu hỏi thêm, ý bỏ sót</>} />
          <Shot src={repSummary} cap={<><b>Báo cáo cuối</b> · tóm tắt 3 vòng, đề xuất, xuất PDF</>} />
          <Shot src={hrDone} cap={<><b>Hồ sơ hoàn tất</b> · Đạt / Không đạt / Giữ lại</>} />
        </div>
      </Body>
    </Page>
  );
}

/* ─── 6. Đánh giá ───────────────────────────────────────── */

function Testing() {
  return (
    <Page>
      <Head title="Kiểm thử" section="ĐÁNH GIÁ" lead="Kim tự tháp kiểm thử từ unit tới kịch bản mô phỏng; mọi pull request phải qua CI." />
      <Body>
        <div className="gn-glass kpis" style={{ flex: "none" }}>
          <div className="kpi"><b>6.382</b><span>test lớp AI</span></div>
          <div className="kpi"><b>557</b><span>test backend</span></div>
          <div className="kpi"><b>115</b><span>test giao diện</span></div>
          <div className="kpi"><b>28/28</b><span>lượt kịch bản đạt</span></div>
        </div>
        <Row grow>
          <Card at={1} icon="layers" eyebrow="CÁC TẦNG" title="Từ unit tới E2E">
            <ul className="list sm">
              <li>Unit: giao diện, backend (SQLite in-memory), lớp AI.</li>
              <li>Tích hợp trên container thật: sandbox, PostgreSQL, kho đề, smoke API.</li>
              <li>Bộ đánh giá chất lượng gọi mô hình thật (ngoài CI mặc định).</li>
              <li>E2E giọng nói thủ công: buổi sàng lọc thật chạy trọn ngày 28/11/2026.</li>
            </ul>
          </Card>
          <Card at={2} icon="tuning" eyebrow="26 KỊCH BẢN FSM" title="Tình huống khó, chạy trong vài giây">
            <ul className="list sm">
              <li>Vào trễ, không đến, rớt mạng rồi vào lại.</li>
              <li>HR không phản hồi 24 giờ.</li>
              <li>LLM lỗi: buổi vẫn tiếp tục bằng câu an toàn.</li>
              <li>Guard chặn câu lộ đáp án, câu hỏi đời tư.</li>
            </ul>
          </Card>
        </Row>
      </Body>
    </Page>
  );
}

function AiEval() {
  const nums: [string, string, string][] = [
    ["90,8%", "Inspector trúng khoảng điểm", "+28,1 điểm % so với chấm theo độ dài · 53 buổi"],
    ["91,2%", "Phân tích CV đúng", "+12,3 điểm % so với so khớp chuỗi · rẻ hơn ~50×"],
    ["10 → 4,3", "câu lỗi tới ứng viên / 100 câu", "Guard 2 lớp · 630 câu có nhãn"],
    ["3,12", "điểm bài “chép ChatGPT”", "trước đây 4,63, ngang ứng viên giỏi"],
    ["0,03–0,10", "điểm lệch khi đổi danh tính", "tên, giới tính, vùng miền · 117 lần chấm"],
    ["62/62", "bộ câu gợi ý hợp lệ", "bám JD/CV 96,7%, không trùng"],
    ["13", "mô hình được so", "gemma-4-31b-it: câu lỗi 10%, thấp nhất"],
    ["10/10", "thứ tự giỏi > khá > yếu đúng", "sai số tuyệt đối 0,33 trên thang 5"],
  ];
  return (
    <Page>
      <Head title="Chất lượng các tác tử AI" section="ĐÁNH GIÁ" lead="Đáp án viết trước khi chạy, CI 95% bằng bootstrap, luôn so với cách không dùng LLM." />
      <Body>
        <div className="nums">
          {nums.map(([b, s, e], i) => (
            <In key={s} at={i < 4 ? 1 : 2} className="gn-glass"><b>{b}</b><span>{s}</span><em>{e}</em></In>
          ))}
        </div>
        <In at={3} className="gn-mint gn-band"><i className="dot" /><p className="txt">Đo có hệ thống tìm ra lỗ hổng “trôi chảy nhưng chung chung vẫn điểm cao” và dẫn tới sửa rubric chấm.</p></In>
      </Body>
    </Page>
  );
}

function Latency() {
  const seg: [string, number, string][] = [
    ["Chốt lượt", 1.47, "a"], ["Soạn câu + Guard", 1.78, "b"], ["Nối", 0.15, "c"], ["TTS", 0.13, "d"],
  ];
  const total = 3.53;
  return (
    <Page>
      <Head title="Độ trễ, chi phí & tiếng Việt" section="ĐÁNH GIÁ" lead="Hội thoại gần thời gian thực trên máy chủ không GPU, chi phí dưới 0,3 USD một buổi." />
      <Body>
        <Row grow>
          <article className="gn-glass gn-pad card" style={{ flex: 1.3 }}>
            <div className="gn-eyebrow">MỘT LƯỢT CÓ LLM · TRUNG VỊ (GIÂY)</div>
            <div className="lat">
              {seg.map(([t, s, c]) => <div key={t} className={"seg " + c} style={v({ "--w": (s / total * 100) + "%" })}><b>{s.toLocaleString("vi")}</b></div>)}
            </div>
            <div className="lat-key">{seg.map(([t, , c]) => <span key={t}><i className={"sw " + c} />{t}</span>)}<span className="tot">≈ 3,53 s · máy chủ 3,91 s</span></div>
            <table className="tbl" style={{ marginTop: 10 }}>
              <thead><tr><th>STT tiếng Việt</th><th className="num">FLEURS</th><th className="num">Câu thuật ngữ IT</th></tr></thead>
              <tbody>
                <tr><td><b>Groq whisper-large-v3 (chọn)</b></td><td className="num">8,3%</td><td className="num">37,5%</td></tr>
                <tr><td>PhoWhisper-large (GPU)</td><td className="num">8,1%</td><td className="num">43,9%</td></tr>
                <tr><td>faster-whisper large-v3 (GPU)</td><td className="num">8,3%</td><td className="num">38,2%</td></tr>
              </tbody>
            </table>
          </article>
          <div className="card-col" style={{ flex: 1 }}>
            <In at={1} className="gn-glass gn-pad stat"><b>0,05–0,28 USD</b><span>một buổi 30 phút; phần LLM chỉ 0,025–0,040 USD</span></In>
            <In at={2} className="gn-glass gn-pad stat"><b>50,8% → 83,3%</b><span>thuật ngữ nghe đúng nhờ ASR fix; WER 16,4% → 13,1% trên giọng thật</span></In>
            <In at={3} className="gn-glass gn-pad stat"><b>68 lượt</b><span>trung bình mỗi buổi 30 phút (13 buổi thử, 213 lượt)</span></In>
          </div>
        </Row>
      </Body>
    </Page>
  );
}

function ProctorEval() {
  const nums: [string, string, string][] = [
    ["70,2%", "khoảng gian lận HR thấy ≥ 1 mốc", "+88,5 so với mốc ngẫu nhiên"],
    ["0/24", "người trung thực bị xếp mức cao", "sau khi máy chủ kiểm lại"],
    ["0,267 → 0,605", "F1 phát hiện nhìn ra ngoài", "nhờ chọn lại ngưỡng"],
    ["38,7%", "khoảng có mốc được tính", "sau khi máy chủ xác nhận"],
  ];
  return (
    <Page>
      <Head title="Giám sát gian lận: kết quả đo" section="ĐÁNH GIÁ" lead="Đo trên bộ OEP: 24 video thi, 419 phút, 564 lần gian lận có nhãn." />
      <Body>
        <div className="nums">
          {nums.map(([b, s, e]) => (
            <In key={s} at={1} className="gn-glass"><b>{b}</b><span>{s}</span><em>{e}</em></In>
          ))}
        </div>
        <Row>
          <In at={2} as="article" className="gn-glass gn-pad card" style={{ flex: 1 }}>
            <div className="gn-eyebrow">VÌ SAO CHỌN NHIỀU MỐC HƠN</div>
            <p className="gn-card-body sm">Cấu hình ít mốc nhầm hơn (5,39 / 10 phút) bị loại vì recall chỉ 0,644: bỏ sót một lần gian lận thì không lấy lại được, còn mốc nhầm thì HR lọc được.</p>
          </In>
          <In at={2} as="article" className="gn-glass gn-pad card" style={{ flex: 1 }}>
            <div className="gn-eyebrow">PHÉP ĐO</div>
            <p className="gn-card-body sm">Recall theo khoảng ±2 s, so với mốc dời ngẫu nhiên 200 lần; khoảng tin cậy bằng bootstrap theo người 2.000 lần.</p>
          </In>
        </Row>
        <Band clay>Hạn chế: còn ~26,6 mốc nhầm mỗi 30 phút trung thực; chưa đo chuyển tab và vòng 2 trên dữ liệu thật.</Band>
      </Body>
    </Page>
  );
}

function Conclusion() {
  return (
    <Page>
      <Head title="Kết luận" section="KẾT LUẬN" lead="Sau 8 tuần, VoxHire chạy thực tế trên một máy chủ truy cập qua Internet." />
      <Body>
        <Row grow>
          <Card at={1} icon="shield" eyebrow="ĐẠT ĐƯỢC" title="Kết quả">
            <ul className="list">
              <li>Quy trình 3 vòng có cổng duyệt HR, đủ mọi chức năng của đề cương.</li>
              <li>Hệ đa tác tử: FSM quyết luồng, LLM sinh ngôn ngữ, mã kiểm trích dẫn và điểm.</li>
              <li>Phỏng vấn giọng nói Việt – Anh ~3,5 s mỗi lượt, 0,05–0,28 USD một buổi.</li>
              <li>CV +12,3 và Inspector +28,1 điểm % so với baseline không LLM.</li>
              <li>Giám sát 2 lớp cả 3 vòng; hơn 7.000 test tự động.</li>
            </ul>
          </Card>
          <Card at={2} icon="layers" eyebrow="HẠN CHẾ" title="Còn lại">
            <ul className="list">
              <li>Một máy chủ, backend một tiến trình, phụ thuộc API LLM và STT.</li>
              <li>Chưa có người chấm chuyên môn và ứng viên thật.</li>
              <li>Guard còn chặn nhầm 27% câu tốt.</li>
              <li>WER câu nhiều thuật ngữ IT vẫn 37,5%.</li>
              <li>E2E giọng nói còn thủ công; chỉ 1 tài khoản HR.</li>
            </ul>
          </Card>
        </Row>
      </Body>
    </Page>
  );
}

function Closing() {
  return (
    <Page theme="forest">
      <Logo dark />
      <div className="close-copy">
        <div className="t-eyebrow">HƯỚNG PHÁT TRIỂN</div>
        <h2>AI gợi ý,<br /><span className="gn-grad-text">con người quyết định.</span></h2>
        <p className="sub">VoxHire · Nhóm C40 · PTIT TP. Hồ Chí Minh · 2026</p>
      </div>
      <div className="dcards">
        <In at={1} className="dcard"><b>Hạ tầng & độ trễ</b><span>Nhiều máy chủ, tách trạng thái ra CSDL; sinh câu và kiểm duyệt song song, phát âm thanh sớm.</span></In>
        <In at={2} className="dcard"><b>Tiếng Việt & dữ liệu thật</b><span>Tinh chỉnh nhận dạng cho phỏng vấn kỹ thuật; đánh giá với người chấm chuyên môn và buổi thật.</span></In>
        <In at={3} className="dcard"><b>Mở rộng nghiệp vụ</b><span>Nhiều tài khoản, vai trò, tổ chức; tích hợp lịch và ATS; thêm ngôn ngữ phỏng vấn.</span></In>
      </div>
      <In at={4} className="next">
        <span className="gn-bar-label">CẢM ƠN</span>
        <div className="gn-step"><div className="t">Xin cảm ơn thầy cô và hội đồng đã lắng nghe. Mời hội đồng đặt câu hỏi.</div></div>
      </In>
    </Page>
  );
}

export default function Slides() {
  return (
    <Deck title="VoxHire — Nền tảng phỏng vấn tuyển dụng tự động" brand={BRAND}>
      <Slide><Cover /></Slide>
      <Slide><Agenda /></Slide>
      <Slide steps={3}><Problem /></Slide>
      <Slide><Survey /></Slide>
      <Slide steps={4}><Goals /></Slide>
      <Slide steps={3}><Theory /></Slide>
      <Slide steps={3}><Requirements /></Slide>
      <Slide steps={4}><Rounds /></Slide>
      <Slide steps={5}><Architecture /></Slide>
      <Slide steps={3}><Data /></Slide>
      <Slide><Agents /></Slide>
      <Slide><Orchestrator /></Slide>
      <Slide steps={6}><VoiceTurn /></Slide>
      <Slide steps={3}><Reliability /></Slide>
      <Slide steps={4}><Grading /></Slide>
      <Slide steps={3}><OA /></Slide>
      <Slide steps={4}><Proctoring /></Slide>
      <Slide steps={2}><Security /></Slide>
      <Slide><Deploy /></Slide>
      <Slide><UiHr /></Slide>
      <Slide><UiCand /></Slide>
      <Slide><UiReport /></Slide>
      <Slide steps={2}><Testing /></Slide>
      <Slide steps={3}><AiEval /></Slide>
      <Slide steps={3}><Latency /></Slide>
      <Slide steps={2}><ProctorEval /></Slide>
      <Slide steps={2}><Conclusion /></Slide>
      <Slide steps={4}><Closing /></Slide>
    </Deck>
  );
}
