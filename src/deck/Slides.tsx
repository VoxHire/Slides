import type { CSSProperties, ReactNode } from "react";
import { Band, Body, Caption, Deck, Head, In, Logo, Page, Row, Scene3D, Slide, Steps, Tile } from "../kit";
import type { IconName } from "../kit";
import "./deck.css";
import { BRAND } from "./brand";
import { SCENES } from "./scenes";
import repSummary from "./assets/shots/rep-summary.jpg";
import repP2 from "./assets/shots/rep-phase2.jpg";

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

function Shot({ src, cap, className, at }: { src: string; cap: ReactNode; className?: string; at: number }) {
  return (
    <In at={at} as="figure" className={"shot " + (className ?? "")}>
      <div className="img"><img src={src} alt="" /></div>
      <figcaption>{cap}</figcaption>
    </In>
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
            { t: "Lõi nghiệp vụ", d: <>Backend FastAPI giữ mọi trạng thái và quyền truy cập: 87 endpoint, 16 bảng PostgreSQL; <code>code-runner</code> chạy mã ứng viên, không có Internet.</> },
            { t: "Tầng AI", d: <>Orchestrator điều khiển buổi sàng lọc, worker lo việc nghe và nói, <code>ai-services</code> là cầu nối REST. Kết quả gửi về backend qua webhook.</> },
            { t: "Dịch vụ bên ngoài", d: "Tầng AI gọi LLM qua OpenRouter và STT qua Groq; LiveKit Cloud chuyển âm thanh, hình ảnh. Máy chủ không cần GPU." },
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

/* ─── 5. Đầu vào tiếng Anh ──────────────────────────────── */

function English() {
  const rows: [string, string, ReactNode][] = [
    ["Ngôn ngữ buổi", "HR chọn tiếng Việt", <>HR chọn <b>tiếng Anh</b>: thư mời, trang ứng viên, lời thoại AI</>],
    ["Nhận dạng giọng nói", "Groq whisper-large-v3", <><b>whisper-large-v3-turbo</b> (nhanh hơn khoảng 8 lần)</>],
    ["Xác định hết lượt", "Im lặng 1,5 giây", <><b>Turn detector</b> của LiveKit đoán ứng viên đã nói xong</>],
    ["Sửa thuật ngữ IT", "Có (ASR fix)", <>Không dùng</>],
    ["Orchestrator", "Prompt, câu soạn sẵn tiếng Việt", <><b>Prompt, câu soạn sẵn, nhận diện ý định</b> tiếng Anh</>],
    ["Guard kiểm duyệt", "Luật tiếng Việt", <>Luật tiếng Anh, <b>chặn câu lẫn tiếng Việt</b></>],
    ["Đọc câu hỏi (TTS)", "VieNeu-TTS, gTTS dự phòng", <><b>Kokoro</b> (82 triệu tham số, chạy CPU)</>],
  ];
  return (
    <Page>
      <Head title="Đầu vào tiếng Anh: hệ thống thay đổi gì" section="LUỒNG XỬ LÝ" lead="Luồng xử lý giữ nguyên; chỉ những thành phần phụ thuộc ngôn ngữ được đổi theo hồ sơ." />
      <Body>
        <div className="gn-glass gn-pad" style={{ padding: "10px 22px" }}>
          <table className="tbl cmp">
            <thead><tr><th style={{ width: 230 }}>Thành phần</th><th style={{ width: 300 }}>Buổi tiếng Việt</th><th className="vx">Buổi tiếng Anh</th></tr></thead>
            <tbody>{rows.map(([a, b, c]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td><td className="vx">{c}</td></tr>)}</tbody>
          </table>
        </div>
        <In at={1} className="gn-mint gn-band"><i className="dot" /><p className="txt">Mọi thành phần đọc ngôn ngữ từ hồ sơ chứ không tự đoán, nên ứng viên chen vài từ tiếng Việt cũng không làm buổi đổi ngôn ngữ giữa chừng.</p></In>
      </Body>
    </Page>
  );
}

function EnglishTurn() {
  return (
    <Page>
      <Head title="Một lượt hỏi đáp bằng tiếng Anh" section="LUỒNG XỬ LÝ" lead="Worker chỉ nghe và nói, không gọi LLM; AI nói gì và khi nào là do Orchestrator quyết định." />
      <Body>
        <Row grow>
          <Scene3D def={SCENES.turnEn} style={{ flex: 1, height: "100%" }}
            label="Sơ đồ 3D: giọng ứng viên qua LiveKit tới worker; worker gọi Whisper turbo trên Groq, gửi văn bản cho Orchestrator; LiveInterview sinh câu bằng LLM với prompt tiếng Anh và Guard; Orchestrator trả câu cho worker đọc bằng Kokoro." />
          <Steps label="TỪNG BƯỚC" items={[
            { t: "Nghe", d: "Âm thanh từ micro đi qua LiveKit tới worker; Silero VAD tách những đoạn có tiếng nói." },
            { t: "Nhận dạng", d: <>Groq <code>whisper-large-v3-turbo</code> chuyển giọng nói thành văn bản; song song, cả lượt được nhận dạng lại với từ vựng lấy từ JD và CV.</> },
            { t: "Chốt lượt", d: "Turn detector đọc câu vừa nhận dạng; khi ứng viên đã nói trọn ý, worker chốt lượt. Ứng viên không thể ngắt lời AI." },
            { t: "Gửi Orchestrator", d: <>Sự kiện <code>candidate_spoke</code> vào máy trạng thái; Orchestrator nhận diện ý định (“I don't know”, xin gợi ý…) rồi chọn câu soạn sẵn hay sinh câu mới.</> },
            { t: "Sinh câu và kiểm duyệt", d: "LiveInterview dùng prompt tiếng Anh, LLM gemma-4-31b-it viết câu hỏi; Guard chặn câu lỗi hoặc lẫn tiếng Việt, bị chặn thì dùng câu an toàn." },
            { t: "Nói", d: <>Lệnh <code>say</code> về worker để Kokoro đọc; đọc xong worker báo <code>agent_spoke</code> để tính thời gian im lặng từ lúc ứng viên nghe hết câu.</> },
          ]} />
        </Row>
        <Band>Lặp lại tới khi hết câu hỏi hoặc hết 30 phút; Orchestrator gửi lệnh end, worker rời phòng.</Band>
      </Body>
    </Page>
  );
}

/* ─── 6. Đầu ra ─────────────────────────────────────────── */

function Output() {
  return (
    <Page>
      <Head title="Đầu ra: báo cáo cho HR" section="KẾT QUẢ" lead="LLM chấm và viết nhận xét; điểm tổng, ngưỡng đạt và trích dẫn đều do mã kiểm tra lại." />
      <Body>
        <div className="shots" style={{ gridTemplateColumns: "1fr 1.15fr" }}>
          <Card icon="chart" eyebrow="SAU KHI BUỔI KẾT THÚC" title="Từ transcript đến báo cáo" style={{ gridRow: "1 / 3" }}>
            <ol className="list sm">
              <li><b>Đóng gói bằng chứng</b>: transcript có mốc thời gian, câu hỏi, câu hỏi thêm; bỏ họ tên, email, số điện thoại.</li>
              <li><b>Inspector chấm</b> (LLM, nhiệt độ 0): 5 tiêu chí, thang 0–5; trả lời đúng nhưng chung chung tối đa 3 điểm.</li>
              <li><b>Mã kiểm tra lại</b>: chỉ giữ trích dẫn khớp nguyên văn, tính S = Σw·s / Σw; đạt khi S ≥ 3,5 (70/100).</li>
              <li><b>Gửi về backend</b> qua webhook có thứ tự; HR được báo ngay khi báo cáo sẵn sàng.</li>
              <li><b>Báo cáo song ngữ</b> Việt – Anh, kể cả khi buổi diễn ra bằng tiếng Anh.</li>
            </ol>
          </Card>
          <Shot at={1} src={repP2} cap={<><b>Báo cáo vòng 2</b> · điểm từng câu, trích dẫn, câu hỏi thêm, ý còn thiếu</>} />
          <Shot at={1} src={repSummary} cap={<><b>Báo cáo cuối</b> · tóm tắt 3 vòng, đề xuất, xuất PDF</>} />
        </div>
        <In at={2} className="gn-mint gn-band"><i className="dot" /><p className="txt">Đề xuất cuối theo luật: trượt vòng nào thì Từ chối, mọi vòng từ 70 điểm thì Tuyển, còn lại Giữ lại. HR quyết định; thư gửi ứng viên không kèm điểm.</p></In>
      </Body>
    </Page>
  );
}

/* ─── 7. Kết ────────────────────────────────────────────── */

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
      <Slide steps={1}><English /></Slide>
      <Slide steps={6}><EnglishTurn /></Slide>
      <Slide steps={2}><Output /></Slide>
      <Slide steps={4}><Closing /></Slide>
    </Deck>
  );
}
