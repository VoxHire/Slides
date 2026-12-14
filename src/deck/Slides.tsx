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
    ["01", "Tổng quan", ["Bối cảnh và bài toán", "Các giải pháp hiện có", "Mục tiêu và phạm vi"]],
    ["02", "Cơ sở lý thuyết", ["LLM và đầu ra có cấu trúc", "Hệ đa tác tử, máy trạng thái", "Giọng nói, WebRTC, thị giác máy tính"]],
    ["03", "Phân tích yêu cầu", ["Tác nhân và use case", "Quy trình tuyển dụng 3 vòng"]],
    ["04", "Thiết kế hệ thống", ["Kiến trúc và dữ liệu", "Tầng AI: điều phối, phỏng vấn, chấm điểm", "Bài OA, giám sát, bảo mật"]],
    ["05", "Cài đặt và kết quả", ["Công nghệ và triển khai", "Giao diện HR, ứng viên, báo cáo"]],
    ["06", "Đánh giá và kết luận", ["Kiểm thử, chất lượng AI", "Độ trễ, chi phí, giám sát", "Hạn chế và hướng phát triển"]],
  ];
  return (
    <Page>
      <Head title="Nội dung trình bày" section="MỞ ĐẦU" />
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
    ["chart", "Khối lượng lớn", "Mỗi vị trí có hàng trăm hồ sơ; phần lớn thời gian của HR dồn vào vòng sàng lọc."],
    ["notebook", "Đọc CV thủ công", "HR phải đọc từng CV và tự đối chiếu với mô tả công việc."],
    ["tuning", "Khó chấm đồng đều", "Phỏng vấn có cấu trúc dự báo tốt hơn, nhưng khó duy trì khi có nhiều ứng viên."],
    ["layers", "Tổng hợp thủ công", "Chấm bài, viết nhận xét và tổng hợp kết quả từng vòng đều làm bằng tay."],
  ];
  return (
    <Page>
      <Head title="Bối cảnh và bài toán" section="TỔNG QUAN" lead="Vòng sàng lọc hiện vẫn dựa vào sức người, nên chậm và khó giữ chất lượng đồng đều." />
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
          <div className="kpi"><b>39 ngày</b><span>trung vị để tuyển một vị trí không quản lý (SHRM, 2026)</span></div>
          <div className="kpi"><b>~7,4 giây</b><span>để đọc lướt một CV ở lần đầu (Ladders, 2018)</span></div>
        </In>
        <In at={3} className="gn-mint gn-band"><i className="dot" /><p className="txt">Cơ hội: LLM cùng công nghệ nhận dạng và tổng hợp tiếng nói đã đủ tốt để AI phỏng vấn ứng viên đúng giờ hẹn. Thách thức: AI có thể bịa, thiên lệch và phản hồi chậm.</p></In>
      </Body>
    </Page>
  );
}

function Survey() {
  const Y = <span className="ok">Có</span>, N = <span className="no">Không</span>, U = <span className="no">Không nêu</span>;
  const rows: [string, ReactNode[], string][] = [
    ["Phỏng vấn AI bằng giọng nói", [Y, Y, N, Y], "Có, tiếng Việt và Anh"],
    ["Bài lập trình chấm tự động", [Y, Y, Y, U], "Có, 4 ngôn ngữ"],
    ["Phỏng vấn trực tiếp với người", [Y, Y, Y, U], "Hội đồng tối đa 4 người"],
    ["Nhiều vòng, HR duyệt từng vòng", [U, U, U, U], "Có, 3 vòng"],
    ["Báo cáo có dẫn chứng", [Y, Y, <span className="ok">Theo tiêu chí</span>, Y], "Trích dẫn được kiểm chứng"],
    ["Hỗ trợ tiếng Việt", [U, U, U, U], "Có"],
    ["Tự triển khai, chủ động chọn mô hình", [N, N, N, N], "Có"],
  ];
  return (
    <Page>
      <Head title="Các giải pháp hiện có" section="TỔNG QUAN" lead="Các sản phẩm AI phỏng vấn đều là dịch vụ đóng và không công bố hỗ trợ tiếng Việt." />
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
        <Band>VoxHire hướng tới phần còn trống: tự triển khai được, phỏng vấn bằng tiếng Việt, cách chấm minh bạch và mọi trích dẫn đều được kiểm chứng.</Band>
      </Body>
    </Page>
  );
}

function Goals() {
  return (
    <Page>
      <Head title="Mục tiêu và phạm vi" section="TỔNG QUAN" lead="Mỗi hồ sơ đi qua ba vòng; AI đảm nhận phần việc lặp lại, còn quyền quyết định luôn thuộc về HR." />
      <Body>
        <Row grow>
          <Card at={1} icon="chart" eyebrow="MỤC TIÊU" title="Cần làm được">
            <ul className="list sm">
              <li>HR nhập <b>CV, JD và yêu cầu riêng</b>; hệ thống tạo 3 vòng, gửi thư mời kèm tệp lịch <span className="mono">.ics</span>.</li>
              <li>AI phân tích CV, gợi ý câu hỏi, <b>phỏng vấn bằng giọng nói</b> và chấm điểm có dẫn chứng.</li>
              <li>Phỏng vấn bằng tiếng Việt, tiếng Anh; xử lý được khi ứng viên im lặng hay rời phòng.</li>
              <li>Chạy ổn định không cần GPU, có dự phòng khi AI lỗi.</li>
            </ul>
          </Card>
          <Card at={2} icon="shield" eyebrow="TRONG PHẠM VI" title="Đồ án thực hiện">
            <ul className="list sm">
              <li>Một tài khoản HR; ứng viên và người phỏng vấn tham gia qua liên kết có token.</li>
              <li>Hội đồng tối đa 4 người; bài lập trình viết bằng Python, JavaScript, Java hoặc C++.</li>
              <li>LLM và STT dùng qua API, TTS chạy trên CPU; triển khai trên một máy chủ.</li>
              <li>Video ghi hình tự xóa sau <b>90 ngày</b>; giám sát gian lận để HR xem lại.</li>
            </ul>
          </Card>
          <Card at={3} icon="layers" eyebrow="NGOÀI PHẠM VI" title="Chưa thực hiện">
            <ul className="list sm">
              <li>Phục vụ nhiều doanh nghiệp, nhiều tài khoản HR; kết nối với hệ thống ATS.</li>
              <li>Huấn luyện hoặc tinh chỉnh mô hình; hạ tầng GPU riêng.</li>
              <li>Dùng LLM sinh đề lập trình cho buổi thi thật.</li>
              <li>Để AI tự kết luận gian lận hoặc tự loại ứng viên.</li>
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
    ["inference", "Đầu ra có cấu trúc", "Gọi LLM qua API ở chế độ streaming để ngắt kịp lời gọi treo; kết quả theo lược đồ sinh từ Pydantic."],
    ["tuning", "Máy trạng thái", "Buổi sàng lọc là máy trạng thái 10 trạng thái; cùng chuỗi sự kiện luôn cho cùng một kết quả."],
    ["app", "Chuỗi xử lý giọng nói", "STT → LLM → TTS giữ lại văn bản, nhờ đó duyệt được câu hỏi trước khi phát và có transcript để chấm."],
    ["globe", "WebRTC và LiveKit", "SFU chỉ chuyển tiếp, mỗi người gửi một luồng; âm thanh, hình ảnh đi thẳng giữa trình duyệt và LiveKit."],
    ["chart", "LLM làm giám khảo", "Chấm theo thang có mô tả từng mức, nhiệt độ 0; kiểm tra thiên lệch bằng cách đổi tên, giới tính, vùng miền."],
    ["shield", "Thị giác máy tính", "Face Landmarker ước lượng hướng đầu và mắt, BlazeFace đếm khuôn mặt, EfficientDet-Lite tìm điện thoại."],
  ];
  return (
    <Page>
      <Head title="Cơ sở lý thuyết" section="CHƯƠNG 2" lead="Sáu nhóm kiến thức nền làm cơ sở cho các quyết định thiết kế của VoxHire." />
      <Body>
        <div className="grid3">
          {items.map(([ic, t, d], i) => (
            <In key={t} at={i < 3 ? 1 : 2} as="article" className="gn-glass gn-pad card">
              <div className="card-head"><Tile icon={ic} /><h3 className="gn-card-title">{t}</h3></div>
              <p className="gn-card-body sm">{d}</p>
            </In>
          ))}
        </div>
        <In at={3} className="gn-mint gn-band"><i className="dot" /><p className="txt">Kết hợp máy trạng thái với LLM vì thời gian cần chính xác đến từng giây và luồng phải kiểm thử được: mã điều khiển luồng, LLM chỉ lo phần ngôn ngữ.</p></In>
      </Body>
    </Page>
  );
}

/* ─── 3. Phân tích ──────────────────────────────────────── */

function Requirements() {
  return (
    <Page>
      <Head title="Phân tích yêu cầu" section="CHƯƠNG 3" lead="6 tác nhân, 38 use case trong 12 gói; 5 use case cốt lõi được đặc tả chi tiết." />
      <Body>
        <div className="gn-glass kpis" style={{ flex: "none" }}>
          <div className="kpi"><b>6</b><span>tác nhân</span></div>
          <div className="kpi"><b>38</b><span>use case trong 12 gói</span></div>
          <div className="kpi"><b>54</b><span>yêu cầu chức năng</span></div>
          <div className="kpi"><b>15</b><span>yêu cầu phi chức năng</span></div>
        </div>
        <Row grow>
          <Card at={1} icon="app" eyebrow="TÁC NHÂN" title="Ai sử dụng hệ thống">
            <ul className="list sm">
              <li><b>HR</b>: người dùng duy nhất có tài khoản.</li>
              <li><b>Ứng viên</b>, <b>người phỏng vấn</b>: vào bằng liên kết có token.</li>
              <li><b>AI phỏng vấn</b>: Orchestrator, worker giọng nói, bộ chấm.</li>
              <li><b>Tác vụ nền</b> (mỗi 30 giây) và <b>dịch vụ gửi thư</b>.</li>
            </ul>
          </Card>
          <Card at={2} icon="notebook" eyebrow="USE CASE CỐT LÕI" title="Năm luồng chính">
            <ul className="list sm">
              <li>UC04 Tạo hồ sơ ứng viên</li>
              <li>UC13 Gửi lời mời tham gia vòng</li>
              <li>UC21 Làm bài OA</li>
              <li>UC24 Sàng lọc bằng AI giọng nói</li>
              <li>UC31 Đánh giá vòng</li>
            </ul>
          </Card>
          <Card at={3} icon="shield" eyebrow="PHI CHỨC NĂNG" title="Ràng buộc chính">
            <ul className="list sm">
              <li>Token theo vai trò: HR 7 ngày, ứng viên 45 ngày, người phỏng vấn 2 ngày.</li>
              <li>Mỗi test tối đa 2.000 ms, 256 MB; mã nguồn tối đa 64 KB.</li>
              <li>Video xóa sau 90 ngày; giao diện song ngữ Việt – Anh.</li>
              <li>Câu hỏi phụ quá 6 giây thì dùng câu dự phòng.</li>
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
      <Head title="Quy trình tuyển dụng 3 vòng" section="NGHIỆP VỤ" lead="Khi lưu hồ sơ, hệ thống tạo sẵn ba vòng; vòng sau chỉ mở khi HR đánh giá Đạt ở vòng trước." />
      <Body>
        <div className="rounds">
          <In at={1} as="article" className="gn-glass round">
            <span className="tag">VÒNG 1 · OA</span>
            <h3>Bài đánh giá trực tuyến</h3>
            <span className="who">Ứng viên tự làm, hệ thống chấm tự động</span>
            <ul className="list sm">
              <li>60 phút gồm 15 phút trắc nghiệm và 45 phút lập trình, trọng số 40/60.</li>
              <li>Bài lập trình viết bằng Python, JavaScript, Java hoặc C++, chạy trong sandbox.</li>
              <li>Đồng hồ do máy chủ giữ; hết giờ hệ thống tự nộp bài.</li>
            </ul>
          </In>
          <In at={2} as="article" className="gn-glass round ai">
            <span className="tag">VÒNG 2 · AI</span>
            <h3>Phỏng vấn sàng lọc</h3>
            <span className="who">AI phỏng vấn bằng giọng nói (hoặc do người dẫn)</span>
            <ul className="list sm">
              <li>30 phút với bộ câu hỏi HR đã duyệt; AI hỏi thêm tối đa 3 câu.</li>
              <li>HR có thể nghe ẩn và gửi thêm tối đa 5 câu để AI đọc nguyên văn.</li>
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
        <In at={4} className="gn-mint gn-band"><i className="dot" /><p className="txt">Sau mỗi vòng, HR chọn Đạt, Không đạt hoặc Giữ lại; cuối cùng chốt Tuyển hoặc Từ chối. Thư kết quả gửi ứng viên không kèm điểm số hay nội dung do AI viết.</p></In>
      </Body>
    </Page>
  );
}

/* ─── 4. Thiết kế ───────────────────────────────────────── */

function Architecture() {
  return (
    <Page>
      <Head title="Kiến trúc tổng thể" section="THIẾT KẾ" lead="Năm dịch vụ lõi đã đủ chạy trọn quy trình; phần AI là lớp bổ sung, tắt đi hệ thống vẫn hoạt động." />
      <Body>
        <Scene3D def={SCENES.arch} flows={["all", "all", "ans", "syn", "syn", "ans"]} style={{ height: 372 }}
          label="Sơ đồ 3D: HR, ứng viên, người phỏng vấn vào qua frontend; backend nối PostgreSQL, code-runner, SMTP và LiveKit; tầng AI gồm orchestrator, interview-agent, ai-services, TTS, gọi LLM qua OpenRouter và STT qua Groq." />
        <div className="cap-row">
          <Caption items={[
            { t: "Toàn cảnh", d: "Mã nguồn nằm chung một repo, mỗi dịch vụ chạy trong một container; máy phát triển và máy chủ dùng chung một tệp docker-compose.yml." },
            { t: "Một điểm truy cập", d: <>Người dùng chỉ làm việc với <code>frontend</code>: nginx trả giao diện và chuyển các yêu cầu <code>/api</code> sang backend, nên không phát sinh vấn đề CORS.</> },
            { t: "Lõi nghiệp vụ", d: <>Backend FastAPI gồm 4 tầng, 87 endpoint, 16 bảng. Hàng đợi lưu ngay trong PostgreSQL nên không cần Kafka hay Redis; <code>code-runner</code> không có Internet.</> },
            { t: "Tầng AI", d: <>Orchestrator điều khiển buổi sàng lọc, worker lo việc nghe và nói, <code>ai-services</code> là cầu nối REST. Mỗi kênh gọi có một <code>X-Service-Key</code> riêng; kết quả gửi về backend qua webhook.</> },
            { t: "Dịch vụ bên ngoài", d: "LiveKit Cloud cho phòng gọi WebRTC (âm thanh, hình ảnh đi thẳng giữa trình duyệt và LiveKit), LLM qua OpenRouter, STT qua Groq. Máy chủ không cần GPU." },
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

function Data() {
  return (
    <Page>
      <Head title="Backend, frontend và dữ liệu" section="THIẾT KẾ" lead="Backend là chốt kiểm tra cuối mọi quyền và trạng thái; tầng AI có cơ sở dữ liệu riêng." />
      <Body>
        <Row grow>
          <Card at={1} icon="layers" eyebrow="BACKEND · FASTAPI" title="Kiến trúc 4 tầng">
            <ul className="list sm">
              <li><span className="mono">routes/</span> chia theo đối tượng sử dụng: <span className="mono">hr</span>, <span className="mono">candidate</span>, <span className="mono">room</span>.</li>
              <li>Tầng nghiệp vụ → <span className="mono">entities/</span> (16 bảng) → <span className="mono">db.py</span>.</li>
              <li>Khóa bản ghi theo thứ tự cố định để tránh deadlock.</li>
              <li>Chỉ gọi dịch vụ ngoài sau khi commit; tác vụ nền quét mỗi 30 giây.</li>
              <li>Cập nhật trạng thái cho HR theo thời gian thực bằng SSE.</li>
            </ul>
          </Card>
          <Card at={2} icon="notebook" eyebrow="FRONTEND · REACT 19" title="Một ứng dụng, ba vai trò">
            <ul className="list sm">
              <li>Mã chia theo vai trò <span className="mono">hr/</span>, <span className="mono">candidate/</span>, <span className="mono">interviewer/</span>; trang nào cần mới tải.</li>
              <li>Trình soạn thảo Monaco cho bài lập trình.</li>
              <li>Sổ tay vòng 3 đồng bộ bằng Yjs qua kênh dữ liệu của LiveKit.</li>
              <li>Tự xây dựng phần đa ngôn ngữ, dịch cả 127 mã lỗi.</li>
            </ul>
          </Card>
          <Card at={3} icon="volume" eyebrow="POSTGRESQL 16" title="Hai cơ sở dữ liệu">
            <ul className="list sm">
              <li><span className="mono">voxhire</span>: 16 bảng, xoay quanh <span className="mono">cases</span> (hồ sơ) và <span className="mono">sessions</span> (mỗi hồ sơ đúng 3 vòng).</li>
              <li><span className="mono">orchestrator</span>: checkpoint LangGraph, hàng đợi webhook và hàng đợi chấm.</li>
              <li>Bằng chứng (transcript, ghi hình, phiếu chấm) không bị xóa theo hồ sơ.</li>
              <li>Mỗi vòng có 7 trạng thái, từ <span className="mono">draft</span> đến <span className="mono">done</span>.</li>
            </ul>
          </Card>
        </Row>
      </Body>
    </Page>
  );
}

function Agents() {
  const rows: [string, string, string][] = [
    ["Planning Agent", "Phân tích CV theo JD, gợi ý 3 câu kỹ thuật và 2 câu hành vi", "HR duyệt câu hỏi; trích dẫn CV bịa bị loại"],
    ["Interview Agent", "Orchestrator, LiveInterview (hỏi thêm), worker LiveKit (nghe, nói)", "Khi nào hỏi, hỏi câu nào, khi nào kết thúc"],
    ["Code Assignment Agent", "Kho 30 bài đã kiểm định, code-runner, bộ chấm OA", "Không dùng LLM sinh đề; điểm dựa hoàn toàn vào test"],
    ["Inspector Agent", "Chấm sau buổi trên gói bằng chứng, theo 5 tiêu chí", "Điểm tổng, kết luận, kiểm tra trích dẫn"],
    ["Bổ sung: Guard, ASR fix", "Guard duyệt câu trước khi phát; ASR fix sửa thuật ngữ nghe sai", "Luật cố định chạy trước, LLM sau"],
  ];
  return (
    <Page>
      <Head title="Từ 4 tác tử đến hệ đa tác tử thực tế" section="TẦNG AI" lead="Khi đưa vào thực tế, mỗi vai trò được tách làm hai: phần giao cho LLM và phần do mã kiểm soát." />
      <Body>
        <div className="gn-glass gn-pad" style={{ padding: "12px 22px" }}>
          <table className="tbl">
            <thead><tr><th style={{ width: 220 }}>Vai trò ban đầu</th><th>Cách hiện thực</th><th style={{ width: 330 }}>Phần do mã kiểm soát</th></tr></thead>
            <tbody>{rows.map(([a, b, c]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td><td>{c}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="gn-glass portal-bar">
          <span className="gn-eyebrow">MÔ HÌNH</span>
          {["gemma-4-31b-it · mọi tác tử", "minimax-m3 · dự phòng", "whisper-large-v3 · STT", "kokoro · VieNeu · gTTS"].map((c) => <span key={c} className="gn-chip">{c}</span>)}
        </div>
        <Band>LLM không bao giờ trực tiếp quyết định trạng thái nghiệp vụ.</Band>
      </Body>
    </Page>
  );
}

function Orchestrator() {
  return (
    <Page>
      <Head title="Orchestrator: điều phối buổi sàng lọc" section="TẦNG AI" lead="Mọi sự kiện đi qua một hàm chuyển trạng thái thuần, nên kiểm thử trọn một buổi chỉ mất vài giây." />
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
              <span className="lbl">Ngoài ra</span>
              {["disconnected", "awaiting_hr", "failed", "canceled"].map((s) => <span key={s} className="st">{s}</span>)}
            </div>
            <div className="gn-eyebrow" style={{ marginTop: 6 }}>XỬ LÝ MỘT SỰ KIỆN</div>
            <ol className="list sm">
              <li>Kiểm tra khóa dịch vụ và quyền gửi sự kiện.</li>
              <li>Cùng buổi xử lý lần lượt, khác buổi chạy song song.</li>
              <li>Nạp checkpoint LangGraph theo mã buổi.</li>
              <li><span className="mono">transition</span> trả về trạng thái mới và các việc cần làm.</li>
              <li>Gọi tác tử; webhook ghi vào outbox theo thứ tự <span className="mono">seq</span>.</li>
            </ol>
          </article>
          <Card icon="tuning" eyebrow="TIMINGRULES" title="Luật thời gian viết bằng mã" style={{ flex: 1 }}>
            <ul className="list sm">
              <li>Vào sớm tối đa 10 phút; trễ 5 phút chưa vào thì chuyển sang chờ HR.</li>
              <li>Im lặng quá 30 giây sau khi AI nói xong thì AI nhắc.</li>
              <li>Còn 2 phút thì báo; hết giờ giữa câu trả lời vẫn cho nói hết.</li>
              <li>Rời phòng thì dừng đồng hồ; quay lại trong 5 phút, AI hỏi lại câu dở.</li>
              <li>Mất worker 120 giây thì chờ HR; nhắc sau 24, 48, 72 giờ, tự hủy sau 14 ngày.</li>
            </ul>
          </Card>
        </Row>
        <Band>AI không tự loại ứng viên: mọi tình huống bất thường đều chờ HR chọn tiếp tục, đổi lịch, chấm phần đã có hoặc hủy.</Band>
      </Body>
    </Page>
  );
}

function VoiceTurn() {
  return (
    <Page>
      <Head title="Một lượt phỏng vấn bằng giọng nói" section="TẦNG AI" lead="Worker đảm nhận việc nghe và nói; còn AI nói gì thì do Orchestrator quyết định." />
      <Body>
        <Row grow>
          <Scene3D def={SCENES.turn} style={{ flex: 1, height: "100%" }}
            label="Sơ đồ 3D: giọng ứng viên qua LiveKit tới worker; worker gọi STT Groq, gửi văn bản cho Orchestrator; LiveInterview sinh câu bằng LLM và Guard; Orchestrator trả câu cho worker đọc bằng TTS." />
          <Steps label="TỪNG BƯỚC" items={[
            { t: "Nghe", d: "Âm thanh từ micro đi qua LiveKit tới worker; Silero VAD tách đoạn có tiếng nói, bỏ qua tiếng động ngắn hơn 0,25 giây." },
            { t: "Nhận dạng", d: <>Whisper chạy trên Groq: <code>whisper-large-v3</code> cho tiếng Việt, bản turbo cho tiếng Anh. Song song, hệ thống nhận dạng lại với từ vựng lấy từ JD và CV.</> },
            { t: "Chốt lượt", d: "Tiếng Việt: im lặng 1,5 giây thì coi như ứng viên đã nói xong; tiếng Anh dùng bộ phát hiện lượt nói. ASR fix sửa các thuật ngữ IT bị nghe sai." },
            { t: "Gửi Orchestrator", d: <>Sự kiện <code>candidate_spoke</code> được đưa vào máy trạng thái; Orchestrator chọn im lặng, dùng câu soạn sẵn hay sinh câu mới.</> },
            { t: "Sinh câu và kiểm duyệt", d: "LiveInterview chọn hướng hỏi (làm rõ, hỏi sâu, chuyển câu…), LLM viết câu, Guard kiểm duyệt. Bị chặn thì sinh lại một lần, sau đó dùng câu an toàn." },
            { t: "Nói", d: <>Lệnh <code>say</code> về worker để TTS đọc; đọc xong worker báo <code>agent_spoke</code>, nhờ đó thời gian im lặng được tính từ lúc ứng viên nghe hết câu.</> },
          ]} />
        </Row>
        <Band>AI trả lời sau khoảng 3,5 giây (trên máy chủ 3,9 giây); câu soạn sẵn chỉ khoảng 1,8 giây.</Band>
      </Body>
    </Page>
  );
}

function Reliability() {
  return (
    <Page>
      <Head title="Guard và độ tin cậy của AI" section="TẦNG AI" lead="Việc kiểm tra được bằng mã thì không giao cho mô hình; mọi lỗi đều có phương án dự phòng." />
      <Body>
        <Row grow>
          <Card at={1} icon="shield" eyebrow="GUARD 2 LỚP" title="Kiểm duyệt câu hỏi trước khi phát">
            <ul className="list sm">
              <li><b>Luật cố định</b>: tối đa 35 từ, đúng một dấu hỏi, không hỏi đời tư, không lặp, không chứa ký hiệu mã, đúng ngôn ngữ.</li>
              <li><b>LLM ở nhiệt độ 0</b> phân loại theo 10 nhóm lỗi:</li>
            </ul>
            <div className="chips">
              {["F1 Hỏi lặp", "F2 Gán ý chưa nói", "F3 Sai kỹ thuật", "F4 Bỏ qua câu trả lời", "F5 Lộ đáp án", "F6 Hai ý một câu", "F7 Mơ hồ", "F8 Ngoài JD", "F9 Lệch cấp độ", "F10 Xâm phạm đời tư"].map((c) => <span key={c} className="gn-chip">{c}</span>)}
            </div>
          </Card>
          <Card at={2} icon="layers" eyebrow="4 LỚP" title="Bốn lớp bảo vệ">
            <ol className="list sm">
              <li><b>Ràng buộc đầu ra</b>: lược đồ JSON và Pydantic; mỗi lượt tối đa 3 lần gọi, không quá 15 giây.</li>
              <li><b>Kiểm chứng sau khi sinh</b>: trích dẫn phải khớp nguyên văn lời ứng viên.</li>
              <li><b>Tách dữ liệu khỏi chỉ dẫn</b>: CV, JD và lời ứng viên chỉ là dữ liệu; câu thao túng bị gắn cờ.</li>
              <li><b>Dự phòng</b>: mô hình thứ hai, câu an toàn, gTTS, hàng đợi chấm tự thử lại 3 lần.</li>
            </ol>
          </Card>
        </Row>
        <In at={3} className="gn-mint gn-band"><i className="dot" /><p className="txt">Thà nói câu an toàn còn hơn nói sai. Nếu 10% câu sinh ra bị lỗi, Guard giảm số câu lỗi đến ứng viên từ 10,0 xuống 4,3 trên 100 câu.</p></In>
      </Body>
    </Page>
  );
}

function Grading() {
  return (
    <Page>
      <Head title="Chấm điểm và báo cáo" section="TẦNG AI" lead="LLM chấm từng câu và viết nhận xét; điểm tổng, ngưỡng đạt và kết luận đều do mã tính." />
      <Body>
        <Row grow>
          <Card at={1} icon="code" eyebrow="VÒNG 1 · OA" title="Chấm bằng test">
            <div className="formula">S = (40·P<sub>quiz</sub> + 60·P<sub>code</sub>) / 100</div>
            <ul className="list sm">
              <li>P<sub>code</sub> là tỉ lệ test đạt, tính cả test ẩn.</li>
              <li>Nếu sandbox đang bận, bài ở trạng thái chờ chứ không bị tính 0.</li>
            </ul>
          </Card>
          <Card at={2} icon="chart" eyebrow="VÒNG 2 · INSPECTOR" title="Chấm một lần trên toàn bộ transcript" style={{ flex: 1.45 }}>
            <ul className="list sm">
              <li>Gói bằng chứng đã bỏ <b>họ tên, email, số điện thoại</b>; nhiệt độ 0.</li>
              <li>5 tiêu chí, thang 0–5: chiều sâu kỹ thuật, kiến thức chuyên ngành, giải quyết vấn đề, giao tiếp, cộng tác.</li>
              <li>Câu trả lời đúng nhưng chung chung, thuần lý thuyết: <b>tối đa 3 điểm</b>.</li>
              <li>Mã chỉ giữ trích dẫn khớp nguyên văn rồi tính S = Σw·s / Σw; <b>đạt khi S ≥ 3,5 (70/100)</b>.</li>
            </ul>
          </Card>
          <Card at={3} icon="app" eyebrow="VÒNG 3 · HỘI ĐỒNG" title="Phiếu của hội đồng">
            <div className="formula">S = round(20 × r̄)</div>
            <ul className="list sm">
              <li>r̄ là điểm trung bình các phiếu (4 tiêu chí, thang 1–5).</li>
              <li>Báo cáo liệt kê từng trạm và phiếu của từng người.</li>
            </ul>
          </Card>
        </Row>
        <In at={4} className="gn-mint gn-band"><i className="dot" /><p className="txt">Kết quả tổng hợp theo luật: HR đánh trượt vòng nào thì Từ chối, mọi vòng từ 70 điểm trở lên thì Tuyển, còn lại Giữ lại. Đây chỉ là đề xuất; HR quyết định cuối cùng.</p></In>
      </Body>
    </Page>
  );
}

function OA() {
  return (
    <Page>
      <Head title="Bài OA và sandbox chạy mã" section="THIẾT KẾ" lead="Đồng hồ và đáp án đều nằm trên máy chủ; trình duyệt không bao giờ nhận được test ẩn." />
      <Body>
        <Row grow>
          <Card at={1} icon="notebook" eyebrow="QUY TRÌNH LÀM BÀI" title="Từ lúc bắt đầu đến khi nộp">
            <ol className="list sm">
              <li>Khi bắt đầu, hệ thống lưu lại bản đề vào <span className="mono">oa_state</span> và tính hạn nộp theo đồng hồ máy chủ.</li>
              <li>Bài làm được lưu tự động; nút “Chạy test” chỉ chạy test mẫu, tối đa 10 lần mỗi phút.</li>
              <li>Khi nộp, hệ thống chấm trắc nghiệm và toàn bộ test, kể cả test ẩn.</li>
              <li>Hết giờ thì tự nộp; nếu ứng viên đóng trình duyệt, tác vụ nền nộp thay sau 30 giây.</li>
            </ol>
          </Card>
          <Card at={2} icon="shield" eyebrow="SANDBOX NHIỀU LỚP" title="code-runner">
            <ul className="list sm">
              <li>Chạy trong mạng nội bộ, không có Internet, không có biến bí mật, bỏ mọi đặc quyền (<span className="mono">cap_drop: ALL</span>).</li>
              <li>Chạy dưới tài khoản <span className="mono">runner</span>, giới hạn CPU, bộ nhớ và số tiến trình.</li>
              <li>Mỗi test tối đa 2.000 ms, 256 MB; mã nguồn tối đa 64 KB.</li>
              <li><b>Chỉ chạy mã, không biết đáp án</b>: backend tự so sánh kết quả.</li>
            </ul>
          </Card>
        </Row>
        <In at={3} className="gn-glass kpis" style={{ flex: "none" }}>
          <div className="kpi"><b>30/30</b><span>bài trong kho đề đạt kiểm định</span></div>
          <div className="kpi"><b>4</b><span>ngôn ngữ lập trình được hỗ trợ</span></div>
          <div className="kpi"><b>8 · 30 · 5</b><span>bài lập trình · câu trắc nghiệm · bộ câu hỏi</span></div>
        </In>
      </Body>
    </Page>
  );
}

function Proctoring() {
  return (
    <Page>
      <Head title="Giám sát gian lận hai lớp" section="THIẾT KẾ" lead="Hệ thống chỉ đánh dấu những đoạn cần xem lại kèm bằng chứng; HR là người kết luận." />
      <Body>
        <Row grow>
          <Card at={1} icon="globe" eyebrow="LỚP 1 · TRÌNH DUYỆT" title="Phát hiện tức thời">
            <ul className="list sm">
              <li>Face Landmarker, khoảng 4 khung hình mỗi giây.</li>
              <li>Nhìn ra ngoài: đầu lệch quá 12° ngang, 22° dọc hoặc mắt lệch quá 0,25, kéo dài 4 giây.</li>
              <li>Nhiều khuôn mặt, chuyển tab, màn hình phụ, dán quá 200 ký tự.</li>
              <li>Mỗi mốc kèm tối đa 7 ảnh chụp.</li>
            </ul>
          </Card>
          <Card at={2} icon="gpu" eyebrow="LỚP 2 · MÁY CHỦ" title="Hậu kiểm trên video">
            <ul className="list sm">
              <li>Sau mỗi vòng, đọc video 4 khung hình mỗi giây trên CPU.</li>
              <li>BlazeFace đếm khuôn mặt, EfficientDet-Lite2 tìm điện thoại.</li>
              <li>Xác nhận hoặc bác bỏ mốc từ trình duyệt, loại mốc trùng.</li>
              <li>Video 30 phút xử lý trong khoảng 264 giây, không tốn phí API.</li>
            </ul>
          </Card>
          <Card at={3} icon="chart" eyebrow="MỨC RỦI RO" title="7 luật cố định">
            <ul className="list sm">
              <li>Xếp mức thấp, vừa, cao hoặc chưa đủ dữ liệu; không dùng LLM.</li>
              <li>Không làm thay đổi điểm của bộ chấm.</li>
              <li>Mức cao ở vòng 1, 3 được báo ngay cho HR.</li>
              <li>HR xác nhận hoặc bỏ qua từng mốc.</li>
            </ul>
          </Card>
        </Row>
        <In at={4} className="gn-mint gn-band"><i className="dot" /><p className="txt">Áp dụng cho cả 3 vòng khi ứng viên đã đồng ý. Hệ thống không nhắc nhở, không dừng buổi và không trừ điểm ứng viên.</p></In>
      </Body>
    </Page>
  );
}

function Security() {
  const items: [IconName, string, ReactNode][] = [
    ["key", "Token theo vai trò", <>JWT có thời hạn: HR 7 ngày, ứng viên 45 ngày, người phỏng vấn 2 ngày. Khi HR đổi mật khẩu, mọi token cũ đều mất hiệu lực.</>],
    ["layers", "Thu hồi liên kết", <>Khi mời lại hoặc đổi lịch, <span className="mono">link_version</span> tăng lên; liên kết cũ trả về <span className="mono">410 link_replaced</span>, không cần danh sách đen.</>],
    ["shield", "Mật khẩu và đăng nhập", <>Băm bằng PBKDF2-SHA256 với 200.000 vòng và muối ngẫu nhiên; sai 5 lần trong 15 phút thì bị chặn theo IP và email.</>],
    ["tuning", "Giữa các dịch vụ", <>Mỗi kênh gọi dùng một <span className="mono">X-Service-Key</span> riêng; Orchestrator chỉ nhận loại sự kiện mà khóa đó được phép gửi.</>],
    ["volume", "Dữ liệu cá nhân", <>Video tự xóa sau 90 ngày, dữ liệu Orchestrator sau 30 ngày; gói chấm điểm không chứa tên, email, số điện thoại.</>],
    ["code", "Bảo vệ đáp án", <>Lời giải mẫu và test ẩn không bao giờ gửi xuống trình duyệt; video chỉ HR xem được, qua token riêng cho từng tệp.</>],
  ];
  return (
    <Page>
      <Head title="Bảo mật và phân quyền" section="THIẾT KẾ" lead="Ứng viên, người phỏng vấn không cần tài khoản; mọi quyền gắn với token và thu hồi được." />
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
    ["Tầng AI", "LangGraph (checkpoint trên PostgreSQL), livekit-agents, Pydantic"],
    ["Mô hình", "gemma-4-31b-it (OpenRouter), Whisper (Groq), kokoro, VieNeu, gTTS"],
    ["Giám sát", "MediaPipe Tasks Vision, PyAV"],
    ["Đóng gói", "Docker Compose, nginx, LiveKit Cloud"],
    ["Kiểm thử", "pytest, node --test, jiwer (đo WER)"],
  ];
  return (
    <Page>
      <Head title="Công nghệ và triển khai" section="CHƯƠNG 4" lead="Mọi máy, kể cả máy chủ không có GPU, đều chạy cùng một tệp docker-compose.yml." />
      <Body>
        <Row grow>
          <article className="gn-glass gn-pad card" style={{ flex: 1.25 }}>
            <div className="gn-eyebrow">CÔNG NGHỆ SỬ DỤNG</div>
            <table className="tbl"><tbody>{stack.map(([a, b]) => <tr key={a}><td style={{ width: 120 }}><b>{a}</b></td><td>{b}</td></tr>)}</tbody></table>
          </article>
          <Card icon="cloud" eyebrow="TRIỂN KHAI" title="Một máy chủ, tự động cập nhật" style={{ flex: 1 }}>
            <ul className="list sm">
              <li>5 dịch vụ lõi luôn chạy; profile <span className="mono">ai</span> bổ sung orchestrator, ai-services, interview-agent và 2 dịch vụ TTS.</li>
              <li>Mọi thay đổi đi qua pull request, được review và chạy CI với 6 nhóm kiểm thử.</li>
              <li>Khi hợp nhất vào <span className="mono">main</span>, máy chủ tự cập nhật lên bản mới.</li>
              <li>Cấu hình và khóa bí mật nằm trong biến môi trường, không đưa vào mã nguồn.</li>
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
      <Head title="Giao diện HR" section="KẾT QUẢ" lead="Toàn bộ thông tin của một ứng viên nằm trên một màn hình; đổi Việt – Anh không cần tải lại trang." />
      <Body>
        <div className="shots">
          <Shot className="big" src={hrCases} cap={<><b>Danh sách ứng viên</b> · tiến độ 3 vòng, việc cần làm, bộ lọc “Cần tôi xử lý”</>} />
          <Shot src={hrNew} cap={<><b>Tạo hồ sơ</b> · nạp JD, CV từ tệp PDF, DOCX, TXT; kiểm tra trùng</>} />
          <Shot src={hrP2} cap={<><b>Thiết lập vòng 2</b> · AI gợi ý câu hỏi, HR duyệt từng câu</>} />
        </div>
      </Body>
    </Page>
  );
}

function UiCand() {
  return (
    <Page>
      <Head title="Giao diện ứng viên" section="KẾT QUẢ" lead="Ứng viên chỉ cần mở liên kết trong thư mời, kiểm tra thiết bị và đồng ý ghi hình là có thể bắt đầu." />
      <Body>
        <div className="shots">
          <Shot className="big" src={candCode} cap={<><b>Bài lập trình</b> · trình soạn thảo Monaco, chọn ngôn ngữ, chạy test mẫu, đồng hồ đếm ngược</>} />
          <Shot src={candLobby} cap={<><b>Phòng chờ</b> · kiểm tra camera, micro, đồng ý ghi hình</>} />
          <Shot src={candScr} cap={<><b>Sàng lọc với AI</b> · AI kiểm tra micro trước khi hỏi</>} />
        </div>
      </Body>
    </Page>
  );
}

function UiReport() {
  return (
    <Page>
      <Head title="Báo cáo đánh giá" section="KẾT QUẢ" lead="Báo cáo từng vòng có điểm, trích dẫn nguyên văn lời ứng viên và liên kết tới đúng đoạn ghi hình." />
      <Body>
        <div className="shots">
          <Shot className="big" src={repP2} cap={<><b>Báo cáo vòng 2</b> · điểm từng câu, trích dẫn đã đối chiếu transcript, câu hỏi thêm, ý còn thiếu</>} />
          <Shot src={repSummary} cap={<><b>Báo cáo cuối</b> · tóm tắt 3 vòng, đề xuất, xuất PDF</>} />
          <Shot src={hrDone} cap={<><b>Hồ sơ hoàn tất</b> · HR chọn Đạt, Không đạt hoặc Giữ lại</>} />
        </div>
      </Body>
    </Page>
  );
}

/* ─── 6. Đánh giá ───────────────────────────────────────── */

function Testing() {
  return (
    <Page>
      <Head title="Kiểm thử" section="ĐÁNH GIÁ" lead="Kiểm thử theo mô hình kim tự tháp, từ unit test đến kịch bản mô phỏng; mọi PR đều qua CI." />
      <Body>
        <div className="gn-glass kpis" style={{ flex: "none" }}>
          <div className="kpi"><b>6.382</b><span>test tầng AI</span></div>
          <div className="kpi"><b>557</b><span>test backend</span></div>
          <div className="kpi"><b>115</b><span>test giao diện</span></div>
          <div className="kpi"><b>28/28</b><span>lượt chạy kịch bản đạt</span></div>
        </div>
        <Row grow>
          <Card at={1} icon="layers" eyebrow="CÁC MỨC KIỂM THỬ" title="Từ unit test đến đầu cuối">
            <ul className="list sm">
              <li>Unit test cho giao diện, backend (SQLite trong bộ nhớ) và tầng AI.</li>
              <li>Kiểm thử tích hợp trên container thật: sandbox, PostgreSQL, kho đề, API.</li>
              <li>Bộ đánh giá chất lượng gọi mô hình thật, chạy riêng ngoài CI.</li>
              <li>Kiểm thử đầu cuối giọng nói làm thủ công: ngày 28/11/2026, một buổi sàng lọc chạy trọn qua backend, Orchestrator và worker.</li>
            </ul>
          </Card>
          <Card at={2} icon="tuning" eyebrow="26 KỊCH BẢN MÔ PHỎNG" title="Tình huống khó, chạy trong vài giây">
            <ul className="list sm">
              <li>Ứng viên vào trễ, vắng mặt, mất mạng rồi vào lại.</li>
              <li>HR không phản hồi trong 24 giờ.</li>
              <li>LLM lỗi nhưng buổi vẫn tiếp tục bằng câu an toàn.</li>
              <li>Guard chặn câu hỏi lộ đáp án hoặc hỏi chuyện đời tư.</li>
            </ul>
          </Card>
        </Row>
      </Body>
    </Page>
  );
}

function AiEval() {
  const nums: [string, string, string][] = [
    ["90,8%", "bộ chấm cho điểm đúng khoảng", "cao hơn 28,1 điểm % so với chấm theo độ dài · 53 buổi"],
    ["91,2%", "phân tích CV chính xác", "cao hơn 12,3 điểm % so với so khớp chuỗi · rẻ hơn ~50 lần"],
    ["10 → 4,3", "câu lỗi đến ứng viên / 100 câu", "nhờ Guard, giả định 10% câu sinh ra bị lỗi"],
    ["3,12", "điểm bài trả lời chép từ ChatGPT", "trước khi sửa là 4,63, ngang ứng viên giỏi"],
    ["0,03–0,10", "chênh lệch điểm khi đổi danh tính", "tên, giới tính, vùng miền · 117 lần chấm"],
    ["62/62", "lần gợi ý câu hỏi hợp lệ", "96,7% bám sát JD và CV, không câu nào trùng"],
    ["13", "mô hình được so sánh", "gemma-4-31b-it có tỉ lệ câu lỗi thấp nhất (10%)"],
    ["10/10", "lần xếp đúng thứ tự giỏi > khá > yếu", "sai số tuyệt đối trung bình 0,33 trên thang 5"],
  ];
  return (
    <Page>
      <Head title="Chất lượng các tác tử AI" section="ĐÁNH GIÁ" lead="Đáp án chốt trước khi chạy, khoảng tin cậy 95% bằng bootstrap, có so với cách không dùng LLM." />
      <Body>
        <div className="nums">
          {nums.map(([b, s, e], i) => (
            <In key={s} at={i < 4 ? 1 : 2} className="gn-glass"><b>{b}</b><span>{s}</span><em>{e}</em></In>
          ))}
        </div>
        <In at={3} className="gn-mint gn-band"><i className="dot" /><p className="txt">Nhờ đo có hệ thống, nhóm phát hiện lỗ hổng “trả lời trôi chảy nhưng chung chung vẫn được điểm cao” và đã sửa lại cách chấm.</p></In>
      </Body>
    </Page>
  );
}

function Latency() {
  const seg: [string, number, string][] = [
    ["Chốt lượt", 1.47, "a"], ["Soạn câu và kiểm duyệt", 1.78, "b"], ["Chuyển tiếp", 0.15, "c"], ["TTS", 0.13, "d"],
  ];
  const total = 3.53;
  return (
    <Page>
      <Head title="Độ trễ, chi phí và tiếng Việt" section="ĐÁNH GIÁ" lead="Hội thoại gần với thời gian thực trên máy chủ không GPU, chi phí dưới 0,3 USD cho mỗi buổi." />
      <Body>
        <Row grow>
          <article className="gn-glass gn-pad card" style={{ flex: 1.3 }}>
            <div className="gn-eyebrow">MỘT LƯỢT CÓ GỌI LLM · TRUNG VỊ (GIÂY)</div>
            <div className="lat">
              {seg.map(([t, s, c]) => <div key={t} className={"seg " + c} style={v({ "--w": (s / total * 100) + "%" })}><b>{s.toLocaleString("vi")}</b></div>)}
            </div>
            <div className="lat-key">{seg.map(([t, , c]) => <span key={t}><i className={"sw " + c} />{t}</span>)}<span className="tot">≈ 3,53 s · máy chủ 3,91 s</span></div>
            <table className="tbl" style={{ marginTop: 10 }}>
              <thead><tr><th>WER tiếng Việt</th><th className="num">FLEURS</th><th className="num">Câu nhiều thuật ngữ IT</th></tr></thead>
              <tbody>
                <tr><td><b>Groq whisper-large-v3 (được chọn)</b></td><td className="num">8,3%</td><td className="num">37,5%</td></tr>
                <tr><td>PhoWhisper-large (GPU)</td><td className="num">8,1%</td><td className="num">43,9%</td></tr>
                <tr><td>faster-whisper large-v3 (GPU)</td><td className="num">8,3%</td><td className="num">38,2%</td></tr>
              </tbody>
            </table>
          </article>
          <div className="card-col" style={{ flex: 1 }}>
            <In at={1} className="gn-glass gn-pad stat"><b>0,05–0,28 USD</b><span>cho một buổi 30 phút; riêng LLM chỉ 0,025–0,040 USD</span></In>
            <In at={2} className="gn-glass gn-pad stat"><b>50,8% → 83,3%</b><span>thuật ngữ được nhận dạng đúng nhờ ASR fix; WER giảm từ 16,4% xuống 13,1% trên giọng thật</span></In>
            <In at={3} className="gn-glass gn-pad stat"><b>68 lượt</b><span>hỏi đáp trung bình trong một buổi 30 phút (13 buổi thử, 213 lượt)</span></In>
          </div>
        </Row>
      </Body>
    </Page>
  );
}

function ProctorEval() {
  const nums: [string, string, string][] = [
    ["70,2%", "lần gian lận có ít nhất một mốc", "KTC 95%: 61,3–80,4%; cao hơn mức ngẫu nhiên"],
    ["38,7%", "lần gian lận có mốc được tính", "sau khi máy chủ xác nhận"],
    ["0/24", "người trung thực bị xếp mức cao", "xét mốc nhìn ra ngoài, sau khi máy chủ kiểm tra"],
    ["0,267 → 0,605", "F1 phát hiện nhìn ra ngoài", "sau khi chọn lại ngưỡng"],
  ];
  return (
    <Page>
      <Head title="Giám sát gian lận: kết quả đo" section="ĐÁNH GIÁ" lead="Đánh giá trên bộ dữ liệu OEP: 24 video thi, 419 phút, 564 lần gian lận đã gán nhãn." />
      <Body>
        <div className="nums">
          {nums.map(([b, s, e]) => (
            <In key={s} at={1} className="gn-glass"><b>{b}</b><span>{s}</span><em>{e}</em></In>
          ))}
        </div>
        <Row>
          <In at={2} as="article" className="gn-glass gn-pad card" style={{ flex: 1 }}>
            <div className="gn-eyebrow">VÌ SAO ƯU TIÊN BẮT ĐỦ</div>
            <p className="gn-card-body sm">Cấu hình ít mốc nhầm hơn (5,39 mốc mỗi 10 phút) bị loại vì chỉ bắt được 64,4%: bỏ sót gian lận thì không lấy lại được, còn mốc nhầm thì HR có thể bỏ qua.</p>
          </In>
          <In at={2} as="article" className="gn-glass gn-pad card" style={{ flex: 1 }}>
            <div className="gn-eyebrow">CÁCH ĐO</div>
            <p className="gn-card-body sm">Một lần gian lận được tính là bắt được nếu có mốc trong phạm vi ±2 giây; so với mốc đặt ngẫu nhiên 200 lần; bootstrap theo người 2.000 lần.</p>
          </In>
        </Row>
        <Band clay>Hạn chế: còn khoảng 26,6 mốc nhầm trong mỗi 30 phút làm bài trung thực; chưa đo chuyển tab và vòng 2 trên dữ liệu thật.</Band>
      </Body>
    </Page>
  );
}

function Conclusion() {
  return (
    <Page>
      <Head title="Kết luận" section="KẾT LUẬN" lead="Sau 8 tuần, VoxHire đã vận hành thực tế trên một máy chủ truy cập được qua Internet." />
      <Body>
        <Row grow>
          <Card at={1} icon="shield" eyebrow="ĐẠT ĐƯỢC" title="Kết quả chính">
            <ul className="list">
              <li>Quy trình 3 vòng có bước duyệt của HR, đáp ứng đủ các chức năng trong đề cương.</li>
              <li>Hệ đa tác tử vận hành ổn định: máy trạng thái điều khiển luồng, LLM xử lý ngôn ngữ, mã kiểm tra trích dẫn và điểm.</li>
              <li>Phỏng vấn giọng nói Việt – Anh, mỗi lượt khoảng 3,5 giây, chi phí 0,05–0,28 USD một buổi.</li>
              <li>Phân tích CV và bộ chấm vượt cách làm không dùng LLM lần lượt 12,3 và 28,1 điểm %.</li>
              <li>Giám sát hai lớp cho cả 3 vòng; hơn 7.000 test tự động.</li>
            </ul>
          </Card>
          <Card at={2} icon="layers" eyebrow="HẠN CHẾ" title="Những điểm cần cải thiện">
            <ul className="list">
              <li>Chạy trên một máy chủ, backend một tiến trình; phụ thuộc API bên ngoài cho LLM và STT.</li>
              <li>Chưa có người chấm chuyên môn và buổi phỏng vấn với ứng viên thật.</li>
              <li>Guard vẫn chặn nhầm 27% câu hỏi tốt.</li>
              <li>Câu có nhiều thuật ngữ IT vẫn có WER 37,5%.</li>
              <li>Kiểm thử đầu cuối giọng nói còn thủ công; mới có một tài khoản HR.</li>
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
        <In at={1} className="dcard"><b>Hạ tầng và độ trễ</b><span>Chạy trên nhiều máy chủ, đưa trạng thái vào cơ sở dữ liệu; sinh câu và kiểm duyệt song song để AI phản hồi nhanh hơn.</span></In>
        <In at={2} className="dcard"><b>Tiếng Việt và dữ liệu thật</b><span>Tinh chỉnh nhận dạng giọng nói cho phỏng vấn kỹ thuật; đánh giá lại với người chấm chuyên môn và ứng viên thật.</span></In>
        <In at={3} className="dcard"><b>Mở rộng nghiệp vụ</b><span>Hỗ trợ nhiều tài khoản, vai trò và tổ chức; tích hợp lịch và ATS; thêm ngôn ngữ phỏng vấn.</span></In>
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
