import type { CSSProperties, ReactNode } from "react";
import { Band, Body, Caption, Deck, Head, In, Logo, Page, Row, Scene3D, Slide, Steps, Tile } from "../kit";
import type { IconName } from "../kit";
import "./deck.css";
import { BRAND } from "./brand";
import { SCENES } from "./scenes";
import mostLogo from "./assets/backdrop/most.png";
import ptitLogo from "./assets/backdrop/ptit.png";

/** Glass card with an icon tile and a title, then free content. */
function Card({ icon, title, eyebrow, at, children, style }: {
  icon?: IconName; title: ReactNode; eyebrow?: string; at?: number; children?: ReactNode; style?: CSSProperties;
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

/* ─── Backdrop lễ bảo vệ (theo mẫu của Học viện) ────────── */

function Backdrop() {
  return (
    <section className="gn-slide backdrop">
      <img className="bd-most" src={mostLogo} alt="Bộ Khoa học và Công nghệ" />
      <div className="bd-ptit"><img src={ptitLogo} alt="PTIT" /></div>
      <div className="bd-line bd-org">BỘ KHOA HỌC VÀ CÔNG NGHỆ<b>HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG</b>CƠ SỞ TẠI THÀNH PHỐ HỒ CHÍ MINH</div>
      <h1 className="bd-line bd-title">LỄ BẢO VỆ ĐỒ ÁN TỐT NGHIỆP</h1>
      <div className="bd-line bd-system">HỆ ĐẠI HỌC CHÍNH QUY</div>
      <div className="bd-line bd-major">NGÀNH CÔNG NGHỆ THÔNG TIN</div>
      <div className="bd-line bd-course">KHÓA 2022 - 2027</div>
      <div className="bd-line bd-date">TP. Hồ Chí Minh, ngày 23 tháng 12 năm 2026</div>
    </section>
  );
}

/* ─── 1. Bìa ────────────────────────────────────────────── */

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
          <b>Lớp</b><span>D22CQCNPM01-N · Công nghệ phần mềm · 2022 – 2027</span>
        </div>
      </div>
      <Scene3D def={SCENES.cover} className="cover3d" />
    </Page>
  );
}

/* ─── 2. So sánh ────────────────────────────────────────── */

function Survey() {
  const Y = (t = "Có") => <span className="ok">{t}</span>;
  const N = <span className="no">Không</span>, U = <span className="no">Không nêu</span>;
  const rows: [string, ReactNode[], string][] = [
    ["Phỏng vấn AI bằng giọng nói", [Y(), Y(), N, Y()], "Có, Việt và Anh"],
    ["Bài lập trình chấm tự động", [Y(), Y(), Y(), U], "Có, 4 ngôn ngữ"],
    ["Phỏng vấn trực tiếp với người", [Y(), Y(), Y(), U], "Có, hội đồng ≤ 4 người"],
    ["Nhiều vòng, HR duyệt từng vòng", [U, U, U, U], "Có, 3 vòng"],
    ["Báo cáo có dẫn chứng", [Y(), Y(), Y("Theo tiêu chí"), Y()], "Có, code kiểm chứng"],
    ["Hỗ trợ tiếng Việt", [U, U, U, U], "Có"],
    ["Tự triển khai, tự chọn mô hình", [N, N, N, N], "Có"],
  ];
  const wins: [IconName, string, string][] = [
    ["globe", "Song ngữ Việt – Anh", "Bốn nền tảng kia không nêu hỗ trợ tiếng Việt."],
    ["cloud", "Tự triển khai được", "Doanh nghiệp giữ dữ liệu, tự chọn mô hình."],
    ["shield", "Kiểm chứng được", "Trích dẫn khớp transcript; HR duyệt mỗi vòng."],
  ];
  return (
    <Page>
      <Head title="VoxHire so với các nền tảng hiện có" section="TỔNG QUAN" lead="Các sản phẩm lớn đã có AI phỏng vấn bằng giọng nói, nhưng đều là dịch vụ đóng." />
      <Body>
        <div className="gn-glass gn-pad" style={{ padding: "10px 22px" }}>
          <table className="tbl cmp">
            <thead><tr><th style={{ width: 330 }}>Tiêu chí</th><th>HireVue</th><th>HackerRank</th><th>Codility</th><th>micro1</th><th className="vx" style={{ width: 220 }}>VoxHire</th></tr></thead>
            <tbody>
              {rows.map(([t, cells, vx]) => (
                <tr key={t}><td><b>{t}</b></td>{cells.map((c, i) => <td key={i}>{c}</td>)}<td className="vx">{vx}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <Row>
          {wins.map(([ic, t, d]) => (
            <In key={t} at={1} as="article" className="gn-glass gn-pad card" style={{ flex: 1, padding: "12px 18px", gap: 6 }}>
              <div className="card-head"><Tile icon={ic} /><h3 className="gn-card-title">{t}</h3></div>
              <p className="gn-card-body sm">{d}</p>
            </In>
          ))}
        </Row>
      </Body>
    </Page>
  );
}

/* ─── 3. Ba vòng ────────────────────────────────────────── */

function Rounds() {
  return (
    <Page>
      <Head title="Quy trình tuyển dụng 3 vòng" section="NGHIỆP VỤ" lead="HR nhập CV, JD và yêu cầu riêng; hệ thống tạo sẵn ba vòng, vòng sau chỉ mở khi HR chọn Đạt." />
      <Body>
        <div className="rounds titles">
          <In at={1} as="article" className="gn-glass round">
            <span className="tag">VÒNG 1 · OA</span>
            <h3>Bài đánh giá trực tuyến</h3>
          </In>
          <In at={2} as="article" className="gn-glass round ai">
            <span className="tag">VÒNG 2 · AI</span>
            <h3>Phỏng vấn sàng lọc</h3>
          </In>
          <In at={3} as="article" className="gn-glass round">
            <span className="tag">VÒNG 3 · HỘI ĐỒNG</span>
            <h3>Phỏng vấn trực tiếp</h3>
          </In>
        </div>
        <In at={4} className="gn-mint gn-band"><i className="dot" /><p className="txt">Sau mỗi vòng, HR chọn Đạt, Không đạt hoặc Giữ lại. AI chỉ chấm và gợi ý; quyết định tuyển luôn thuộc về HR.</p></In>
      </Body>
    </Page>
  );
}

/* ─── 4. Kiến trúc ──────────────────────────────────────── */

function Architecture() {
  return (
    <Page>
      <Head title="Kiến trúc tổng thể" section="KIẾN TRÚC" lead="Phần lõi tự chạy trọn quy trình; phần AI là lớp bổ sung, tắt đi hệ thống vẫn hoạt động." />
      <Body>
        <Scene3D def={SCENES.arch} flows={["all", "ans", "ans", "syn", "syn", "syn", "ans"]} style={{ height: 392 }}
          label="Sơ đồ 3D: HR, người phỏng vấn, ứng viên vào qua frontend tới backend; backend nối PostgreSQL, code-runner, SMTP, Backblaze B2, LiveKit, orchestrator và ai-services; trình duyệt tải video thẳng lên Backblaze B2; interview-agent nối LiveKit, orchestrator, STT, TTS chạy GPU và Groq dự phòng; orchestrator và ai-services gọi LLM qua OpenRouter; orchestrator lưu checkpoint vào PostgreSQL." />
        <div className="cap-row">
          <Caption items={[
            { t: "Toàn cảnh", d: "Mỗi dịch vụ chạy trong một container, khai báo trong một tệp docker-compose.yml. Khung bên phải là nhóm AI, bật tắt được." },
            { t: "Một điểm truy cập", d: <>Người dùng chỉ vào qua <code>frontend</code>: nginx trả giao diện và chuyển các yêu cầu <code>/api</code> sang backend.</> },
            { t: "Lõi nghiệp vụ", d: <>Backend giữ mọi trạng thái và quyền truy cập; <code>code-runner</code> chạy code ứng viên, không có Internet. Trình duyệt tải video thẳng lên Backblaze B2 bằng presigned URL, không qua máy chủ.</> },
            { t: "Cuộc gọi", d: <>Âm thanh, hình ảnh đi thẳng giữa trình duyệt và LiveKit. Backend tạo phòng và gọi worker <code>interview-agent</code> vào; worker nghe, nói bằng STT, TTS trên GPU, Groq dự phòng cho STT.</> },
            { t: "Buổi sàng lọc", d: <>Backend tạo buổi ở <code>orchestrator</code>. FSM giữ luồng, gọi LLM để hỏi thêm, kiểm câu và chấm điểm, lưu checkpoint vào PostgreSQL rồi báo kết quả về backend qua webhook.</> },
            { t: "Các tác vụ AI khác", d: <>Backend gọi <code>ai-services</code> qua REST để gợi ý câu hỏi, nhận xét code, xếp hạng ứng viên (dùng LLM) và kiểm lại video giám sát (dùng computer vision trên GPU).</> },
            { t: "Khi tắt AI", d: "Vòng sàng lọc chuyển sang trả lời trên trình duyệt và được backend chấm bằng luật cố định; các vòng khác giữ nguyên." },
          ]} />
          <div className="legend gn-glass">
            <span><i className="sw sw-core" />VoxHire</span><span><i className="sw sw-client" />Người dùng</span><span><i className="sw sw-ext" />Bên ngoài</span>
            <span><i className="ln" />Nghiệp vụ</span><span><i className="ln syn" />AI, thời gian thực</span><span className="hint">Kéo để xoay</span>
          </div>
        </div>
      </Body>
    </Page>
  );
}

/* ─── 6. Công nghệ ──────────────────────────────────────── */

function Tech() {
  const stack: [string, string][] = [
    ["Giao diện", "React 19, Vite, Monaco Editor, livekit-client, Yjs"],
    ["Backend", "Python 3.12, FastAPI, SQLAlchemy 2.0, PostgreSQL 16"],
    ["Tầng AI", "LangGraph, livekit-agents, Pydantic, OpenAI SDK"],
    ["Sandbox", "code-runner: Python 3.12, Node, OpenJDK 17, g++ 12"],
    ["Hạ tầng", "Docker Compose, nginx, LiveKit Cloud, Backblaze B2, GitHub Actions"],
    ["Vận hành", "Grafana, Prometheus, Loki; bot Telegram"],
  ];
  const models: [string, ReactNode][] = [
    ["LLM", <><b>gemma-4-31b-it</b> qua OpenRouter cho mọi tác tử; minimax-m3 dự phòng</>],
    ["STT", <><b>Whisper large-v3-turbo</b> trên GPU; Groq dự phòng</>],
    ["TTS", <><b>Kokoro</b> 82M (Anh), <b>VieNeu-TTS</b> (Việt) trên GPU; gTTS dự phòng</>],
    ["Lượt nói", <><b>Silero VAD</b>; turn detector đa ngôn ngữ của LiveKit (Anh)</>],
    ["Gian lận (trình duyệt)", <>MediaPipe <b>Face Landmarker</b>: hướng đầu, mắt, số khuôn mặt</>],
    ["Gian lận (máy chủ)", <>Face Landmarker, <b>BlazeFace</b> (đếm mặt) trên CPU; <b>D-FINE-S</b> (điện thoại) trên GPU</>],
  ];
  return (
    <Page>
      <Head title="Công nghệ và mô hình sử dụng" section="KIẾN TRÚC" lead="LLM gọi qua API; giọng nói và phát hiện điện thoại chạy trên GPU của máy chủ." />
      <Body>
        <Row grow>
          <article className="gn-glass gn-pad card" style={{ flex: 1, padding: "16px 20px" }}>
            <div className="gn-eyebrow">NỀN TẢNG</div>
            <table className="tbl tech"><tbody>{stack.map(([a, b]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td></tr>)}</tbody></table>
          </article>
          <In at={1} as="article" className="gn-glass gn-pad card" style={{ flex: 1.3, padding: "16px 20px" }}>
            <div className="gn-eyebrow">MÔ HÌNH AI</div>
            <table className="tbl tech m"><tbody>{models.map(([a, b]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td></tr>)}</tbody></table>
          </In>
        </Row>
        <In at={2} className="gn-mint gn-band"><i className="dot" /><p className="txt">Giám sát gian lận không dùng LLM: mô hình computer vision đánh dấu mốc, HR là người kết luận.</p></In>
      </Body>
    </Page>
  );
}

/* ─── 7. Một lượt hỏi đáp ───────────────────────────────── */

function VietnameseTurn() {
  return (
    <Page>
      <Head title="Một lượt hỏi đáp bằng tiếng Việt" section="LUỒNG XỬ LÝ" lead="Worker chỉ nghe và nói, không gọi LLM; AI nói gì và khi nào là do Orchestrator quyết định." />
      <Body>
        <Row grow>
          <Scene3D def={SCENES.turn} style={{ flex: 1, height: "100%" }}
            label="Sơ đồ 3D: giọng ứng viên qua LiveKit tới worker; worker gọi Whisper turbo trên GPU, gửi văn bản cho Orchestrator; Orchestrator lưu checkpoint, gọi LiveInterview sinh câu và kiểm bằng Guard với LLM; câu trả lời về worker, qua TTS thành âm thanh, worker phát lại qua LiveKit; tiến độ báo về backend cho HR." />
          <Steps label="TỪNG BƯỚC" items={[
            { t: "Nghe", d: "Âm thanh từ micro đi qua LiveKit tới worker; Silero VAD tách những đoạn có tiếng nói." },
            { t: "Nhận dạng", d: <><code>whisper-large-v3-turbo</code> trên GPU của máy chủ chuyển giọng nói thành văn bản (Groq dự phòng); song song, cả lượt được nhận dạng lại với từ vựng lấy từ JD và CV, nhờ đó thuật ngữ IT đúng từ 50,8% lên 83,3% (50 câu giọng thật).</> },
            { t: "Turn detection", d: "Turn detector của LiveKit chưa hỗ trợ tiếng Việt, nên worker coi là hết lượt khi ứng viên im lặng 1,5 giây. Mặc định ứng viên không ngắt lời AI." },
            { t: "Gửi Orchestrator", d: <>Văn bản qua lớp ASR fix, thay những từ nghe gần âm, rồi thành event <code>candidate_spoke</code> đi vào state machine; Orchestrator lưu checkpoint vào PostgreSQL rồi giao lượt cho LiveInterview.</> },
            { t: "Sinh câu và Guard", d: "LiveInterview nhận diện intent (“em không biết”, xin gợi ý…) rồi chọn câu soạn sẵn hay sinh câu mới; LLM được gọi hai lần: viết câu, rồi Guard kiểm câu. Câu lỗi được sinh lại một lần, vẫn bị chặn thì dùng câu an toàn." },
            { t: "Nói", d: <>Lệnh <code>say</code> về worker; VieNeu-TTS tạo âm thanh (gTTS dự phòng), worker phát vào phòng LiveKit rồi báo <code>agent_spoke</code>. Tiến độ gửi về backend qua webhook để HR theo dõi trực tiếp.</> },
          ]} />
        </Row>
        <Band>Chờ AI trả lời khoảng 3,5–3,9 giây. Buổi tiếng Anh dùng chung luồng này, chỉ đổi STT, turn detection, prompt, Guard và TTS.</Band>
      </Body>
    </Page>
  );
}

/* ─── 6. Hệ đa tác tử ───────────────────────────────────── */

function Agents() {
  const agent = (at: number, icon: IconName, eyebrow: string, title: string, body: string, chips: string[]) => (
    <Card key={title} at={at} icon={icon} eyebrow={eyebrow} title={title} style={{ flex: 1 }}>
      <p className="gn-card-body sm">{body}</p>
      <div className="chips">{chips.map((c) => <span key={c} className="gn-chip">{c}</span>)}</div>
    </Card>
  );
  return (
    <Page>
      <Head title="Hệ đa tác tử trong VoxHire" section="TÁC TỬ AI" lead="Orchestrator điều khiển ba tác tử; hai tác tử còn lại chạy riêng." />
      <Body>
        <div className="agents">
          <div className="ag-main">
            <In at={1} className="gn-glass gn-pad ag-orch">
              <Tile icon="tuning" />
              <div>
                <div className="gn-eyebrow">STATE MACHINE · CHẠY BẰNG CODE</div>
                <h3 className="gn-card-title">Orchestrator</h3>
                <p className="gn-card-body sm">Giữ thời gian, thứ tự câu hỏi và trạng thái buổi; LLM không quyết định.</p>
              </div>
            </In>
            <div className="ag-row">
              {agent(2, "notebook", "TRƯỚC BUỔI", "Kế hoạch", "Đọc CV đối chiếu JD, gợi ý câu hỏi cho HR.", ["LLM"])}
              {agent(2, "inference", "TRONG BUỔI", "Phỏng vấn", "Hỏi thêm, lọc câu bằng Guard, nghe và nói.", ["LLM", "STT", "TTS"])}
              {agent(2, "chart", "SAU BUỔI", "Chấm điểm", "Chấm 5 tiêu chí; code kiểm trích dẫn và tính điểm.", ["LLM", "code kiểm tra"])}
            </div>
          </div>
          <div className="ag-side">
            {agent(3, "code", "VÒNG 1", "Bài lập trình", "Kho 30 bài đã kiểm định, chấm bằng hidden test.", ["LLM chỉ nhận xét"])}
            {agent(3, "shield", "CẢ 3 VÒNG", "Giám sát", "Đánh dấu đoạn đáng xem lại, không tự xử lý.", ["computer vision"])}
          </div>
        </div>
        <In at={3} className="gn-mint gn-band"><i className="dot" /><p className="txt">Việc cần đúng tuyệt đối do code giữ; LLM chỉ làm việc cần ngôn ngữ.</p></In>
      </Body>
    </Page>
  );
}

/* ─── 7. Đầu ra ─────────────────────────────────────────── */

function Output() {
  return (
    <Page className="titles">
      <Head title="Đầu ra: báo cáo cho HR" section="KẾT QUẢ" lead="LLM chấm và viết nhận xét; điểm tổng, ngưỡng đạt và trích dẫn đều do code kiểm tra lại." />
      <Body>
        <Row grow>
          <Card icon="chart" eyebrow="SAU KHI BUỔI KẾT THÚC" title="Từ transcript đến báo cáo" style={{ flex: 1.1 }} />
          <Card at={1} icon="notebook" eyebrow="HR NHẬN ĐƯỢC" title="Nội dung báo cáo" style={{ flex: 1 }} />
        </Row>
        <In at={2} className="gn-mint gn-band"><i className="dot" /><p className="txt">Đề xuất cuối theo luật: trượt vòng nào thì Từ chối, mọi vòng từ 70 điểm thì Tuyển, còn lại Giữ lại. HR quyết định; thư gửi ứng viên không kèm điểm.</p></In>
      </Body>
    </Page>
  );
}

/* ─── 10. Giám sát ──────────────────────────────────────── */

function Infra() {
  return (
    <Page>
      <Head title="Giám sát hệ thống" section="VẬN HÀNH" lead="Grafana để xem, Telegram để báo; Grafana có lỗi thì cảnh báo vẫn được gửi." />
      <Body>
        <Scene3D def={SCENES.infra} flows={["all", "ans", "ans", "ans", "syn", "syn"]} style={{ height: 392 }}
          label="Sơ đồ 3D ba luồng giám sát. Metrics: node-exporter, cAdvisor, gpu-exporter tới Prometheus rồi Grafana. Log: Alloy đọc log container, đẩy vào Loki, xem trên Grafana. Telegram: script watch kiểm tra máy chủ mỗi 60 giây và gửi cảnh báo vào group; bot nhận câu hỏi, đọc Loki và trạng thái máy chủ, nhờ LLM trả lời." />
        <div className="cap-row">
          <Caption items={[
            { t: "Toàn cảnh", d: "Ba luồng chạy song song trên máy chủ: metrics, log và Telegram. Cả ba chỉ đọc, không can thiệp vào VoxHire." },
            { t: "Metrics", d: "node-exporter đo CPU, RAM, ổ đĩa, mạng của máy chủ; cAdvisor đo từng container; gpu-exporter đo GPU. Prometheus lấy số liệu từ cả ba mỗi 15 giây." },
            { t: "Log", d: "Alloy đọc log của mọi container qua Docker API, gắn label (project, service, level) rồi đẩy vào Loki." },
            { t: "Dashboard", d: "Grafana truy vấn Prometheus và Loki, gom metrics và log trên một dashboard, chỉ mở được trong mạng riêng." },
            { t: "Cảnh báo Telegram", d: <>Script <code>watch</code> kiểm tra container, log lỗi, deploy, web và GPU, gộp lỗi trùng rồi gửi vào group. Cảnh báo nhẹ ban đêm dồn vào báo cáo 07:00.</> },
            { t: "Hỏi đáp trên Telegram", d: "Nhắc tên bot hoặc reply cảnh báo để hỏi. LLM chọn công cụ, bot đọc log từ Loki và trạng thái máy chủ, che thông tin nhạy cảm rồi trả lời ngay trong group." },
          ]} />
          <div className="legend gn-glass">
            <span><i className="sw sw-core" />Công cụ</span><span><i className="sw sw-data" />Lưu trữ</span><span><i className="sw sw-ext" />Bên ngoài</span>
            <span><i className="ln" />Metrics, log</span><span><i className="ln syn" />Telegram</span><span className="hint">Kéo để xoay</span>
          </div>
        </div>
      </Body>
    </Page>
  );
}

/* ─── 11. Quy trình deploy ──────────────────────────────── */

function Deploy() {
  return (
    <Page>
      <Head title="Quy trình deploy tự động" section="TRIỂN KHAI" lead="Merge vào stg là deploy, với điều kiện CI pass và không có buổi phỏng vấn nào đang diễn ra." />
      <Body>
        <Row grow>
          <Scene3D def={SCENES.deploy} style={{ flex: 1, height: "100%" }}
            label="Sơ đồ 3D: pull request vào branch stg, CI chạy 7 job, self-hosted runner nhận lệnh, chờ buổi phỏng vấn kết thúc, build image, health check rồi chạy bản mới; lỗi thì rollback." />
          <Steps label="TỪNG BƯỚC" items={[
            { t: "Pull request", d: <>Mỗi thay đổi nằm trên một branch riêng, được review rồi merge vào <code>stg</code>.</> },
            { t: "CI trên GitHub Actions", d: "7 job: shellcheck, frontend, kho đề, code-runner, backend unit test, smoke test API và ai-services. Một job fail là không deploy." },
            { t: "Self-hosted runner", d: "Runner đặt ngay trên máy chủ nhận đúng commit vừa qua CI, nên không phải mở cổng SSH cho GitHub." },
            { t: "Chờ buổi phỏng vấn", d: "Nếu có buổi đang diễn ra hoặc đang chấm, deploy chờ tới 45 phút mỗi lượt để không cắt ngang ứng viên." },
            { t: "Build và restart", d: "Image mới được build khi bản cũ vẫn chạy; sau đó bật trang maintenance và chỉ restart service có thay đổi." },
            { t: "Health check, lỗi thì rollback", warn: true, d: "Backend và frontend phải pass health check. Nếu không, hệ thống tự rollback về commit trước và build lại." },
          ]} />
        </Row>
        <Band>Branch <code>main</code> chỉ nhận <code>stg</code> khi bản trên máy chủ đã chạy ổn định và cả nhóm đồng ý.</Band>
      </Body>
    </Page>
  );
}

/* ─── 12. Kết ────────────────────────────────────────────── */

function Closing() {
  return (
    <Page theme="forest" className="closing">
      <Logo dark />
      <div className="close-copy">
        <div className="t-eyebrow">TÓM LẠI</div>
        <h2>AI gợi ý,<br /><span className="gn-grad-text">con người quyết định.</span></h2>
        <p className="sub">VoxHire · Nhóm C40 · PTIT TP. Hồ Chí Minh · 2026</p>
        <p className="thanks">Xin cảm ơn quý thầy cô và hội đồng đã lắng nghe.<br />Nhóm rất mong nhận được câu hỏi và góp ý.</p>
      </div>
    </Page>
  );
}

export default function Slides() {
  return (
    <Deck title="VoxHire — Nền tảng phỏng vấn tuyển dụng tự động" brand={BRAND}>
      <Slide><Backdrop /></Slide>
      <Slide><Cover /></Slide>
      <Slide steps={1}><Survey /></Slide>
      <Slide steps={4}><Rounds /></Slide>
      <Slide steps={6}><Architecture /></Slide>
      <Slide steps={2}><Tech /></Slide>
      <Slide steps={6}><VietnameseTurn /></Slide>
      <Slide steps={3}><Agents /></Slide>
      <Slide steps={2}><Output /></Slide>
      <Slide steps={5}><Infra /></Slide>
      <Slide steps={6}><Deploy /></Slide>
      <Slide><Closing /></Slide>
    </Deck>
  );
}
