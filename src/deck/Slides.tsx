import type { CSSProperties, ReactNode } from "react";
import { Band, Body, Caption, Deck, Head, In, Logo, Page, Row, Scene3D, Slide, Steps, Tile } from "../kit";
import type { IconName } from "../kit";
import "./deck.css";
import { BRAND } from "./brand";
import { SCENES } from "./scenes";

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
          <b>Lớp</b><span>D22CQCNPM01-N · Công nghệ phần mềm · 2022 – 2026</span>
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
    ["Báo cáo có dẫn chứng", [Y(), Y(), Y("Theo tiêu chí"), Y()], "Có, mã kiểm chứng"],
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
        <div className="rounds">
          <In at={1} as="article" className="gn-glass round">
            <span className="tag">VÒNG 1 · OA</span>
            <h3>Bài đánh giá trực tuyến</h3>
            <span className="who">Ứng viên tự làm, hệ thống chấm tự động</span>
            <ul className="list sm">
              <li>60 phút gồm 15 phút trắc nghiệm và 45 phút lập trình, trọng số 40/60.</li>
              <li>Bài lập trình viết bằng Python, JavaScript, Java hoặc C++, chạy trong sandbox.</li>
              <li>Đồng hồ do máy chủ giữ; test ẩn không bao giờ gửi xuống trình duyệt.</li>
            </ul>
          </In>
          <In at={2} as="article" className="gn-glass round ai">
            <span className="tag">VÒNG 2 · AI</span>
            <h3>Phỏng vấn sàng lọc</h3>
            <span className="who">AI phỏng vấn bằng giọng nói tiếng Việt hoặc tiếng Anh</span>
            <ul className="list sm">
              <li>30 phút với bộ câu hỏi HR đã duyệt; AI hỏi thêm tối đa 3 câu.</li>
              <li>HR có thể nghe ẩn và gửi thêm câu để AI đọc nguyên văn.</li>
              <li>Báo cáo theo 5 tiêu chí; mỗi trích dẫn mở được đúng đoạn ghi hình.</li>
            </ul>
          </In>
          <In at={3} as="article" className="gn-glass round">
            <span className="tag">VÒNG 3 · HỘI ĐỒNG</span>
            <h3>Phỏng vấn trực tiếp</h3>
            <span className="who">Tối đa 4 người phỏng vấn và 2 quan sát viên ẩn</span>
            <ul className="list sm">
              <li>Gọi video theo hai trạm Hỏi đáp và Lập trình, có sổ tay dùng chung.</li>
              <li>Mỗi người nộp phiếu 4 tiêu chí, thang 1–5, kèm khuyến nghị.</li>
              <li>Điểm vòng = round(20 × điểm trung bình các phiếu).</li>
            </ul>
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
      <Head title="Kiến trúc tổng thể" section="KIẾN TRÚC" lead="Năm dịch vụ lõi đã đủ chạy trọn quy trình; phần AI là lớp bổ sung, tắt đi hệ thống vẫn hoạt động." />
      <Body>
        <Scene3D def={SCENES.arch} flows={["all", "all", "ans", "syn", "syn", "ans"]} style={{ height: 372 }}
          label="Sơ đồ 3D: HR, ứng viên, người phỏng vấn vào qua frontend; backend nối PostgreSQL, code-runner, SMTP và LiveKit; tầng AI gồm orchestrator, interview-agent, ai-services, TTS, gọi LLM qua OpenRouter và STT qua Groq." />
        <div className="cap-row">
          <Caption items={[
            { t: "Toàn cảnh", d: "Mỗi dịch vụ chạy trong một container; máy phát triển và máy chủ dùng chung một tệp docker-compose.yml." },
            { t: "Một điểm truy cập", d: <>Người dùng chỉ làm việc với <code>frontend</code>: nginx trả giao diện và chuyển các yêu cầu <code>/api</code> sang backend.</> },
            { t: "Lõi nghiệp vụ", d: <>Backend FastAPI giữ mọi trạng thái và quyền truy cập: 90 endpoint, 17 bảng PostgreSQL; <code>code-runner</code> chạy mã ứng viên, không có Internet.</> },
            { t: "Tầng AI", d: <>Orchestrator điều khiển buổi sàng lọc và gọi LLM để sinh câu hỏi, chấm điểm; worker chỉ nghe và nói; <code>ai-services</code> là cầu nối REST. Kết quả gửi về backend qua webhook.</> },
            { t: "Dịch vụ bên ngoài", d: "Tầng AI gọi LLM qua OpenRouter, worker gọi STT qua Groq; LiveKit Cloud chuyển âm thanh, hình ảnh. Máy chủ không cần GPU." },
            { t: "Khi tắt AI", d: "Nếu tắt toàn bộ tầng AI, vòng sàng lọc chuyển sang trả lời trên trình duyệt và được backend chấm bằng luật cố định." },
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

/* ─── 5. Cơ sở dữ liệu ──────────────────────────────────── */

type Ent = [string, number, number, string?];
const ERD_W = 150, ERD_H = 38, RX = 610, RW = 170;
const ERD_LEFT: Ent[] = [
  ["users", 10, 20, "tài khoản HR"], ["candidates", 10, 201, "ứng viên"], ["question_sets", 10, 382, "bộ câu hỏi"],
  ["case_decisions", 190, 90], ["cases", 190, 201, "hồ sơ ứng tuyển"], ["activity_log", 190, 312, "nhật ký kiểm toán"],
  ["problems", 380, 394, "ngân hàng đề"],
];
const ERD_RIGHT = ["reschedule_requests", "recording_parts", "answers", "transcript_lines",
  "participants", "session_scorecards", "session_notes", "segments"];

function ErdBox({ name, x, y, w = ERD_W, h = ERD_H, sub, hub }: { name: string; x: number; y: number; w?: number; h?: number; sub?: string; hub?: boolean }) {
  return (
    <g className={"ent" + (hub ? " hub" : "")}>
      <rect x={x} y={y} width={w} height={h} rx={9} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} className="n">{name}</text>
      {sub ? <text x={x + w / 2} y={y + h / 2 + 12} className="s">{sub}</text> : null}
    </g>
  );
}

function Erd() {
  const ry = (i: number) => 8 + i * 54;
  return (
    <svg viewBox="0 0 840 440" className="erd-svg" role="img" aria-label="Mô hình thực thể liên kết của cơ sở dữ liệu voxhire">
      <g className="fk">
        <path d="M160 220 H190" /><path d="M265 201 V128" /><path d="M340 220 H380" />
        <path d="M530 220 H570 V27" /><path d="M570 220 V397" />
        {ERD_RIGHT.map((n, i) => <path key={n} d={`M570 ${i === 7 ? 397 : ry(i) + 19} H${RX}`} />)}
      </g>
      <g className="lg">
        <path d="M265 239 V312" /><path d="M530 413 H610" />
        <path d="M780 249 H800 V297 H780" /><path d="M780 237 H825 V345 H780" /><path d="M780 405 H800 V357 H780" />
      </g>
      <text x={360} y={212} className="card">1 – 3</text>
      {ERD_LEFT.map(([n, x, y, sub]) => <ErdBox key={n} name={n} x={x} y={y} sub={sub} />)}
      <ErdBox name="sessions" x={380} y={190} h={60} sub="vòng phỏng vấn" hub />
      {ERD_RIGHT.map((n, i) => <ErdBox key={n} name={n} x={RX} y={ry(i)} w={RW} />)}
    </svg>
  );
}

function Database() {
  const orch: [string, string][] = [
    ["Buổi AI", "open_sessions, finished_sessions, event_replies"],
    ["Webhook", "webhook_outbox, webhook_dead"],
    ["Chấm điểm", "grading_jobs (hàng đợi có lease)"],
    ["LangGraph", "checkpoints, checkpoint_blobs, checkpoint_writes"],
  ];
  return (
    <Page>
      <Head title="Cơ sở dữ liệu" section="KIẾN TRÚC" lead="Hai CSDL PostgreSQL 16: voxhire cho nghiệp vụ, orchestrator cho trạng thái của buổi AI." />
      <Body>
        <Row grow>
          <article className="gn-glass gn-pad card erd" style={{ flex: 2.5 }}>
            <div className="erd-head"><span className="gn-eyebrow">CSDL VOXHIRE · 16 BẢNG</span>
              <span className="erd-key"><i className="k-fk" />khóa ngoại (1 – n)<i className="k-lg" />liên kết logic</span></div>
            <Erd />
          </article>
          <Card at={1} icon="volume" eyebrow="CSDL ORCHESTRATOR" title="Trạng thái buổi AI" style={{ flex: 1 }}>
            <ul className="list sm">
              {orch.map(([a, b]) => <li key={a}><b>{a}</b>: {b}</li>)}
            </ul>
          </Card>
        </Row>
        <Band>CSDL orchestrator chỉ liên kết logic qua mã buổi; dữ liệu tự xóa sau 30 ngày.</Band>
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
    ["Hạ tầng", "Docker Compose, nginx, LiveKit Cloud (WebRTC)"],
    ["Kiểm thử", "pytest, node --test, jiwer (đo WER)"],
  ];
  const models: [string, ReactNode][] = [
    ["LLM", <><b>gemma-4-31b-it</b> qua OpenRouter cho mọi tác tử; minimax-m3 dự phòng</>],
    ["STT", <>Groq <b>whisper-large-v3</b> (Việt), <b>whisper-large-v3-turbo</b> (Anh)</>],
    ["TTS", <><b>Kokoro</b> 82M (Anh); <b>VieNeu-TTS</b>, gTTS dự phòng (Việt)</>],
    ["Lượt nói", <><b>Silero VAD</b>; turn detector đa ngôn ngữ của LiveKit (Anh)</>],
    ["Gian lận (trình duyệt)", <>MediaPipe <b>Face Landmarker</b>: hướng đầu, mắt, số khuôn mặt</>],
    ["Gian lận (máy chủ)", <>Face Landmarker, <b>BlazeFace</b> (đếm mặt), <b>EfficientDet-Lite2</b> (điện thoại)</>],
  ];
  return (
    <Page>
      <Head title="Công nghệ và mô hình sử dụng" section="KIẾN TRÚC" lead="Mô hình dùng qua API hoặc chạy trên CPU, nên máy chủ không cần GPU." />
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
        <In at={2} className="gn-mint gn-band"><i className="dot" /><p className="txt">Giám sát gian lận không dùng LLM: mô hình thị giác đánh dấu mốc, HR là người kết luận.</p></In>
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
            label="Sơ đồ 3D: giọng ứng viên qua LiveKit tới worker; worker gọi Whisper large-v3 trên Groq, gửi văn bản cho Orchestrator; LiveInterview sinh câu bằng LLM với prompt tiếng Việt và Guard; Orchestrator trả câu cho worker đọc bằng TTS." />
          <Steps label="TỪNG BƯỚC" items={[
            { t: "Nghe", d: "Âm thanh từ micro đi qua LiveKit tới worker; Silero VAD tách những đoạn có tiếng nói." },
            { t: "Nhận dạng", d: <>Groq <code>whisper-large-v3</code> chuyển giọng nói thành văn bản; song song, cả lượt được nhận dạng lại với từ vựng lấy từ JD và CV, nhờ đó thuật ngữ IT đúng từ 50,8% lên 83,3% (50 câu giọng thật).</> },
            { t: "Chốt lượt", d: "Bộ đoán hết lượt của LiveKit chưa hỗ trợ tiếng Việt, nên worker chốt lượt khi ứng viên im lặng 1,5 giây. Mặc định ứng viên không ngắt lời AI." },
            { t: "Gửi Orchestrator", d: <>Văn bản qua lớp ASR fix, thay những từ nghe gần âm, rồi thành sự kiện <code>candidate_spoke</code> đi vào máy trạng thái; Orchestrator giao lượt cho LiveInterview.</> },
            { t: "Sinh câu và kiểm duyệt", d: "LiveInterview nhận diện ý định (“em không biết”, xin gợi ý…) rồi chọn câu soạn sẵn hay sinh câu mới; LLM gemma-4-31b-it viết câu hỏi, Guard chặn câu lỗi, sinh lại một lần, vẫn bị chặn thì dùng câu an toàn." },
            { t: "Nói", d: <>Lệnh <code>say</code> về worker để đọc thành tiếng: VieNeu-TTS trên máy phát triển, gTTS trên máy chủ; đọc xong worker báo <code>agent_spoke</code> để tính thời gian im lặng từ lúc ứng viên nghe hết câu.</> },
          ]} />
        </Row>
        <Band>Chờ AI trả lời khoảng 3,5 giây (máy phát triển) đến 3,9 giây (máy chủ). Buổi tiếng Anh dùng chung luồng này, chỉ đổi STT, chốt lượt, prompt, Guard và TTS.</Band>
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
                <div className="gn-eyebrow">MÁY TRẠNG THÁI · CHẠY BẰNG MÃ</div>
                <h3 className="gn-card-title">Orchestrator</h3>
                <p className="gn-card-body sm">Giữ thời gian, thứ tự câu hỏi và trạng thái buổi; LLM không quyết định.</p>
              </div>
            </In>
            <div className="ag-row">
              {agent(2, "notebook", "TRƯỚC BUỔI", "Kế hoạch", "Đọc CV đối chiếu JD, gợi ý câu hỏi cho HR.", ["LLM"])}
              {agent(2, "inference", "TRONG BUỔI", "Phỏng vấn", "Hỏi thêm, kiểm duyệt bằng Guard, nghe và nói.", ["LLM", "STT", "TTS"])}
              {agent(2, "chart", "SAU BUỔI", "Chấm điểm", "Chấm 5 tiêu chí; mã kiểm trích dẫn và tính điểm.", ["LLM", "mã kiểm"])}
            </div>
          </div>
          <div className="ag-side">
            {agent(3, "code", "VÒNG 1", "Bài lập trình", "Kho 30 bài đã kiểm định, chấm bằng test ẩn.", ["không dùng LLM"])}
            {agent(3, "shield", "CẢ 3 VÒNG", "Giám sát", "Đánh dấu đoạn đáng xem lại, không tự xử lý.", ["thị giác máy tính"])}
          </div>
        </div>
        <In at={3} className="gn-mint gn-band"><i className="dot" /><p className="txt">Việc cần đúng tuyệt đối do mã giữ; LLM chỉ làm việc cần ngôn ngữ.</p></In>
      </Body>
    </Page>
  );
}

/* ─── 7. Đầu ra ─────────────────────────────────────────── */

function Output() {
  return (
    <Page>
      <Head title="Đầu ra: báo cáo cho HR" section="KẾT QUẢ" lead="LLM chấm và viết nhận xét; điểm tổng, ngưỡng đạt và trích dẫn đều do mã kiểm tra lại." />
      <Body>
        <Row grow>
          <Card icon="chart" eyebrow="SAU KHI BUỔI KẾT THÚC" title="Từ transcript đến báo cáo" style={{ flex: 1.1 }}>
            <ol className="list sm">
              <li><b>Đóng gói bằng chứng</b>: transcript có mốc thời gian, câu hỏi, câu hỏi thêm; bỏ họ tên, email, số điện thoại.</li>
              <li><b>Inspector chấm</b> (LLM, nhiệt độ 0): 5 tiêu chí, thang 0–5; trả lời đúng nhưng chung chung tối đa 3 điểm.</li>
              <li><b>Mã kiểm tra lại</b>: chỉ giữ trích dẫn khớp nguyên văn, tính S = Σw·s / Σw; đạt khi S ≥ 3,5 (70/100).</li>
              <li><b>Gửi về backend</b> qua webhook có thứ tự; HR được báo ngay khi báo cáo sẵn sàng.</li>
            </ol>
          </Card>
          <Card at={1} icon="notebook" eyebrow="HR NHẬN ĐƯỢC" title="Nội dung báo cáo" style={{ flex: 1 }}>
            <ul className="list sm">
              <li><b>Báo cáo vòng 2</b>: điểm từng tiêu chí và từng câu, trích dẫn nguyên văn mở đúng đoạn ghi hình, câu hỏi thêm, ý còn thiếu.</li>
              <li><b>Điểm mạnh</b> (tiêu chí từ 4 điểm) và <b>điểm cần lưu ý</b> (từ 2 điểm trở xuống).</li>
              <li><b>Mốc giám sát gian lận</b> kèm ảnh chụp để HR xác nhận hoặc bỏ qua.</li>
              <li><b>Báo cáo cuối</b>: tóm tắt 3 vòng, đề xuất, quyết định của HR, xuất PDF; luôn có bản Việt và Anh.</li>
            </ul>
          </Card>
        </Row>
        <In at={2} className="gn-mint gn-band"><i className="dot" /><p className="txt">Đề xuất cuối theo luật: trượt vòng nào thì Từ chối, mọi vòng từ 70 điểm thì Tuyển, còn lại Giữ lại. HR quyết định; thư gửi ứng viên không kèm điểm.</p></In>
      </Body>
    </Page>
  );
}

/* ─── 8. Kết ────────────────────────────────────────────── */

function Closing() {
  return (
    <Page theme="forest">
      <Logo dark />
      <div className="close-copy">
        <div className="t-eyebrow">TÓM LẠI</div>
        <h2>AI gợi ý,<br /><span className="gn-grad-text">con người quyết định.</span></h2>
        <p className="sub">VoxHire · Nhóm C40 · PTIT TP. Hồ Chí Minh · 2026</p>
      </div>
      <div className="dcards">
        <In at={1} className="dcard"><b>Ba vòng, một quy trình</b><span>Bài OA chấm bằng test, AI phỏng vấn giọng nói, hội đồng phỏng vấn trực tiếp; HR duyệt sau mỗi vòng.</span></In>
        <In at={2} className="dcard"><b>Song ngữ từ thiết kế</b><span>Tiếng Việt và tiếng Anh dùng chung một luồng; STT, chốt lượt, prompt, Guard và TTS đổi theo hồ sơ.</span></In>
        <In at={3} className="dcard"><b>Kết quả kiểm chứng được</b><span>Mã điều khiển luồng và tính điểm; mỗi trích dẫn trong báo cáo đều khớp với transcript và ghi hình.</span></In>
      </div>
      <In at={4} className="next">
        <span className="gn-bar-label">CẢM ƠN</span>
        <div className="gn-step"><div className="t">Xin cảm ơn quý thầy cô và hội đồng đã lắng nghe. Nhóm rất mong nhận được câu hỏi và góp ý.</div></div>
      </In>
    </Page>
  );
}

export default function Slides() {
  return (
    <Deck title="VoxHire — Nền tảng phỏng vấn tuyển dụng tự động" brand={BRAND}>
      <Slide><Cover /></Slide>
      <Slide steps={1}><Survey /></Slide>
      <Slide steps={4}><Rounds /></Slide>
      <Slide steps={5}><Architecture /></Slide>
      <Slide steps={1}><Database /></Slide>
      <Slide steps={2}><Tech /></Slide>
      <Slide steps={6}><VietnameseTurn /></Slide>
      <Slide steps={3}><Agents /></Slide>
      <Slide steps={2}><Output /></Slide>
      <Slide steps={4}><Closing /></Slide>
    </Deck>
  );
}
