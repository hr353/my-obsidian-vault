const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
        BorderStyle, WidthType } = require('docx');
const fs = require('fs');
const path = require('path');

// ============================================================
// CẤU HÌNH — chỉnh tại đây trước khi chạy
// ============================================================
const UNG_VIEN = process.argv[2] || "Nguyễn Văn A";
const VI_TRI   = process.argv[3] || "Vị trí";
const NGAY     = process.argv[4] || new Date().toLocaleDateString('vi-VN');

const OUTPUT_DIR  = "D:\\Aplus Documents\\Hỗ trợ phỏng vấn";
const OUTPUT_FILE = path.join(OUTPUT_DIR, `${UNG_VIEN}_${VI_TRI}_Interview.docx`);

// ============================================================
// NỘI DUNG CÂU HỎI
// Mỗi question: chuỗi string, hoặc object { text, followUps: [] }
// Claude Code điền từ _Interview.txt vào đây
// ============================================================
const SECTIONS = [
  {
    group: "WARM-UP",
    questions: [
      "Năm sinh",
      "Chuyên ngành",
      "Có làm thêm không",
      "Chỗ cũ làm những công việc gì",
      "Bạn có thể làm trong khung giờ, thời gian nào",
      "Mục tiêu ngắn hạn đối với vị trí này",
      "Mục tiêu dài hạn → hình dung bản thân 2 năm tới sẽ phát triển như thế nào nếu làm vị trí này ở APlus",
    ]
  },
  {
    group: "NHÓM 1: LÀM RÕ CV",
    muctieu: "Làm rõ lịch sử nhảy việc liên tục, mức độ cam kết fulltime khi đang chạy startup riêng, mâu thuẫn định hướng (ops vs kỹ thuật thuần), và kỳ vọng lương so với khung JD",
    questions: [
      {
        text: "CV bạn có 3 vị trí liên tiếp đều dưới 6 tháng: Bitto Solutions (04-07/2025, ~4 tháng) → ACACY (08-10/2025, ~3 tháng) → Mebisoft AI Development Lead (11/2025-04/2026, ~6 tháng). Bạn có thể kể lý do cụ thể vì sao mỗi lần đều kết thúc nhanh như vậy không?",
        followUps: [
          "→ FU1: Ai là người quyết định kết thúc mỗi lần — bạn chủ động nghỉ hay công ty kết thúc hợp đồng/không gia hạn?",
          "→ FU2: Ở Mebisoft bạn giữ chức AI Development Lead chỉ 6 tháng — bạn quản lý/lead bao nhiêu người, và điều gì khiến bạn rời đi ngay khi vừa lên vị trí lead?",
          "→ FU3: Nếu được nhận vào APlus, điều gì sẽ khác đi để bạn gắn bó lâu hơn 6 tháng lần này?",
        ]
      },
      {
        text: "Từ 05/2026 bạn đang Freelance và làm dự án PODFlow — lọt Top 10 AI Cross-border Hackathon 2026, đang được DNES Startup Incubation Program 2026 ươm tạo. Nếu nhận vị trí Trợ lý Số & AI tại APlus, PODFlow và vai trò đồng sáng lập/phụ trách kỹ thuật của bạn ở đó sẽ ra sao?",
        followUps: [
          "→ FU1: Nếu PODFlow được DNES đầu tư thêm hoặc gọi vốn thành công trong lúc bạn đang làm ở APlus, bạn sẽ chọn thế nào?",
          "→ FU2: Bạn dành bao nhiêu % thời gian/tuần hiện tại cho PODFlow?",
          "→ FU3: APlus cần cam kết fulltime, tập trung — điều đó có xung đột với timeline phát triển PODFlow bạn đang hình dung không?",
        ]
      },
      {
        text: "Trong CV, mục Summary bạn ghi mục tiêu là \"progress toward Team Lead or AI Solutions Engineer\" — một hướng kỹ thuật thuần. Nhưng trong Thư ứng tuyển bạn lại viết rất rõ là không muốn \"yên vị làm một kỹ sư thuần kỹ thuật\". Hai điều này có vẻ ngược nhau — bạn giải thích thế nào?",
        followUps: [
          "→ FU1: Vậy giữa 2 hướng đó, hướng nào là ưu tiên thật của bạn trong 1-2 năm tới?",
          "→ FU2: Nếu làm ở APlus 6 tháng mà công việc thiên về vận hành/dữ liệu/quy trình nhiều hơn là code AI, bạn có thấy hụt hẫng không?",
        ]
      },
      {
        text: "Vị trí này ở APlus có khung lương 5-10 triệu/tháng. Với kinh nghiệm AI Engineer / từng AI Development Lead của bạn, mức này có khớp với kỳ vọng của bạn không? Bạn biết khung lương này trước khi ứng tuyển chưa?",
        followUps: [
          "→ FU1: Nếu mức lương APlus đề nghị thấp hơn nhiều so với thu nhập bạn từng nhận ở vị trí AI Lead trước đây, bạn có còn cân nhắc APlus không?",
          "→ FU2: Điều gì ở vị trí này khiến bạn sẵn sàng đánh đổi thu nhập để đổi lấy?",
        ]
      },
    ]
  },
  {
    group: "NHÓM 2: NĂNG LỰC LÀM CHỦ",
    muctieu: "Phân biệt người tự định hình vấn đề vs. chỉ thực thi theo yêu cầu — kiểm tra ownership thực sự",
    questions: [
      {
        text: "Trong dự án Wiki AI Agent tích hợp vào MS Teams tại Mebisoft — bạn tự định hình bài toán từ đầu hay nhận yêu cầu sẵn từ quản lý? Kể chi tiết quá trình bạn đi từ \"nhận diện vấn đề\" đến \"ra quyết định giải pháp\".",
        followUps: [
          "→ FU1: Ban đầu bài toán này do ai đưa ra — bạn tự nhìn thấy vấn đề hay được giao sẵn scope?",
          "→ FU2: Có ai trong công ty hoài nghi hoặc phản đối cách tiếp cận của bạn không? Bạn thuyết phục thế nào?",
          "→ FU3: Nếu làm lại dự án đó, bạn sẽ thay đổi điều gì?",
        ]
      },
      {
        text: "Trong dự án Text-to-SQL AI Agent (chuyển DAX-to-SQL thành tool động cho từng phòng ban tự truy vấn dữ liệu) — quyết định kỹ thuật nào là của riêng bạn, không phải của nhóm hay cấp trên? Quyết định đó dẫn tới kết quả gì?",
        followUps: [
          "→ FU1: Vì sao chọn cách tiếp cận Text-to-SQL thay vì xây dashboard cố định hoặc báo cáo định kỳ?",
          "→ FU2: Rủi ro lớn nhất khi để nhiều phòng ban tự truy vấn dữ liệu qua AI Agent là gì, và bạn xử lý rủi ro đó ra sao?",
        ]
      },
      {
        text: "Kể về một lần công việc/dự án do bạn phụ trách chính bị thất bại hoặc không đạt kỳ vọng — không phải lỗi kỹ thuật nhỏ mà là thất bại thật sự. Sau đó bạn đã làm gì?",
        followUps: []
      },
    ]
  },
  {
    group: "NHÓM 3: ĐỘNG LỰC & FIT VỚI APLUS",
    muctieu: "Đánh giá động lực thực sự (không chỉ là bến đỗ tạm), khả năng gắn bó dài hạn, và đồng điệu văn hóa",
    questions: [
      {
        text: "Bạn từng là AI Development Lead, đang có dự án riêng được ươm tạo bởi DNES — tại sao lại apply vào một vị trí Trợ lý Số & AI entry-level cho CEO thay vì tiếp tục con đường AI Engineer/founder? Điều gì cụ thể thu hút bạn?",
        followUps: [
          "→ FU1: Bạn hình dung mình ở APlus sau 2 năm sẽ đang làm gì, ở vị trí nào?",
          "→ FU2: Điều gì cụ thể trong JD hoặc công ty APlus khiến bạn thấy hấp dẫn hơn con đường bạn đang đi?",
          "→ FU3: Điều gì khiến bạn lo lắng nhất khi làm việc trực tiếp và thường xuyên với CEO/quản lý cấp cao?",
        ]
      },
      {
        text: "Kể về một lần bạn cam kết deadline với quản lý hoặc khách hàng nhưng giữa chừng biết mình không kịp — bạn đã xử lý thế nào? (đo Uy tín)",
        followUps: []
      },
      {
        text: "Kể về một lần bạn chủ động đề xuất cải tiến quy trình/hệ thống mà không ai yêu cầu (ví dụ như tự động hóa code review/PR summary tại Mebisoft) — động lực đến từ đâu và kết quả ra sao? (đo Nhiệt huyết)",
        followUps: [
          "→ FU1: Ai là người quyết định có triển khai đề xuất đó không?",
          "→ FU2: Nếu đề xuất bị từ chối mà không rõ lý do, bạn phản ứng thế nào?",
        ]
      },
    ]
  },
  {
    group: "NHÓM 4: TƯ DUY AI-FIRST & THÍCH NGHI",
    muctieu: "Xác minh AI-First là thực sự trong việc thật (không chỉ demo kỹ thuật), và khả năng tự học tool mới",
    questions: [
      {
        text: "Ngoài việc dùng AI để build sản phẩm (RAG, AI Agent), bạn có dùng AI (ChatGPT/Claude...) để hỗ trợ công việc vận hành, giấy tờ, dữ liệu phi kỹ thuật hàng ngày không?",
        followUps: [
          "→ FU1: Ví dụ cụ thể một lần bạn dùng AI để giải quyết một bài toán vận hành/hành chính, không phải để code?",
          "→ FU2: Tool nào bạn thấy tiết kiệm thời gian nhất cho công việc không-phải-code? Vì sao?",
        ]
      },
      {
        text: "JD yêu cầu sẵn sàng học Salesforce và Base.vn — hai công cụ không xuất hiện trong CV của bạn. Bạn tự học một công cụ/quy trình hoàn toàn mới, không ai hướng dẫn, như thế nào? Cho ví dụ thực tế.",
        followUps: [
          "→ FU1: Bạn tiếp cận một công cụ hoàn toàn mới, không có tài liệu tiếng Việt, như thế nào để dùng được trong 1-2 tuần?",
          "→ FU2: Nếu phải dùng Salesforce/Base.vn hàng ngày thay vì các stack AI/kỹ thuật quen thuộc, bạn cảm thấy thế nào?",
        ]
      },
      {
        text: "Nếu quy trình công việc của bạn ở APlus thay đổi hoàn toàn vào tuần tới — ví dụ chuyển từ code automation sang tập trung 100% vào tổ chức dữ liệu và hỗ trợ tuyển dụng — bạn cảm thấy thế nào và sẽ làm gì đầu tiên?",
        followUps: [
          "→ FU1: Điều gì trong tình huống này khiến bạn khó chịu/lo nhất?",
          "→ FU2: Bạn sẽ làm gì đầu tiên trong ngày đầu tiên của sự thay đổi đó?",
        ]
      },
    ]
  },
  {
    group: "NHÓM 5: TRUNG THỰC & ĐẠO ĐỨC",
    muctieu: "Đánh giá khiêm tốn trí tuệ, tính trung thực khi đối mặt áp lực, khả năng nhìn nhận giới hạn bản thân",
    questions: [
      {
        text: "Điểm yếu lớn nhất của bạn trong công việc là gì — không phải điểm yếu nghe như điểm mạnh, mà là điểm yếu thật sự từng ảnh hưởng đến kết quả công việc hoặc người khác? Cho ví dụ cụ thể.",
        followUps: [
          "→ FU1: Bạn đang làm gì cụ thể để cải thiện điểm yếu đó?",
          "→ FU2: Điểm yếu đó có khả năng ảnh hưởng thế nào đến vai trò Trợ lý số & AI — vốn cần làm việc sát với dữ liệu và người thật?",
          "→ FU3: Ai ở môi trường làm việc cũ hiểu rõ điểm yếu này của bạn nhất?",
        ]
      },
      {
        text: "Có deadline gấp, cách duy nhất để kịp là bỏ qua một bước kiểm tra chất lượng/dữ liệu quan trọng — bạn sẽ làm gì?",
        followUps: [
          "→ FU1: Nếu sau đó phát hiện dữ liệu/kết quả có lỗi vì đã bỏ qua bước đó, bạn xử lý thế nào?",
        ]
      },
    ]
  },
  {
    group: "CỜ ĐỎ CẦN THEO DÕI",
    muctieu: "Ghi nhận trong buổi phỏng vấn nếu ứng viên có những dấu hiệu sau",
    questions: [
      "Lịch sử việc làm là chuỗi stint liên tục ngắn hạn (<6 tháng mỗi nơi: Bitto → ACACY → Mebisoft) → nếu không giải thích được lý do rõ ràng và nhất quán cho từng lần, đây là rủi ro retention lớn nhất của ứng viên",
      "Đang chạy startup riêng (PODFlow, đang được DNES ươm tạo) song song → nếu tỏ ra muốn giữ cả 2 hoặc không cam kết rõ ưu tiên APlus, cân nhắc kỹ trước khi mời tiếp",
      "CV summary (mục tiêu kỹ thuật thuần: Team Lead/AI Solutions Engineer) mâu thuẫn với Thư ứng tuyển (muốn làm ops, không muốn \"kỹ sư thuần kỹ thuật\") → nếu không giải thích thuyết phục, nghi ngờ thư ứng tuyển chỉ viết để đậu phỏng vấn",
      "Kinh nghiệm và chức danh (AI Engineer/từng AI Development Lead) có thể overqualified và vượt xa khung lương 5-10 triệu của JD → nếu không thẳng thắn về kỳ vọng lương ngay từ đầu, rủi ro cao ứng viên sẽ rời đi sớm khi có offer tốt hơn",
      "Chưa có bất kỳ kinh nghiệm nào với Salesforce/Base.vn (2 tool cốt lõi JD yêu cầu) → nếu phản ứng tiêu cực hoặc coi nhẹ việc học các tool \"ít kỹ thuật\" hơn AI/ML, đây là cờ đỏ cho tư duy \"định hướng thuần kỹ thuật, không quan tâm vận hành\" mà JD liệt kê là tín hiệu trừ",
    ]
  },
];

// ============================================================
// HELPERS
// ============================================================
const FONT    = "Arial";
const SIZE    = 22;         // 11pt
const SIZE_FU = 20;         // 10pt follow-ups
const COL_LEFT  = 4200;
const COL_RIGHT = 4816;
const TABLE_W   = COL_LEFT + COL_RIGHT;

const border  = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const cellMargins = { top: 100, bottom: 100, left: 140, right: 140 };

function makeHeaderCell(text, widthDXA) {
  return new TableCell({
    borders,
    shading: { fill: "F2F2F2" },
    width: { size: widthDXA, type: WidthType.DXA },
    margins: cellMargins,
    children: [new Paragraph({
      children: [new TextRun({ text, font: FONT, size: SIZE, bold: true })]
    })]
  });
}

function makeQuestionCell(question, widthDXA) {
  const children = [];

  const isObj = typeof question === 'object' && question !== null;
  const mainText = isObj ? question.text : question;
  const followUps = (isObj && question.followUps) ? question.followUps : [];

  children.push(new Paragraph({
    children: [new TextRun({ text: mainText, font: FONT, size: SIZE })]
  }));

  followUps.forEach(fu => {
    children.push(new Paragraph({
      spacing: { before: 40 },
      children: [new TextRun({ text: fu, font: FONT, size: SIZE_FU, color: "666666", italics: true })]
    }));
  });

  return new TableCell({
    borders,
    width: { size: widthDXA, type: WidthType.DXA },
    margins: cellMargins,
    children,
  });
}

function makeEmptyCell(widthDXA) {
  return new TableCell({
    borders,
    width: { size: widthDXA, type: WidthType.DXA },
    margins: cellMargins,
    children: [new Paragraph({ children: [new TextRun({ text: "", font: FONT, size: SIZE })] })]
  });
}

function makeRow(question) {
  return new TableRow({
    children: [
      makeQuestionCell(question, COL_LEFT),
      makeEmptyCell(COL_RIGHT),
    ]
  });
}

function makeGroupBlock(section) {
  const elems = [];

  // Group header
  elems.push(new Paragraph({
    spacing: { before: 280, after: 60 },
    children: [new TextRun({ text: section.group, font: FONT, size: SIZE + 2, bold: true })]
  }));

  // Mục tiêu line (if present)
  if (section.muctieu) {
    elems.push(new Paragraph({
      spacing: { before: 0, after: 100 },
      children: [new TextRun({ text: `Mục tiêu: ${section.muctieu}`, font: FONT, size: SIZE_FU, color: "555555", italics: true })]
    }));
  }

  // Table
  const headerRow = new TableRow({
    children: [
      makeHeaderCell("Câu hỏi", COL_LEFT),
      makeHeaderCell("Ghi chú", COL_RIGHT),
    ]
  });

  elems.push(new Table({
    width: { size: TABLE_W, type: WidthType.DXA },
    columnWidths: [COL_LEFT, COL_RIGHT],
    rows: [headerRow, ...section.questions.map(q => makeRow(q))],
  }));

  // Spacer
  elems.push(new Paragraph({ children: [new TextRun({ text: "", font: FONT, size: SIZE })] }));

  return elems;
}

// ============================================================
// BUILD DOCUMENT
// ============================================================
const children = [];

// Title block
children.push(
  new Paragraph({
    spacing: { before: 0, after: 160 },
    children: [new TextRun({ text: "BẢNG CÂU HỎI PHỎNG VẤN", font: FONT, size: 32, bold: true })]
  }),
  new Paragraph({
    spacing: { before: 0, after: 60 },
    children: [
      new TextRun({ text: "Ứng viên: ", font: FONT, size: SIZE, bold: true }),
      new TextRun({ text: UNG_VIEN, font: FONT, size: SIZE }),
    ]
  }),
  new Paragraph({
    spacing: { before: 0, after: 60 },
    children: [
      new TextRun({ text: "Vị trí: ", font: FONT, size: SIZE, bold: true }),
      new TextRun({ text: VI_TRI, font: FONT, size: SIZE }),
    ]
  }),
  new Paragraph({
    spacing: { before: 0, after: 280 },
    children: [
      new TextRun({ text: "Ngày: ", font: FONT, size: SIZE, bold: true }),
      new TextRun({ text: NGAY, font: FONT, size: SIZE }),
    ]
  }),
  new Paragraph({
    spacing: { before: 0, after: 280 },
    children: [new TextRun({ text: "LƯU Ý: Nếu ứng viên trả lời chung chung → hỏi follow-up ngay. Cột GHI CHÚ điền trong buổi phỏng vấn.", font: FONT, size: SIZE_FU, color: "555555", italics: true })]
  }),
);

SECTIONS.forEach(section => {
  makeGroupBlock(section).forEach(el => children.push(el));
});

const doc = new Document({
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1134, right: 1134, bottom: 1134, left: 1134 }
      }
    },
    children,
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(OUTPUT_FILE, buffer);
  console.log(`Done: ${OUTPUT_FILE}`);
}).catch(err => {
  console.error("Error:", err.message);
  process.exit(1);
});
