#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ENGINE_API_PATH = path.resolve(__dirname, '..', 'engine', 'dist', 'api.js');
const ENGINE_ADAPTER_PATH = path.resolve(__dirname, '..', 'engine', 'dist', 'core', 'LocalChartAdapter.js');
const CITIES_PATH = path.resolve(__dirname, 'vn_cities.json');
const TEMPLATE_PATH = path.resolve(__dirname, 'templates', 'life_report.html');

const { computePaipan } = require(ENGINE_API_PATH);
const { LocalChartAdapter } = require(ENGINE_ADAPTER_PATH);

// === BẢNG CHUYỂN NGỮ HÁN - VIỆT ĐẦY ĐỦ ===
const STEM_VN = {
  '甲': 'Giáp', '乙': 'Ất', '丙': 'Bính', '丁': 'Đinh', '戊': 'Mậu',
  '己': 'Kỷ', '庚': 'Canh', '辛': 'Tân', '壬': 'Nhâm', '癸': 'Quý'
};
const BRANCH_VN = {
  '子': 'Tý', '丑': 'Sửu', '寅': 'Dần', '卯': 'Mão', '辰': 'Thìn', '巳': 'Tỵ',
  '午': 'Ngọ', '未': 'Mùi', '申': 'Thân', '酉': 'Dậu', '戌': 'Tuất', '亥': 'Hợi'
};
const STEM_ELEMENT_ZH = {
  '甲': '木', '乙': '木', '丙': '火', '丁': '火', '戊': '土',
  '己': '土', '庚': '金', '辛': '金', '壬': '水', '癸': '水'
};
const BRANCH_MAIN_STEM_ZH = {
  '子': '癸', '丑': '己', '寅': '甲', '卯': '乙', '辰': '戊', '巳': '丙',
  '午': '丁', '未': '己', '申': '庚', '酉': '辛', '戌': '戊', '亥': '壬'
};
const ELEMENT_META = {
  '金': { vn: 'Kim', cls: 'el-kim', fill: 'fill-kim', key: 'metal', organ: 'Hô hấp · Da · Vai gáy' },
  '木': { vn: 'Mộc', cls: 'el-moc', fill: 'fill-moc', key: 'wood', organ: 'Gan mật · Gân cơ' },
  '水': { vn: 'Thủy', cls: 'el-thuy', fill: 'fill-thuy', key: 'water', organ: 'Thận · Sức bền · Lưng' },
  '火': { vn: 'Hỏa', cls: 'el-hoa', fill: 'fill-hoa', key: 'fire', organ: 'Tim mạch · Mắt · Giấc ngủ' },
  '土': { vn: 'Thổ', cls: 'el-tho', fill: 'fill-tho', key: 'earth', organ: 'Tiêu hóa · Cơ bắp' }
};
const SHISHEN_VN = {
  '比肩': 'Tỷ Kiên', '劫财': 'Kiếp Tài', '食神': 'Thực Thần', '伤官': 'Thương Quan',
  '偏财': 'Thiên Tài', '正财': 'Chính Tài', '七杀': 'Thất Sát', '正官': 'Chính Quan',
  '偏印': 'Thiên Ấn', '正印': 'Chính Ấn', '日元': 'Nhật Chủ', '日主': 'Nhật Chủ'
};
const CHANGSHENG_VN = {
  '长生': 'Trường Sinh', '沐浴': 'Mộc Dục', '冠带': 'Quan Đới', '临官': 'Lâm Quan',
  '帝旺': 'Đế Vượng', '衰': 'Suy', '病': 'Bệnh', '死': 'Tử',
  '墓': 'Mộ', '绝': 'Tuyệt', '胎': 'Thai', '养': 'Dưỡng'
};
const HIDDEN_LABEL_VN = { '本气': 'Bản khí', '中气': 'Trung khí', '余气': 'Dư khí' };
const NAYIN_VN = {
  '海中金': 'Hải Trung Kim', '炉中火': 'Lư Trung Hỏa', '大林木': 'Đại Lâm Mộc',
  '路旁土': 'Lộ Bàng Thổ', '剑锋金': 'Kiếm Phong Kim', '山头火': 'Sơn Đầu Hỏa',
  '涧下水': 'Giản Hạ Thủy', '城头土': 'Thành Đầu Thổ', '白蜡金': 'Bạch Lạp Kim',
  '杨柳木': 'Dương Liễu Mộc', '泉中水': 'Tuyền Trung Thủy', '屋上土': 'Ốc Thượng Thổ',
  '霹雳火': 'Tích Lịch Hỏa', '松柏木': 'Tùng Bách Mộc', '长流水': 'Trường Lưu Thủy',
  '沙中金': 'Sa Trung Kim', '山下火': 'Sơn Hạ Hỏa', '平地木': 'Bình Địa Mộc',
  '壁上土': 'Bích Thượng Thổ', '金箔金': 'Kim Bạch Kim', '覆灯火': 'Phúc Đăng Hỏa',
  '天河水': 'Thiên Hà Thủy', '大驿土': 'Đại Dịch Thổ', '钗钏金': 'Thoa Xuyến Kim',
  '桑柘木': 'Tang Đố Mộc', '大溪水': 'Đại Khê Thủy', '沙中土': 'Sa Trung Thổ',
  '天上火': 'Thiên Thượng Hỏa', '石榴木': 'Thạch Lựu Mộc', '大海水': 'Đại Hải Thủy'
};
const TERM_VN = {
  '立春': 'Lập Xuân', '雨水': 'Vũ Thủy', '惊蛰': 'Kinh Trập', '春分': 'Xuân Phân',
  '清明': 'Thanh Minh', '谷雨': 'Cốc Vũ', '立夏': 'Lập Hạ', '小满': 'Tiểu Mãn',
  '芒种': 'Mang Chủng', '夏至': 'Hạ Chí', '小暑': 'Tiểu Thử', '大暑': 'Đại Thử',
  '立秋': 'Lập Thu', '处暑': 'Xử Thử', '白露': 'Bạch Lộ', '秋分': 'Thu Phân',
  '寒露': 'Hàn Lộ', '霜降': 'Sương Giáng', '立冬': 'Lập Đông', '小雪': 'Tiểu Tuyết',
  '大雪': 'Đại Tuyết', '冬至': 'Đông Chí', '小寒': 'Tiểu Hàn', '大寒': 'Đại Hàn'
};
const SHENSHA_VN = {
  '天乙贵人': 'Thiên Ất Quý Nhân', '太极贵人': 'Thái Cực Quý Nhân', '天德贵人': 'Thiên Đức Quý Nhân',
  '月德贵人': 'Nguyệt Đức Quý Nhân', '天德合': 'Thiên Đức Hợp', '月德合': 'Nguyệt Đức Hợp',
  '文昌贵人': 'Văn Xương Quý Nhân', '福星贵人': 'Phúc Tinh Quý Nhân', '天厨贵人': 'Thiên Trù Quý Nhân',
  '国印贵人': 'Quốc Ấn Quý Nhân', '德秀贵人': 'Đức Tú Quý Nhân', '三奇贵人': 'Tam Kỳ Quý Nhân',
  '将星': 'Tướng Tinh', '华盖': 'Hoa Cái', '驿马': 'Dịch Mã', '桃花': 'Đào Hoa', '咸池': 'Hàm Trì',
  '劫煞': 'Kiếp Sát', '亡神': 'Vong Thần', '灾煞': 'Tai Sát', '孤辰': 'Cô Thần', '寡宿': 'Quả Tú',
  '羊刃': 'Dương Nhận', '飞刃': 'Phi Nhận', '禄神': 'Lộc Thần', '红艳煞': 'Hồng Diễm Sát',
  '红鸾': 'Hồng Loan', '天喜': 'Thiên Hỷ', '魁罡': 'Khôi Canh', '魁罡日': 'Khôi Canh Nhật', '金舆': 'Kim Dư',
  '天医': 'Thiên Y', '学堂': 'Học Đường', '词馆': 'Từ Quán', '正学堂': 'Chính Học Đường',
  '正词馆': 'Chính Từ Quán', '空亡': 'Không Vong', '十灵日': 'Thập Linh Nhật',
  '孤鸾煞': 'Cô Loan Sát', '阴阳差错': 'Âm Dương Sai Thác', '阴差阳错': 'Âm Sai Dương Thác',
  '童子煞': 'Đồng Tử Sát', '九丑日': 'Cửu Sửu Nhật', '六秀日': 'Lục Tú Nhật', '八专日': 'Bát Chuyên Nhật',
  '天转日': 'Thiên Chuyển Nhật', '地转日': 'Địa Chuyển Nhật', '天赦日': 'Thiên Xá Nhật', '四废日': 'Tứ Phế Nhật',
  '天罗': 'Thiên La', '地网': 'Địa Võng', '天罗地网': 'Thiên La Địa Võng', '元辰': 'Nguyên Thần', '血刃': 'Huyết Nhận',
  '丧门': 'Tang Môn', '吊客': 'Điếu Khách', '披麻': 'Phi Ma', '白虎': 'Bạch Hổ',
  '勾绞煞': 'Câu Giảo Sát', '六厄': 'Lục Ách', '十恶大败': 'Thập Ác Đại Bại',
  '四废': 'Tứ Phế', '进神': 'Tiến Thần', '退神': 'Thoái Thần', '金神': 'Kim Thần',
  '拱禄': 'Củng Lộc', '暗禄': 'Ám Lộc', '流霞': 'Lưu Hà', '披头': 'Phi Đầu',
  '天赦': 'Thiên Xá', '天官贵人': 'Thiên Quan Quý Nhân', '词馆贵人': 'Từ Quán Quý Nhân'
};
const BRANCH_CLOCK_LABEL = {
  '子': '23:00–01:00', '丑': '01:00–03:00', '寅': '03:00–05:00', '卯': '05:00–07:00',
  '辰': '07:00–09:00', '巳': '09:00–11:00', '午': '11:00–13:00', '未': '13:00–15:00',
  '申': '15:00–17:00', '酉': '17:00–19:00', '戌': '19:00–21:00', '亥': '21:00–23:00'
};

function vnStem(s) { return STEM_VN[s] || s || ''; }
function vnBranch(b) { return BRANCH_VN[b] || b || ''; }
function vnPillar(p) {
  if (!p) return '';
  const chars = Array.from(String(p));
  if (chars.length === 2 && STEM_VN[chars[0]] && BRANCH_VN[chars[1]]) {
    return `${STEM_VN[chars[0]]} ${BRANCH_VN[chars[1]]}`;
  }
  return String(p);
}
function vnPairBranches(s) {
  if (!s) return '';
  return Array.from(String(s)).map(ch => BRANCH_VN[ch] || STEM_VN[ch] || ch).join(', ');
}
function vnShiShen(s) { return SHISHEN_VN[s] || s || ''; }
function vnChangSheng(s) { return CHANGSHENG_VN[s] || s || ''; }
function vnNaYin(s) { return NAYIN_VN[s] || s || ''; }
function vnTerm(t) { return TERM_VN[t] || t || ''; }
function vnShenSha(s) { return SHENSHA_VN[s] || s || ''; }

// === XỬ LÝ CHUỖI & ESCAPE AN TOÀN ===
function escapeHtml(raw) {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Escapes HTML first, then converts lightweight Markdown emphasis:
 * **bold** -> <strong>bold</strong>
 * `code` -> <code>code</code>
 */
function formatInline(raw) {
  const escaped = escapeHtml(raw);
  return escaped
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function normalizeAscii(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function slugifyId(str) {
  return normalizeAscii(str).replace(/\s+/g, '_') || 'chart';
}

function stripAdminPrefix(normStr) {
  return String(normStr || '')
    .replace(/^(tinh|thanh pho|tp|quan|huyen|thi xa|tx|phuong|xa)\s+/, '')
    .trim();
}

function lookupCity(cityQuery) {
  if (!cityQuery || !fs.existsSync(CITIES_PATH)) return null;
  const db = JSON.parse(fs.readFileSync(CITIES_PATH, 'utf8'));
  const all = [...(db.vietnam || []), ...(db.international || [])];
  const segments = String(cityQuery).split(/[,;/|]+/).map(s => s.trim()).filter(Boolean);
  const candidates = segments.length > 1 ? [...segments, segments[segments.length - 1]] : [String(cityQuery)];

  for (const seg of candidates) {
    const qRaw = normalizeAscii(seg);
    const qStripped = stripAdminPrefix(qRaw);
    const queries = Array.from(new Set([qRaw, qStripped].filter(Boolean)));

    for (const q of queries) {
      for (const c of all) {
        const cName = normalizeAscii(c.name);
        const cStripped = stripAdminPrefix(cName);
        if (cName === q || cStripped === q) return c;
        for (const a of c.aliases || []) {
          const aNorm = normalizeAscii(a);
          if (aNorm === q || stripAdminPrefix(aNorm) === q) return c;
        }
      }
    }

    for (const q of queries) {
      if (q.length < 4) continue;
      for (const c of all) {
        const cName = stripAdminPrefix(normalizeAscii(c.name));
        if (cName.length >= 4 && (cName.includes(q) || q.includes(cName))) return c;
        for (const a of c.aliases || []) {
          const aNorm = stripAdminPrefix(normalizeAscii(a));
          if (aNorm.length >= 4 && (aNorm.includes(q) || q.includes(aNorm))) return c;
        }
      }
    }
  }
  return null;
}

const VN_TO_STEM = {
  'giap': '甲', 'at': '乙', 'binh': '丙', 'dinh': '丁', 'mau': '戊',
  'ky': '己', 'canh': '庚', 'tan': '辛', 'nham': '壬', 'quy': '癸'
};
const YANG_STEMS_ZH = new Set(['甲', '丙', '戊', '庚', '壬']);
const VN_TO_BRANCH = {
  'ty': '子', 'ti': '巳', 'suu': '丑', 'dan': '寅', 'mao': '卯', 'meo': '卯',
  'thin': '辰', 'ngo': '午', 'mui': '未', 'than': '申', 'dau': '酉', 'tuat': '戌', 'hoi': '亥'
};

function parseSinglePillar(raw) {
  const s = String(raw || '').trim();
  const chars = Array.from(s);
  if (chars.length === 2 && STEM_VN[chars[0]] && BRANCH_VN[chars[1]]) {
    return { stem: chars[0], branch: chars[1] };
  }
  const rawTokens = s.toLowerCase().trim().split(/[\s\-_]+/).filter(Boolean);
  if (rawTokens.length === 2) {
    const stemChar = VN_TO_STEM[normalizeAscii(rawTokens[0])] || null;
    const rawBranch = rawTokens[1];
    let branchChar = null;
    if (rawBranch === 'tỵ' || rawBranch === 'tị' || rawBranch === 'ti') branchChar = '巳';
    else if (rawBranch === 'tý' || rawBranch === 'tí') branchChar = '子';
    else if (normalizeAscii(rawBranch) === 'ty' && stemChar) {
      branchChar = YANG_STEMS_ZH.has(stemChar) ? '子' : '巳';
    } else {
      branchChar = VN_TO_BRANCH[normalizeAscii(rawBranch)] || null;
    }
    if (stemChar && branchChar) return { stem: stemChar, branch: branchChar };
  }
  throw new Error(`Không nhận diện được trụ Can Chi: "${raw}".`);
}

function parseGenderArg(g) {
  const s = normalizeAscii(g || 'male');
  if (['nam', 'male', 'm', '0', 'trai'].includes(s)) return 'male';
  if (['nu', 'female', 'f', '1', 'gai'].includes(s)) return 'female';
  throw new Error(`Giới tính trong meta.gender không hợp lệ: "${g}" (dùng "nam" hoặc "nu").`);
}

function formatSolarDateVN(isoDate) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || '').trim());
  if (!m) return String(isoDate || '');
  return `${m[3]}/${m[2]}/${m[1]}`;
}

function formatDateRangeVN(startDateIso, endDateIso) {
  const sm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(startDateIso || '').trim());
  const em = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(endDateIso || '').trim());
  if (!sm || !em) return `${startDateIso || ''} → ${endDateIso || ''}`;
  if (sm[1] === em[1]) {
    return `${sm[3]}/${sm[2]} → ${em[3]}/${em[2]}/${em[1]}`;
  }
  return `${sm[3]}/${sm[2]}/${sm[1]} → ${em[3]}/${em[2]}/${em[1]}`;
}

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const tok = argv[i];
    if (tok === '-h' || tok === '--help') { args.help = true; continue; }
    if (tok === '--schema') { args.schema = true; continue; }
    if (tok === '--archive-prev') { args.archivePrev = true; continue; }
    if (tok === '-i' || tok === '--input') { args.input = argv[++i]; continue; }
    if (tok === '-o' || tok === '--output') { args.output = argv[++i]; continue; }
    if (tok.startsWith('--')) {
      const key = tok.slice(2);
      const val = argv[i + 1];
      if (val === undefined || val.startsWith('--')) {
        args[key] = true;
      } else {
        args[key] = val;
        i++;
      }
    }
  }
  return args;
}

function printHelp() {
  console.log(`Trình Xuất Báo Cáo HTML Bát Tự Đời Sống Xác Định (Zero-Dependency)

Cách dùng:
  node scripts/render_html_report.js --input <prose.json> --output <report.html> [--archive-prev]
  node scripts/render_html_report.js --schema
  node scripts/render_html_report.js --help

Tùy chọn:
  -i, --input <path>     Đường dẫn file JSON nội dung luận giải đời sống do AI biên soạn
  -o, --output <path>    Đường dẫn file HTML đầu ra (khuyên lưu vào bao_cao/NN_Ho_So_Bat_Tu_...html)
  --archive-prev         Tự động chuyển bản báo cáo đời sống cũ của cùng mệnh chủ vào bao_cao/_backup/
                         bằng fs.renameSync (giữ nguyên báo cáo học thuật 01_Bao_Cao_Bat_Tu_Manh_Phai_*,
                         TUYỆT ĐỐI không xóa bất kỳ file nào)
  --schema               In đầy đủ cấu trúc JSON mẫu & hướng dẫn từng trường cho AI Agent
  -h, --help             Hiển thị hướng dẫn sử dụng này

Các thành phần được động cơ tự động điền 100% chính xác từ meta:
  1. Thẻ Tứ Trụ trực quan 4 cột (Bên ngoài / Xã hội vs Bản thân & Gia đình) + bảng kỹ thuật thu gọn
  2. Cảnh báo giờ sinh sát ranh giới đổi canh (±20 phút) + gợi ý canh giờ kế cận khi khớp <= 2/5 ý
  3. Thanh cân bằng Ngũ Hành 8 chữ + trạng thái gốc Địa Chi & nhịp Lưu Niên năm trọng điểm
  4. Lộ trình 5 năm (Can Chi từng năm, cả tuổi Dương lịch + tuổi mụ, ngày & tiết Giao Vận chính xác)
  5. 12 Lưu Nguyệt với mốc ngày Dương lịch Bắt đầu → Kết thúc theo đúng Tiết Lệnh thiên văn`);
}

function printSchema() {
  const schemaDoc = {
    _guide: 'AI chỉ cần viết nội dung tiếng Việt bình dị trong JSON này (~6-9 KB). Không dùng từ Hán-Việt học thuật chưa giải thích ở Lớp 1 (như Hỏa Đế Vượng, Dậu Kim, TST), đưa toàn bộ thuật ngữ vào mảng evidence[]. Dùng **in đậm** hoặc `mã` khi cần nhấn mạnh.',
    meta: {
      name: 'Tuấn Anh',
      gender: 'nam (hoặc nu)',
      date: '1993-02-21 (YYYY-MM-DD; bỏ qua nếu dùng pillars)',
      time: '11:30 (HH:MM; bỏ qua nếu dùng pillars)',
      city: 'Cần Thơ (tên tỉnh/thành để tính Chân Thái Dương Thời)',
      lon: null,
      tz: 'Asia/Ho_Chi_Minh',
      lunar: false,
      leap: false,
      no_tst: false,
      pillars: null,
      birth_year: null,
      qiyun_year: null,
      target_year: 2026,
      title: 'Tùy chọn: Tiêu đề lớn trên Hero (mặc định tự sinh từ name + năm sinh)',
      subtitle: 'Tùy chọn: Dòng mô tả ngắn dưới tiêu đề chính (không viết câu tự giới thiệu kiểu meta)'
    },
    overview: {
      highlights: [
        { title: 'Tiêu đề nét riêng 1', body: 'Nội dung thực tế ngắn gọn (đúng 4 mục)' }
      ],
      verify_intro: 'Tùy chọn: Lời dẫn trước 5 câu kiểm chứng quá khứ',
      verify_items: [
        { title: 'Dấu hiệu quá khứ 1', body: 'Trải nghiệm thực tế để người đọc tự kiểm chứng giờ sinh (4-6 mục, chuẩn 5 mục)' }
      ],
      low_score_hint: 'Tùy chọn: Ghi chú khi người đọc tích <= 2/5 mục (mặc định tự động tính canh giờ kế cận)',
      evidence: [
        'Căn cứ Manh Phái cho Mở đầu & Kiểm chứng (hiển thị trong <details>)'
      ]
    },
    section_1_personality: {
      subtitle: 'Tóm tắt 1 dòng dưới tiêu đề Mục 1',
      traits: [
        { title: 'Lợi thế tự nhiên / Cách làm nên chuyện / Điểm dễ tự làm khó mình', body: 'Diễn giải thực tế (3-4 mục)' }
      ],
      career_groups_title: '5 nhóm lĩnh vực & vai trò phát huy mạnh nhất',
      career_groups_intro: 'Câu dẫn ngắn gọn trước 5 nhóm ngành cụ thể',
      career_groups: [
        { title: 'Tên nhóm ngành / lĩnh vực cụ thể (5 nhóm)', body: 'Vai trò & cách phát huy phù hợp với cấu trúc lá số' }
      ],
      evidence: ['Căn cứ lá số Mục 1']
    },
    section_2_cognition: {
      subtitle: 'Tóm tắt 1 dòng dưới tiêu đề Mục 2',
      cards: [
        { title: 'Cách học hỏi hiệu quả nhất', body: '...' },
        { title: 'Cách ra quyết định đặc trưng', body: '...' },
        { title: 'Phản ứng tự nhiên khi gặp áp lực', body: '...' },
        { title: 'Cách giữ tỉnh táo lúc căng thẳng', body: '...' }
      ],
      evidence: ['Căn cứ lá số Mục 2']
    },
    section_3_wealth: {
      subtitle: 'Tóm tắt 1 dòng dưới tiêu đề Mục 3',
      inflow_title: 'Tiền thuận vào từ đâu nhất',
      inflow_intro: 'Câu dẫn ngắn (tùy chọn)',
      inflows: [
        { title: 'Nguồn thu bền vững 1', body: '...' }
      ],
      outflow_title: '3 tình huống đặc thù dễ làm hụt tiền hoặc hao công',
      outflow_intro: 'Câu dẫn ngắn (tùy chọn)',
      outflows: [
        { title: 'Tình huống dễ hụt tiền 1', body: '...' }
      ],
      evidence: ['Căn cứ lá số Mục 3']
    },
    section_4_relationships: {
      subtitle: 'Tóm tắt 1 dòng dưới tiêu đề Mục 4',
      social_vs_home: [
        { title: 'Ngoài xã hội (công việc, đối tác, khách hàng)', body: '...' },
        { title: 'Khi về nhà (người thân, không gian riêng)', body: '...' }
      ],
      partners: [
        { title: 'Kiểu cộng sự hợp đồng hành', body: '...' },
        { title: 'Kiểu người dễ làm hao sức', body: '...' }
      ],
      family_title: 'Gia đình, bạn đời, con cái & sức khỏe người thân',
      family_notes: [
        { title: 'Bạn đời & giữ ấm tổ ấm / Con cái / Lưu ý cha mẹ', body: 'Tránh rào đón mâu thuẫn kiểu đã mặc định có vợ chồng rồi lại viết Nếu đã lập gia đình' }
      ],
      evidence: ['Căn cứ lá số Mục 4 (Tân-Chủ, Phối Ngẫu Cung, Lục Thân)']
    },
    section_5_health: {
      subtitle: 'Tóm tắt 1 dòng dưới tiêu đề Mục 5',
      balance_note: 'Tùy chọn: 1 câu giải thích dễ hiểu ngay dưới thanh Ngũ Hành 8 chữ',
      sensitive_points: [
        { title: 'Vùng cơ thể nhạy cảm 1 (3 mục)', body: '...' }
      ],
      habits: [
        { title: 'Thói quen sinh hoạt thiết thực', body: 'Hoặc chuỗi văn bản thuần' }
      ],
      evidence: ['Căn cứ lá số Mục 5']
    },
    section_6_timeline: {
      subtitle: 'Tóm tắt 1 dòng dưới tiêu đề Mục 6',
      five_year_heading: '6.1. Nhịp 5 năm tới: Từ chạy đà sang bứt phá vị thế',
      five_years: [
        {
          year: 2026,
          theme: 'Nhãn ngắn tính chất năm (VD: Mở rộng & Chốt việc cũ)',
          focus: 'Trọng tâm hành động riêng biệt của năm đó (không lặp lại câu sáo giống nhau giữa các năm!)',
          is_peak: false
        }
      ],
      horizon_note: 'Ghi chú tầm nhìn rộng 10 năm (tùy chọn)',
      daily_windows: [
        { time: '07:00 – 11:00 (Sáng)', body: 'Việc nên ưu tiên trong khung giờ này', highlight: false }
      ],
      months: [
        {
          month: 1,
          level: 'green | amber | red',
          action: 'Hành động cụ thể cho tháng tiết lệnh này (đúng 12 tháng từ 1..12; ngày Dương lịch tự động lấy từ động cơ)'
        }
      ],
      evidence: [
        'Căn cứ lá số Mục 6 (Đại Vận, Lưu Niên, cơ sở 4 khung giờ trong ngày và các Lưu Nguyệt trọng điểm)'
      ]
    },
    section_7_environment: {
      subtitle: 'Tóm tắt 1 dòng dưới tiêu đề Mục 7',
      nayin_callout: {
        title: 'Vì sao không chỉ nhìn mệnh Nạp Âm năm sinh để chọn màu?',
        body: 'Giải thích bình dị theo sự cân bằng thực tế của cả 8 chữ'
      },
      palettes: [
        {
          title: '1. Ưu tiên dùng: Nhóm Thủy (Bồi sức bền & sự tỉnh táo)',
          badge: 'Khuyên dùng số 1',
          tier: 'good | mid | avoid',
          swatches: [
            { name: 'Xanh dương đậm', hex: '#1B365D' }
          ],
          usage: 'Ứng dụng thực tế (trang phục, xe, đồ dùng, bàn làm việc)',
          reason: 'Lý do hợp theo tiếng Việt đời thường (không lộ thuật ngữ Hỏa Đế Vượng, Dậu Kim ở đây)'
        }
      ],
      directions: [
        { title: 'Hướng ngồi làm việc thuận nhất', body: '...' },
        { title: 'Phương vị thuận khi mở rộng kết nối / đi xa', body: '...' }
      ],
      workspace: [
        'Gợi ý chất liệu, ánh sáng, cách sắp xếp bàn làm việc thực tế, không mê tín (3-4 ý)'
      ],
      evidence: ['Căn cứ lá số Mục 7']
    },
    closing: {
      subtitle: 'Bảng ghi nhớ thực tế để áp dụng ngay',
      do_title: '✓ 5 việc nên ưu tiên ngay',
      do_list: [
        { title: 'Việc nên làm 1 (đúng 5 mục)', body: '...' }
      ],
      avoid_title: '✕ 5 điều nên tránh',
      avoid_list: [
        { title: 'Điều nên tránh 1 (đúng 5 mục)', body: '...' }
      ]
    }
  };
  console.log(JSON.stringify(schemaDoc, null, 2));
}

// === TÍNH TOÁN LÁ SỐ & CẢNH BÁO RANH GIỚI GIỜ SINH ===
function computeChartFromMeta(meta) {
  if (!meta || typeof meta !== 'object') {
    throw new Error('Thiếu khối "meta" trong file JSON đầu vào.');
  }
  const gender = parseGenderArg(meta.gender);
  let payload;
  let cityName = '';
  let cityDisplay = '';

  if (meta.pillars) {
    let rawList = Array.isArray(meta.pillars)
      ? meta.pillars
      : String(meta.pillars).split(/[,;|/]+/).map(s => s.trim()).filter(Boolean);
    if (rawList.length === 1) {
      rawList = String(rawList[0]).trim().split(/\s+/).filter(Boolean);
    }
    if (rawList.length !== 4) {
      throw new Error('meta.pillars phải gồm đúng 4 trụ (Năm, Tháng, Ngày, Giờ).');
    }
    const [y, m, d, h] = rawList.map(parseSinglePillar);
    payload = {
      name: meta.name || '',
      gender,
      input_mode: 'pillars',
      direct_pillars: {
        year: `${y.stem}${y.branch}`,
        month: `${m.stem}${m.branch}`,
        day: `${d.stem}${d.branch}`,
        hour: `${h.stem}${h.branch}`
      },
      direct_birth_year: meta.birth_year || '',
      direct_qiyun_year: meta.qiyun_year || ''
    };
  } else {
    if (!meta.date || !meta.time) {
      throw new Error('meta.date (YYYY-MM-DD) và meta.time (HH:MM) là bắt buộc khi không truyền meta.pillars.');
    }
    let lon = (meta.lon !== undefined && meta.lon !== null && meta.lon !== '') ? Number(meta.lon) : null;
    let tz = meta.tz || '';
    if (meta.city) {
      const found = lookupCity(meta.city);
      if (!found && lon === null && !meta.no_tst) {
        throw new Error(`Không tìm thấy tỉnh/thành "${meta.city}" trong vn_cities.json. Hãy truyền thêm meta.lon và meta.tz.`);
      }
      if (found) {
        cityName = found.name;
        if (lon === null) lon = found.lon;
        if (!tz) tz = found.tz;
        cityDisplay = found.name;
      } else {
        cityName = String(meta.city);
        cityDisplay = String(meta.city);
      }
    }
    const useTst = !meta.no_tst && lon !== null;
    if (!tz) tz = 'Asia/Ho_Chi_Minh';

    payload = {
      name: meta.name || '',
      birthday: String(meta.date).trim(),
      birth_time: String(meta.time).trim(),
      gender,
      is_lunar: Boolean(meta.lunar),
      is_leap: Boolean(meta.leap),
      use_true_solar_time: useTst,
      longitude: lon,
      timezone_id: tz,
      birth_region: cityDisplay
    };
  }

  const res = computePaipan(payload);
  if (!res || !res.ok) {
    throw new Error(`Động cơ lập lá số báo lỗi: ${res ? res.message : 'không rõ nguyên nhân'}`);
  }
  return { chart: res.data, gender, cityName, cityDisplay };
}

function shiftIsoDateTimeMinutes(isoDate, hhmm, deltaMinutes) {
  const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  const tm = /^(\d{2}):(\d{2})$/.exec(hhmm);
  if (!dm || !tm) return null;
  const ms = Date.UTC(+dm[1], +dm[2] - 1, +dm[3], +tm[1], +tm[2], 0) + deltaMinutes * 60000;
  const d = new Date(ms);
  const yyyy = String(d.getUTCFullYear()).padStart(4, '0');
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mi = String(d.getUTCMinutes()).padStart(2, '0');
  return { date: `${yyyy}-${mm}-${dd}`, time: `${hh}:${mi}` };
}

function detectHourBoundary(chart, gender) {
  const b = chart.bazi || {};
  const curHpZh = `${b.hour_pillar?.heavenly_stem || ''}${b.hour_pillar?.earthly_branch || ''}`;
  const curPillarVn = vnPillar(curHpZh);
  const curBranchZh = b.hour_pillar?.earthly_branch || '';
  const curBranchVn = vnBranch(curBranchZh);
  const curWindow = BRANCH_CLOCK_LABEL[curBranchZh] || '';

  const eff = String(chart.effective_time || chart.true_solar_time || '').trim();
  const m = /^(\d{4}-\d{2}-\d{2})\s+(\d{2}):(\d{2})/.exec(eff);
  if (!m || chart.input_mode === 'pillars') {
    return {
      nearBoundary: false,
      currentPillar: curPillarVn,
      currentBranch: curBranchVn,
      currentWindow: curWindow,
      effectiveClock: '',
      boundaryClock: '',
      offsetMin: null,
      direction: '',
      adjacentPillar: '',
      adjacentBranch: '',
      adjacentWindow: ''
    };
  }

  const effDate = m[1];
  const hh = Number(m[2]);
  const mm = Number(m[3]);
  const totalMin = hh * 60 + mm;
  const boundaries = [0, 60, 180, 300, 420, 540, 660, 780, 900, 1020, 1140, 1260, 1380, 1440];

  let bestBoundary = null;
  let bestAbs = Infinity;
  let signedDiff = 0;

  for (const bMin of boundaries) {
    const diff = totalMin - bMin;
    const abs = Math.abs(diff);
    if (abs < bestAbs) {
      bestAbs = abs;
      bestBoundary = bMin;
      signedDiff = diff;
    }
  }

  const effClock = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  if (bestAbs > 20 || bestBoundary === null) {
    return {
      nearBoundary: false,
      currentPillar: curPillarVn,
      currentBranch: curBranchVn,
      currentWindow: curWindow,
      effectiveClock: effClock,
      boundaryClock: '',
      offsetMin: bestAbs,
      direction: '',
      adjacentPillar: '',
      adjacentBranch: '',
      adjacentWindow: ''
    };
  }

  // Lấy thời điểm phía bên kia ranh giới để tính chính xác trụ giờ kế cận (kể cả qua 00:00 Tảo/Vãn Tý)
  const targetOffsetFromMidnight = signedDiff >= 0 ? (bestBoundary - 15) : (bestBoundary + 15);
  const deltaFromCurrent = targetOffsetFromMidnight - totalMin;
  const adjDt = shiftIsoDateTimeMinutes(effDate, effClock, deltaFromCurrent);

  let adjPillarVn = '';
  let adjBranchVn = '';
  let adjWindow = '';
  if (adjDt) {
    const adjRes = computePaipan({
      birthday: adjDt.date,
      birth_time: adjDt.time,
      gender,
      is_lunar: false,
      use_true_solar_time: false
    });
    if (adjRes && adjRes.ok && adjRes.data?.bazi?.hour_pillar) {
      const hp = adjRes.data.bazi.hour_pillar;
      adjPillarVn = vnPillar(`${hp.heavenly_stem}${hp.earthly_branch}`);
      adjBranchVn = vnBranch(hp.earthly_branch);
      adjWindow = BRANCH_CLOCK_LABEL[hp.earthly_branch] || '';
    }
  }

  const bHour = (bestBoundary % 1440) / 60;
  const boundaryClock = `${String(bHour).padStart(2, '0')}:00`;

  return {
    nearBoundary: true,
    currentPillar: curPillarVn,
    currentBranch: curBranchVn,
    currentWindow: curWindow,
    effectiveClock: effClock,
    boundaryClock,
    offsetMin: bestAbs,
    direction: signedDiff >= 0 ? 'after' : 'before',
    adjacentPillar: adjPillarVn,
    adjacentBranch: adjBranchVn,
    adjacentWindow: adjWindow
  };
}

// === CÁC HÀM DỰNG KHỐI HTML ===
function renderFormattedItem(item) {
  if (typeof item === 'string') {
    return formatInline(item);
  }
  if (item && typeof item === 'object') {
    const t = item.title || item.label || '';
    const b = item.body || item.text || '';
    if (t && b) {
      const sep = /[:?.!]$/.test(String(t).trim()) ? '' : ':';
      return `<strong>${formatInline(t)}${sep}</strong> ${formatInline(b)}`;
    }
    return formatInline(t || b);
  }
  return '';
}

function renderEvidenceDrawer(summaryLabel, items) {
  if (!Array.isArray(items) || items.length === 0) return '';
  const lis = items.map(it => `<li>${renderFormattedItem(it)}</li>`).join('\n            ');
  return `<details class="evidence-box basis-drawer">
        <summary>${escapeHtml(summaryLabel)}</summary>
        <div class="basis-body">
          <ul>
            ${lis}
          </ul>
        </div>
      </details>`;
}

function renderElementChip(charZh, isStem) {
  const elemZh = isStem ? STEM_ELEMENT_ZH[charZh] : STEM_ELEMENT_ZH[BRANCH_MAIN_STEM_ZH[charZh]];
  const meta = ELEMENT_META[elemZh] || ELEMENT_META['金'];
  const nameVn = isStem ? vnStem(charZh) : vnBranch(charZh);
  return `<div class="el-chip ${meta.cls}"><span>${escapeHtml(nameVn)}</span><small>${escapeHtml(meta.vn)}</small></div>`;
}

function renderElementInlineBadge(charZh, isStem) {
  const elemZh = isStem ? STEM_ELEMENT_ZH[charZh] : STEM_ELEMENT_ZH[BRANCH_MAIN_STEM_ZH[charZh]];
  const meta = ELEMENT_META[elemZh] || ELEMENT_META['金'];
  const nameVn = isStem ? vnStem(charZh) : vnBranch(charZh);
  return `<span class="el-badge ${meta.cls}">${escapeHtml(nameVn)} (${escapeHtml(meta.vn)})</span>`;
}

function buildFourPillarsCardHtml(chart) {
  const b = chart.bazi || {};
  const yp = b.year_pillar || {};
  const mp = b.month_pillar || {};
  const dp = b.day_pillar || {};
  const hp = b.hour_pillar || {};

  const fmtHidden = (arr) => (arr || [])
    .map(h => `${escapeHtml(vnStem(h.stem))} (${escapeHtml(vnShiShen(h.shi_shen))}, ${escapeHtml(HIDDEN_LABEL_VN[h.label] || h.label)})`)
    .join('<br />');
  const fmtShenSha = (key) => {
    const list = (chart.shen_sha?.[key] || []).map(vnShenSha);
    return list.length ? escapeHtml(list.join(', ')) : 'Không có';
  };

  const qyAge = chart.qiyun?.year ? `${chart.qiyun.year} tuổi mụ` : 'Chưa rõ';
  const firstEv = chart.da_yun?.[0]?.start_event;
  const jyNote = firstEv
    ? `Giao vận tiết ${vnTerm(firstEv.term)} (${formatSolarDateVN(firstEv.date)}, giờ ${vnBranch(firstEv.hour_branch)})`
    : '';

  const auxParts = [];
  if (chart.taiyuan) auxParts.push(`<strong>Thai Nguyên:</strong> ${escapeHtml(vnPillar(chart.taiyuan))} (${escapeHtml(vnNaYin(chart.taiyuan_nayin))})`);
  if (chart.minggong) auxParts.push(`<strong>Mệnh Cung:</strong> ${escapeHtml(vnPillar(chart.minggong))} (${escapeHtml(vnNaYin(chart.minggong_nayin))})`);
  if (chart.shenggong) auxParts.push(`<strong>Thân Cung:</strong> ${escapeHtml(vnPillar(chart.shenggong))} (${escapeHtml(vnNaYin(chart.shenggong_nayin))})`);
  if (chart.taixi) auxParts.push(`<strong>Thai Tức:</strong> ${escapeHtml(vnPillar(chart.taixi))} (${escapeHtml(vnNaYin(chart.taixi_nayin))})`);

  return `<div class="bazi-board" aria-label=" Sơ đồ 4 trụ lá số">
        <div class="bazi-zone zone-outer">
          <div class="zone-head">
            <span class="zone-title">Bên ngoài · Xã hội (Năm – Tháng)</span>
            <span class="zone-caption">Gia đình gốc · Nghề nghiệp · Đối tác</span>
          </div>
          <div class="pillar-pair">
            <div class="pillar-col">
              <div class="pillar-label">Trụ Năm</div>
              <div class="pillar-stack">
                ${renderElementChip(yp.heavenly_stem, true)}
                ${renderElementChip(yp.earthly_branch, false)}
              </div>
              <div class="pillar-role">Gốc gác &amp; Nếp nhà<br />(1–18 tuổi)</div>
            </div>
            <div class="pillar-col">
              <div class="pillar-label">Trụ Tháng</div>
              <div class="pillar-stack">
                ${renderElementChip(mp.heavenly_stem, true)}
                ${renderElementChip(mp.earthly_branch, false)}
              </div>
              <div class="pillar-role">Công việc &amp; Môi trường<br />(18–35 tuổi)</div>
            </div>
          </div>
        </div>

        <div class="bazi-zone zone-inner">
          <div class="zone-head">
            <span class="zone-title">Bản thân &amp; Gia đình (Ngày – Giờ)</span>
            <span class="zone-caption">Cốt lõi bản thân · Tổ ấm riêng · Hậu vận</span>
          </div>
          <div class="pillar-pair">
            <div class="pillar-col is-day-master">
              <div class="pillar-label">★ Trụ Ngày · Bản mệnh</div>
              <div class="pillar-stack">
                ${renderElementChip(dp.heavenly_stem, true)}
                ${renderElementChip(dp.earthly_branch, false)}
              </div>
              <div class="pillar-role">Bản thân &amp; Bạn đời<br />(35–55 tuổi)</div>
            </div>
            <div class="pillar-col">
              <div class="pillar-label">Trụ Giờ</div>
              <div class="pillar-stack">
                ${renderElementChip(hp.heavenly_stem, true)}
                ${renderElementChip(hp.earthly_branch, false)}
              </div>
              <div class="pillar-role">Thành quả &amp; Con cái<br />(Từ 55 tuổi)</div>
            </div>
          </div>
        </div>
      </div>

      <details class="evidence-box basis-drawer" style="margin-top:0;margin-bottom:22px;">
        <summary>Xem bảng thông số kỹ thuật Tứ Trụ (Thập Thần, Tàng Can, Nạp Âm, Trường Sinh, Thần Sát)</summary>
        <div class="basis-body">
          <div class="table-wrap" style="margin:4px 0 10px;">
            <table>
              <thead>
                <tr>
                  <th>Hạng mục</th>
                  <th class="text-center">Trụ Năm (Tân vị)</th>
                  <th class="text-center">Trụ Tháng (Tân vị)</th>
                  <th class="text-center">Trụ Ngày (Chủ vị)</th>
                  <th class="text-center">Trụ Giờ (Chủ vị)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Thập Thần Thiên Can</strong></td>
                  <td class="text-center">${escapeHtml(vnShiShen(chart.shi_shen?.year_stem))}</td>
                  <td class="text-center">${escapeHtml(vnShiShen(chart.shi_shen?.month_stem))}</td>
                  <td class="text-center"><strong>Nhật Chủ</strong></td>
                  <td class="text-center">${escapeHtml(vnShiShen(chart.shi_shen?.hour_stem))}</td>
                </tr>
                <tr>
                  <td><strong>Thiên Can</strong></td>
                  <td class="text-center">${renderElementInlineBadge(yp.heavenly_stem, true)}</td>
                  <td class="text-center">${renderElementInlineBadge(mp.heavenly_stem, true)}</td>
                  <td class="text-center">${renderElementInlineBadge(dp.heavenly_stem, true)}</td>
                  <td class="text-center">${renderElementInlineBadge(hp.heavenly_stem, true)}</td>
                </tr>
                <tr>
                  <td><strong>Địa Chi</strong></td>
                  <td class="text-center">${renderElementInlineBadge(yp.earthly_branch, false)}</td>
                  <td class="text-center">${renderElementInlineBadge(mp.earthly_branch, false)}</td>
                  <td class="text-center">${renderElementInlineBadge(dp.earthly_branch, false)}</td>
                  <td class="text-center">${renderElementInlineBadge(hp.earthly_branch, false)}</td>
                </tr>
                <tr>
                  <td><strong>Thập Thần Bản Khí Chi</strong></td>
                  <td class="text-center">${escapeHtml(vnShiShen(chart.shi_shen?.year_branch))}</td>
                  <td class="text-center">${escapeHtml(vnShiShen(chart.shi_shen?.month_branch))}</td>
                  <td class="text-center">${escapeHtml(vnShiShen(chart.shi_shen?.day_branch))}</td>
                  <td class="text-center">${escapeHtml(vnShiShen(chart.shi_shen?.hour_branch))}</td>
                </tr>
                <tr>
                  <td><strong>Tàng Can</strong></td>
                  <td class="text-center">${fmtHidden(chart.hidden_stems?.year)}</td>
                  <td class="text-center">${fmtHidden(chart.hidden_stems?.month)}</td>
                  <td class="text-center">${fmtHidden(chart.hidden_stems?.day)}</td>
                  <td class="text-center">${fmtHidden(chart.hidden_stems?.hour)}</td>
                </tr>
                <tr>
                  <td><strong>Nạp Âm</strong></td>
                  <td class="text-center">${escapeHtml(vnNaYin(chart.nayin?.year))}</td>
                  <td class="text-center">${escapeHtml(vnNaYin(chart.nayin?.month))}</td>
                  <td class="text-center">${escapeHtml(vnNaYin(chart.nayin?.day))}</td>
                  <td class="text-center">${escapeHtml(vnNaYin(chart.nayin?.hour))}</td>
                </tr>
                <tr>
                  <td><strong>Trường Sinh / Tự Tọa</strong></td>
                  <td class="text-center">${escapeHtml(vnChangSheng(chart.xing_yun?.year))} / ${escapeHtml(vnChangSheng(chart.zi_zuo?.year))}</td>
                  <td class="text-center">${escapeHtml(vnChangSheng(chart.xing_yun?.month))} / ${escapeHtml(vnChangSheng(chart.zi_zuo?.month))}</td>
                  <td class="text-center">${escapeHtml(vnChangSheng(chart.xing_yun?.day))} / ${escapeHtml(vnChangSheng(chart.zi_zuo?.day))}</td>
                  <td class="text-center">${escapeHtml(vnChangSheng(chart.xing_yun?.hour))} / ${escapeHtml(vnChangSheng(chart.zi_zuo?.hour))}</td>
                </tr>
                <tr>
                  <td><strong>Tuần Không</strong></td>
                  <td class="text-center">${escapeHtml(vnPairBranches(chart.kong_wang?.year))}</td>
                  <td class="text-center">${escapeHtml(vnPairBranches(chart.kong_wang?.month))}</td>
                  <td class="text-center">${escapeHtml(vnPairBranches(chart.kong_wang?.day))}</td>
                  <td class="text-center">${escapeHtml(vnPairBranches(chart.kong_wang?.hour))}</td>
                </tr>
                <tr>
                  <td><strong>Thần Sát</strong></td>
                  <td class="text-center">${fmtShenSha('year')}</td>
                  <td class="text-center">${fmtShenSha('month')}</td>
                  <td class="text-center">${fmtShenSha('day')}</td>
                  <td class="text-center">${fmtShenSha('hour')}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style="margin:0;font-size:0.86rem;color:var(--text-muted);">
            ${auxParts.join(' · ')}${auxParts.length ? ' · ' : ''}<strong>Khởi vận Manh Phái:</strong> ${escapeHtml(qyAge)}${jyNote ? ` (${escapeHtml(jyNote)})` : ''}.
          </p>
        </div>
      </details>`;
}

function computeElementStats(chart, targetYear) {
  const b = chart.bazi || {};
  const stems = [
    b.year_pillar?.heavenly_stem,
    b.month_pillar?.heavenly_stem,
    b.day_pillar?.heavenly_stem,
    b.hour_pillar?.heavenly_stem
  ];
  const branches = [
    b.year_pillar?.earthly_branch,
    b.month_pillar?.earthly_branch,
    b.day_pillar?.earthly_branch,
    b.hour_pillar?.earthly_branch
  ];
  const hiddenByPos = [
    chart.hidden_stems?.year || [],
    chart.hidden_stems?.month || [],
    chart.hidden_stems?.day || [],
    chart.hidden_stems?.hour || []
  ];

  // Năm trọng điểm (Lưu Niên) tăng hành nào?
  const stemsOrder = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  const branchesOrder = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  const yrStem = stemsOrder[((targetYear - 4) % 10 + 10) % 10];
  const yrBranch = branchesOrder[((targetYear - 4) % 12 + 12) % 12];
  const yrPillarVn = vnPillar(`${yrStem}${yrBranch}`);
  const yrBoost = { '金': 0, '木': 0, '水': 0, '火': 0, '土': 0 };
  if (STEM_ELEMENT_ZH[yrStem]) yrBoost[STEM_ELEMENT_ZH[yrStem]]++;
  if (STEM_ELEMENT_ZH[BRANCH_MAIN_STEM_ZH[yrBranch]]) yrBoost[STEM_ELEMENT_ZH[BRANCH_MAIN_STEM_ZH[yrBranch]]]++;

  const dmElem = chart.day_master?.element || STEM_ELEMENT_ZH[b.day_pillar?.heavenly_stem] || '';
  const order = ['金', '木', '水', '火', '土'];

  return order.map(elemZh => {
    const meta = ELEMENT_META[elemZh];
    const stemCount = stems.filter(s => STEM_ELEMENT_ZH[s] === elemZh).length;
    const branchMainCount = branches.filter(br => STEM_ELEMENT_ZH[BRANCH_MAIN_STEM_ZH[br]] === elemZh).length;
    const total = stemCount + branchMainCount;
    let hiddenBranchCount = 0;
    for (const hList of hiddenByPos) {
      if (hList.some(h => h.element === elemZh)) hiddenBranchCount++;
    }
    const isDm = dmElem === elemZh;

    let rootNote = '';
    if (total === 0 && hiddenBranchCount === 0) {
      rootNote = '0/8 chữ (khuyết trong tứ trụ)';
    } else if (total === 0 && hiddenBranchCount > 0) {
      rootNote = `Ẩn trong ${hiddenBranchCount} chi`;
    } else if (branchMainCount === 0 && hiddenBranchCount === 0) {
      rootNote = `Chỉ nổi ở Can · 0 gốc Địa Chi`;
    } else if (branchMainCount === 0 && hiddenBranchCount > 0) {
      rootNote = `Nổi ở Can · Gốc phụ ẩn (${hiddenBranchCount} chi)`;
    } else if (branchMainCount >= 2) {
      rootNote = `Gốc Địa Chi vững (${branchMainCount} chi)`;
    } else {
      rootNote = `Có gốc Địa Chi (1 chi)`;
    }

    const boost = yrBoost[elemZh] || 0;
    const yearNote = boost >= 2
      ? `+ Năm ${targetYear} (${yrPillarVn}) tăng mạnh`
      : (boost === 1 ? `+ Năm ${targetYear} (${yrPillarVn}) bồi thêm` : '');

    return {
      elemZh,
      vn: meta.vn,
      cls: meta.cls,
      fill: meta.fill,
      organ: meta.organ,
      stemCount,
      branchMainCount,
      total,
      isDm,
      rootNote,
      yearNote,
      pct: Math.min(100, Math.max(10, Math.round((total / 4) * 100)))
    };
  });
}

function buildFiveElementPanelHtml(stats, targetYear, balanceNote) {
  const itemsHtml = stats.map(st => {
    const dmTag = st.isDm ? ' · ★ Bản mệnh' : '';
    const yrLine = st.yearNote ? `<div class="wx-note" style="color:var(--gold);font-weight:700;">${escapeHtml(st.yearNote)}</div>` : '';
    return `<div class="wx-item${st.isDm ? ' is-dm' : ''}">
          <div class="wx-top">
            <span class="el-badge ${st.cls}">${escapeHtml(st.vn)}${escapeHtml(dmTag)}</span>
            <span class="wx-count">${st.total}/8 chữ</span>
          </div>
          <div class="wx-track" aria-hidden="true">
            <div class="wx-fill ${st.fill}" style="width:${st.pct}%;"></div>
          </div>
          <div class="wx-note">${escapeHtml(st.rootNote)}</div>
          ${yrLine}
          <div class="wx-organ">${escapeHtml(st.organ)}</div>
        </div>`;
  }).join('\n        ');

  const noteHtml = balanceNote
    ? `<p style="margin:12px 0 0;font-size:0.9rem;color:var(--text-muted);">${formatInline(balanceNote)}</p>`
    : '';

  return `<div class="wx-panel">
        <div class="wx-head">
          <span class="wx-title">Cân bằng Ngũ Hành trên 8 chữ gốc &amp; nhịp năm ${targetYear}</span>
          <span class="wx-sub">4 Thiên Can + 4 Địa Chi (kèm độ vững gốc rễ)</span>
        </div>
        <div class="wx-grid">
          ${itemsHtml}
        </div>
        ${noteHtml}
      </div>`;
}

function buildCompactFiveElementStripHtml(stats) {
  const badges = stats.map(st => {
    const rootShort = st.branchMainCount === 0 ? ' (0 gốc Chi)' : '';
    const dmShort = st.isDm ? ' ★' : '';
    return `<span class="el-badge ${st.cls}">${escapeHtml(st.vn)}${dmShort}: ${st.total}/8${escapeHtml(rootShort)}</span>`;
  }).join(' ');
  return `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0 16px;">
        <span style="font-size:0.86rem;font-weight:700;color:var(--text-muted);">Phân bổ 8 chữ:</span>
        ${badges}
      </div>`;
}

function buildBoundaryAndVerifyHtml(overview, boundary, cityDisplay, rawTime) {
  const items = overview.verify_items || [];
  let boundaryBannerHtml = '';

  if (boundary.nearBoundary) {
    const cityTxt = cityDisplay ? ` tại ${escapeHtml(cityDisplay)}` : '';
    const dirTxt = boundary.direction === 'after'
      ? `đã bước qua mốc <strong>${escapeHtml(boundary.boundaryClock)}</strong> được <strong>${boundary.offsetMin} phút</strong>`
      : `còn cách mốc <strong>${escapeHtml(boundary.boundaryClock)}</strong> đúng <strong>${boundary.offsetMin} phút</strong>`;
    const adjTxt = boundary.adjacentPillar
      ? ` (giáp ranh với <strong>giờ ${escapeHtml(boundary.adjacentPillar)}</strong>, khung ${escapeHtml(boundary.adjacentWindow)})`
      : '';
    boundaryBannerHtml = `<div class="callout callout-amber" style="margin-bottom:14px;">
        <strong style="color:var(--amber-fg);">Lưu ý giờ sinh sát mốc chuyển canh:</strong>
        Giờ đồng hồ <strong>${escapeHtml(rawTime || '')}</strong> quy đổi sang giờ mặt trời thực tế${cityTxt} là <strong>${escapeHtml(boundary.effectiveClock)}</strong>, thuộc <strong>giờ ${escapeHtml(boundary.currentPillar)}</strong> (${escapeHtml(boundary.currentWindow)}) nhưng ${dirTxt}${adjTxt}. Anh/chị hãy nhấp đánh dấu các trải nghiệm khớp thực tế dưới đây để xác nhận chắc chắn giờ sinh.
      </div>`;
  } else if (overview.verify_intro) {
    boundaryBannerHtml = `<p style="font-size:0.94rem;color:var(--text-muted);margin-bottom:10px;">${formatInline(overview.verify_intro)}</p>`;
  }

  const total = items.length;
  const buttonsHtml = items.map((it, idx) => {
    const title = it.title ? `${idx + 1}. ${it.title}` : `Dấu hiệu ${idx + 1}`;
    const body = it.body || (typeof it === 'string' ? it : '');
    const inner = it.title
      ? `<strong>${formatInline(title)}:</strong> ${formatInline(body)}`
      : `<strong>${idx + 1}.</strong> ${formatInline(body)}`;
    return `<button type="button" class="check-item" aria-pressed="false" data-idx="${idx}">
          <span class="check-box" aria-hidden="true">✓</span>
          <span>${inner}</span>
        </button>`;
  }).join('\n        ');

  let fallbackText = '';
  if (overview.low_score_hint) {
    fallbackText = formatInline(overview.low_score_hint);
  } else if (boundary.nearBoundary && boundary.adjacentPillar) {
    fallbackText = `<strong>Khi khớp từ 2/${total} dấu hiệu trở xuống:</strong> Vì giờ mặt trời thực tế (<strong>${escapeHtml(boundary.effectiveClock)}</strong>) chỉ cách ranh giới <strong>${escapeHtml(boundary.boundaryClock)}</strong> đúng <strong>${boundary.offsetMin} phút</strong>, nếu đa số dấu hiệu trên chưa khớp thì đồng hồ lúc sinh có thể lệch nhẹ sang <strong>giờ ${escapeHtml(boundary.adjacentPillar)} (${escapeHtml(boundary.adjacentWindow)})</strong>. Khi đó nên đối chiếu thêm lá số giờ ${escapeHtml(boundary.adjacentPillar)}.`;
  } else {
    fallbackText = `<strong>Khi khớp từ 2/${total} dấu hiệu trở xuống:</strong> Nên kiểm tra lại giờ sinh ghi nhận từ gia đình hoặc giấy chứng sinh để đối chiếu thêm canh giờ liền kề.`;
  }

  return `<h3 class="subhead">Kiểm chứng nhanh ${total} dấu hiệu quá khứ (xác nhận giờ ${escapeHtml(boundary.currentPillar)})</h3>
      ${boundaryBannerHtml}
      <div class="verify-bar">
        <div class="verify-score" id="verifyScore">Đã đánh dấu khớp: 0 / ${total} dấu hiệu</div>
        <div class="verify-status" id="verifyStatus">Mục tiêu: Khớp từ 4/${total} ý để xác nhận giờ ${escapeHtml(boundary.currentPillar)}</div>
      </div>
      <div class="check-list" id="verifyList">
        ${buttonsHtml}
      </div>
      <div class="verify-fallback" id="verifyFallback">${fallbackText}</div>`;
}

function buildSection1Html(sec1) {
  const traitsHtml = (sec1.traits || []).map(it => `<li>${renderFormattedItem(it)}</li>`).join('\n        ');
  let careerHtml = '';
  if (Array.isArray(sec1.career_groups) && sec1.career_groups.length > 0) {
    const cgTitle = sec1.career_groups_title || '5 nhóm lĩnh vực & vai trò phát huy mạnh nhất';
    const cgIntro = sec1.career_groups_intro
      ? `<p style="margin-bottom:12px;color:var(--text-muted);font-size:0.94rem;">${formatInline(sec1.career_groups_intro)}</p>`
      : '';
    const cards = sec1.career_groups.map((cg, idx) => {
      const t = cg.title || `Nhóm ${idx + 1}`;
      const b = cg.body || '';
      return `<article class="card">
          <div class="card-num">Nhóm ngành 0${idx + 1}</div>
          <h4>${formatInline(t)}</h4>
          <p>${formatInline(b)}</p>
        </article>`;
    }).join('\n        ');
    careerHtml = `<h3 class="subhead">${escapeHtml(cgTitle)}</h3>
      ${cgIntro}
      <div class="grid-2">
        ${cards}
      </div>`;
  }

  return `<!-- MỤC 1 -->
    <section class="section reveal" id="muc-1">
      <div class="sec-head">
        <div class="sec-badge">01</div>
        <div>
          <h2>Tính Cách Gốc, Vai Trò &amp; Lĩnh Vực Hợp Lá Số</h2>
          <div class="sec-sub">${escapeHtml(sec1.subtitle || '')}</div>
        </div>
      </div>
      <ul>
        ${traitsHtml}
      </ul>
      ${careerHtml}
      ${renderEvidenceDrawer('Xem căn cứ lá số (Mục 1)', sec1.evidence)}
    </section>`;
}

function buildSection2Html(sec2) {
  const cards = (sec2.cards || []).map(c => `<article class="card">
          <h4>${formatInline(c.title || '')}</h4>
          <p>${formatInline(c.body || '')}</p>
        </article>`).join('\n        ');

  return `<!-- MỤC 2 -->
    <section class="section reveal" id="muc-2">
      <div class="sec-head">
        <div class="sec-badge">02</div>
        <div>
          <h2>Cách Học Hỏi, Ra Quyết Định &amp; Phản Ứng Khi Gặp Áp Lực</h2>
          <div class="sec-sub">${escapeHtml(sec2.subtitle || '')}</div>
        </div>
      </div>
      <div class="grid-2">
        ${cards}
      </div>
      ${renderEvidenceDrawer('Xem căn cứ lá số (Mục 2)', sec2.evidence)}
    </section>`;
}

function buildSection3Html(sec3) {
  const inflows = (sec3.inflows || []).map(it => `<li>${renderFormattedItem(it)}</li>`).join('\n            ');
  const outflows = (sec3.outflows || []).map(it => `<li>${renderFormattedItem(it)}</li>`).join('\n            ');
  const inIntro = sec3.inflow_intro ? `<p style="margin-bottom:10px;">${formatInline(sec3.inflow_intro)}</p>` : '';
  const outIntro = sec3.outflow_intro ? `<p style="margin-bottom:10px;">${formatInline(sec3.outflow_intro)}</p>` : '';

  return `<!-- MỤC 3 -->
    <section class="section reveal" id="muc-3">
      <div class="sec-head">
        <div class="sec-badge">03</div>
        <div>
          <h2>Tiền Bạc: Nguồn Thu Bền &amp; Điểm Dễ Thất Thoát</h2>
          <div class="sec-sub">${escapeHtml(sec3.subtitle || '')}</div>
        </div>
      </div>
      <div class="grid-2">
        <div class="card" style="border-left:4px solid var(--green-bar);">
          <h4>${escapeHtml(sec3.inflow_title || 'Tiền thuận vào từ đâu nhất')}</h4>
          ${inIntro}
          <ol style="margin:0;">
            ${inflows}
          </ol>
        </div>
        <div class="card" style="border-left:4px solid var(--red-bar);">
          <h4>${escapeHtml(sec3.outflow_title || 'Tình huống đặc thù dễ làm hụt tiền')}</h4>
          ${outIntro}
          <ol style="margin:0;">
            ${outflows}
          </ol>
        </div>
      </div>
      ${renderEvidenceDrawer('Xem căn cứ lá số (Mục 3)', sec3.evidence)}
    </section>`;
}

function buildSection4Html(sec4) {
  const svh = (sec4.social_vs_home || []).map(it => `<li>${renderFormattedItem(it)}</li>`).join('\n            ');
  const prt = (sec4.partners || []).map(it => `<li>${renderFormattedItem(it)}</li>`).join('\n            ');
  const fam = (sec4.family_notes || []).map(it => `<li>${renderFormattedItem(it)}</li>`).join('\n          ');

  return `<!-- MỤC 4 -->
    <section class="section reveal" id="muc-4">
      <div class="sec-head">
        <div class="sec-badge">04</div>
        <div>
          <h2>Ngoài Xã Hội, Cộng Sự &amp; Người Thân Trong Nhà</h2>
          <div class="sec-sub">${escapeHtml(sec4.subtitle || '')}</div>
        </div>
      </div>
      <div class="grid-2" style="margin-bottom:16px;">
        <article class="card">
          <h4>Ngoài xã hội khác gì khi về nhà</h4>
          <ul style="margin:0;">
            ${svh}
          </ul>
        </article>
        <article class="card">
          <h4>Kiểu cộng sự nâng đỡ &amp; kiểu người dễ làm hao sức</h4>
          <ul style="margin:0;">
            ${prt}
          </ul>
        </article>
      </div>
      <div class="callout callout-gold">
        <h4 style="margin:0 0 8px;color:var(--text-primary);">${escapeHtml(sec4.family_title || 'Bạn đời, con cái & sức khỏe người thân')}</h4>
        <ul style="margin:0;">
          ${fam}
        </ul>
      </div>
      ${renderEvidenceDrawer('Xem căn cứ lá số (Mục 4)', sec4.evidence)}
    </section>`;
}

function buildSection5Html(sec5, elementStats, targetYear) {
  const sens = (sec5.sensitive_points || []).map(it => `<li>${renderFormattedItem(it)}</li>`).join('\n            ');
  const habits = (sec5.habits || []).map(it => `<li>${renderFormattedItem(it)}</li>`).join('\n            ');

  return `<!-- MỤC 5 -->
    <section class="section reveal" id="muc-5">
      <div class="sec-head">
        <div class="sec-badge">05</div>
        <div>
          <h2>Sức Khỏe Theo Tạng Người &amp; Nếp Sinh Hoạt</h2>
          <div class="sec-sub">${escapeHtml(sec5.subtitle || '')}</div>
        </div>
      </div>
      <div class="callout callout-blue">
        <p style="margin:0;font-size:0.93rem;"><em>Nội dung dưới đây mang tính tham khảo dự phòng theo quy luật cân bằng của lá số, không thay thế chẩn đoán y khoa; khi có triệu chứng bất thường, anh/chị nên khám bác sĩ chuyên khoa.</em></p>
      </div>
      ${buildFiveElementPanelHtml(elementStats, targetYear, sec5.balance_note)}
      <div class="grid-2">
        <div class="card">
          <h4>3 vùng cơ thể dễ lên tiếng sớm nhất</h4>
          <ol style="margin:0;">
            ${sens}
          </ol>
        </div>
        <div class="card">
          <h4>Nếp sinh hoạt thiết thực hợp tạng người</h4>
          <ul style="margin:0;">
            ${habits}
          </ul>
        </div>
      </div>
      ${renderEvidenceDrawer('Xem căn cứ lá số (Mục 5)', sec5.evidence)}
    </section>`;
}

function lookupYearEngineMeta(chart, yr) {
  const stemsOrder = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  const branchesOrder = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  const fallbackGanZhi = `${stemsOrder[((yr - 4) % 10 + 10) % 10]}${branchesOrder[((yr - 4) % 12 + 12) % 12]}`;

  const effYear = chart.effective_time && /^\d{4}/.test(chart.effective_time)
    ? Number(chart.effective_time.slice(0, 4))
    : Number(chart.birth_year || 0);

  let foundDy = null;
  let foundLn = null;
  for (const dy of chart.da_yun || []) {
    for (const ln of dy.liu_nian || []) {
      if (Number(ln.year) === Number(yr)) {
        foundDy = dy;
        foundLn = ln;
        break;
      }
    }
    if (foundLn) break;
  }

  const ganzhiVn = vnPillar(foundLn?.ganzhi || fallbackGanZhi);
  const calAge = effYear ? (yr - effYear) : null;
  const rawVirtual = foundLn?.age ? Number(String(foundLn.age).replace(/\D+/g, '')) : (calAge !== null ? calAge + 1 : null);
  const ageDisplay = (calAge !== null && rawVirtual !== null)
    ? `${calAge} tuổi · ${rawVirtual} tuổi mụ`
    : (rawVirtual ? `${rawVirtual} tuổi mụ` : 'Chưa rõ');

  let phaseDisplay = '';
  let handoverBadge = '';
  if (foundDy && foundLn) {
    const dyVn = vnPillar(foundDy.pillar);
    const activePart = foundLn.active_dayun_component === 'stem'
      ? `Nhịp Can ${vnStem(foundDy.heavenly_stem)}`
      : `Nhịp Chi ${vnBranch(foundDy.earthly_branch)}`;
    phaseDisplay = `Vận ${dyVn} · ${activePart}`;

    if (foundLn.is_transition_year && foundLn.transition_event) {
      const tev = foundLn.transition_event;
      const termName = vnTerm(tev.term);
      const dateStr = formatSolarDateVN(tev.date);
      const winStart = tev.window_start ? tev.window_start.split(' ')[1] : '';
      const winEnd = tev.window_end ? tev.window_end.split(' ')[1] : '';
      const timeRange = (winStart && winEnd) ? `, ${winStart}–${winEnd}` : '';
      handoverBadge = `<div class="handover-pill">Giao vận: Tiết ${escapeHtml(termName)} ${escapeHtml(dateStr)}${escapeHtml(timeRange)}</div>`;
    }
  }

  return { ganzhiVn, ageDisplay, phaseDisplay, handoverBadge, isTransition: Boolean(foundLn?.is_transition_year) };
}

function buildSection6Html(sec6, chart, targetYear) {
  const adapter = new LocalChartAdapter();
  const dayStem = chart.bazi?.day_pillar?.heavenly_stem;
  const flowMonths = adapter.buildFlowMonths(targetYear, dayStem);

  // 6.1 5-Year Timeline
  const fiveYearsInput = sec6.five_years || [];
  const fiveYearRows = [];
  for (let offset = 0; offset < 5; offset++) {
    const yr = targetYear + offset;
    const item = fiveYearsInput.find(x => Number(x.year) === yr) || fiveYearsInput[offset] || {};
    const ym = lookupYearEngineMeta(chart, yr);
    const isPeak = Boolean(item.is_peak || ym.isTransition);
    const themePrefix = isPeak && !String(item.theme || '').includes('★') ? '★ ' : '';
    const phaseSub = ym.phaseDisplay
      ? `<div style="font-size:0.79rem;color:var(--text-muted);margin-top:2px;">${escapeHtml(ym.phaseDisplay)}</div>`
      : '';

    fiveYearRows.push(`<tr${isPeak ? ' class="tr-peak"' : ''}>
              <td class="text-center">
                <strong>${yr} · ${escapeHtml(ym.ganzhiVn)}</strong>
                ${phaseSub}
                ${ym.handoverBadge}
              </td>
              <td class="text-center" style="white-space:nowrap;">${escapeHtml(ym.ageDisplay)}</td>
              <td><strong>${escapeHtml(themePrefix)}${formatInline(item.theme || '')}</strong></td>
              <td>${formatInline(item.focus || '')}</td>
            </tr>`);
  }

  const horizonHtml = sec6.horizon_note
    ? `<p style="font-size:0.92rem;color:var(--text-muted);"><em>${formatInline(sec6.horizon_note)}</em></p>`
    : '';

  // 6.2 Daily Work Windows
  let dailyHtml = '';
  if (Array.isArray(sec6.daily_windows) && sec6.daily_windows.length > 0) {
    const cards = sec6.daily_windows.map(dw => {
      const star = dw.highlight && !String(dw.time || '').includes('★') ? '★ ' : '';
      return `<div class="clock-card${dw.highlight ? ' is-gold' : ''}">
          <div class="clock-time">${escapeHtml(star)}${escapeHtml(dw.time || '')}</div>
          <p style="margin:0;font-size:0.91rem;">${formatInline(dw.body || '')}</p>
        </div>`;
    }).join('\n        ');
    dailyHtml = `<h3 class="subhead">6.2. Khung giờ làm việc &amp; nghỉ ngơi hợp nhịp sinh học</h3>
      <div class="grid-4">
        ${cards}
      </div>`;
  }

  // 6.3 12 Lưu Nguyệt (Exact Start -> End Solar Dates from Engine)
  const monthsProse = sec6.months || [];
  const counts = { green: 0, amber: 0, red: 0 };
  const levelMeta = {
    green: { label: '🟢 Thuận lợi', tagCls: 'tag-green' },
    amber: { label: '🟡 Làm chắc', tagCls: 'tag-amber' },
    red: { label: '🔴 Cẩn trọng', tagCls: 'tag-red' }
  };

  const gridCardsHtml = [];
  const tableRowsHtml = [];

  for (let i = 0; i < 12; i++) {
    const mNum = i + 1;
    const fm = flowMonths[i];
    const mp = monthsProse.find(x => Number(x.month) === mNum) || monthsProse[i] || {};
    const lvl = ['green', 'amber', 'red'].includes(mp.level) ? mp.level : 'amber';
    counts[lvl]++;

    const dateRange = fm
      ? formatDateRangeVN(fm.start_event?.date, fm.end_event?.date)
      : (mp.dates || '');
    const startTermVn = fm ? vnTerm(fm.start_term) : '';
    const endTermVn = fm ? vnTerm(fm.end_term) : '';
    const startHm = fm?.start_event?.time ? fm.start_event.time.slice(0, 5) : '';
    const endHm = fm?.end_event?.time ? fm.end_event.time.slice(0, 5) : '';
    const termsSub = fm
      ? `Tiết ${startTermVn} (${startHm}) → ${endTermVn} (${endHm})`
      : '';
    const lm = levelMeta[lvl];

    gridCardsHtml.push(`<article class="cal-card lvl-${lvl}" data-level="${lvl}">
          <div class="cal-top">
            <span class="cal-month">Tháng ${mNum}</span>
            <span class="cal-tag">${lm.label}</span>
          </div>
          <div class="cal-dates">${escapeHtml(dateRange)}</div>
          <div class="cal-terms">${escapeHtml(termsSub)}</div>
          <p class="cal-text">${formatInline(mp.action || mp.text || '')}</p>
        </article>`);

    tableRowsHtml.push(`<tr data-level="${lvl}">
              <td style="white-space:nowrap;"><strong>Tháng ${mNum}</strong></td>
              <td style="white-space:nowrap;">
                <strong>${escapeHtml(dateRange)}</strong>
                <div style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(termsSub)}</div>
              </td>
              <td style="white-space:nowrap;"><span class="cal-tag ${lm.tagCls}">${lm.label}</span></td>
              <td>${formatInline(mp.action || mp.text || '')}</td>
            </tr>`);
  }

  const endYear = targetYear + 4;
  const heading5Y = sec6.five_year_heading || `6.1. Nhịp 5 năm tới (${targetYear}–${endYear})`;

  return `<!-- MỤC 6 -->
    <section class="section reveal" id="muc-6">
      <div class="sec-head">
        <div class="sec-badge">06</div>
        <div>
          <h2>Lộ Trình 5 Năm (${targetYear}–${endYear}) &amp; Lịch 12 Tháng Năm ${targetYear}</h2>
          <div class="sec-sub">${escapeHtml(sec6.subtitle || '')}</div>
        </div>
      </div>

      <h3 class="subhead" style="margin-top:0;">${escapeHtml(heading5Y)}</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th class="text-center">Năm &amp; Vận</th>
              <th class="text-center">Độ tuổi</th>
              <th>Tính chất nhịp vận</th>
              <th>Trọng tâm hành động</th>
            </tr>
          </thead>
          <tbody>
            ${fiveYearRows.join('\n            ')}
          </tbody>
        </table>
      </div>
      ${horizonHtml}

      ${dailyHtml}

      <h3 class="subhead">6.3. Lịch hành động 12 tháng tiết lệnh năm ${targetYear} (Ngày Dương lịch chính xác)</h3>
      <div class="legend-row">
        <div class="legend-chip leg-green">🟢 <strong>Thuận lợi</strong>: Nên đẩy mạnh</div>
        <div class="legend-chip leg-amber">🟡 <strong>Làm chắc</strong>: Giữ nhịp ổn định</div>
        <div class="legend-chip leg-red">🔴 <strong>Cẩn trọng</strong>: Tránh nóng vội</div>
      </div>

      <div class="cal-toolbar">
        <div class="pill-group" id="calFilters">
          <button type="button" class="filter-pill active" data-filter="all">Tất cả (12 tháng)</button>
          <button type="button" class="filter-pill" data-filter="green">🟢 Thuận lợi (${counts.green})</button>
          <button type="button" class="filter-pill" data-filter="amber">🟡 Làm chắc (${counts.amber})</button>
          <button type="button" class="filter-pill" data-filter="red">🔴 Cẩn trọng (${counts.red})</button>
        </div>
        <div class="pill-group">
          <button type="button" class="filter-pill active" id="btnGrid">⊞ Dạng Thẻ</button>
          <button type="button" class="filter-pill" id="btnTable">☰ Dạng Bảng</button>
        </div>
      </div>

      <div class="cal-grid" id="calGridView">
        ${gridCardsHtml.join('\n        ')}
      </div>

      <div class="table-wrap hidden-view" id="calTableView">
        <table>
          <thead>
            <tr>
              <th>Tháng</th>
              <th>Khoảng ngày Dương lịch</th>
              <th>Mức độ</th>
              <th>Hành động cụ thể</th>
            </tr>
          </thead>
          <tbody id="calTableBody">
            ${tableRowsHtml.join('\n            ')}
          </tbody>
        </table>
      </div>

      ${renderEvidenceDrawer('Xem căn cứ lá số (Mục 6)', sec6.evidence)}
    </section>`;
}

function buildSection7Html(sec7, elementStats, subjectName) {
  const calloutHtml = sec7.nayin_callout
    ? `<div class="callout callout-gold">
        <h4 style="margin:0 0 6px;color:var(--text-primary);">${formatInline(sec7.nayin_callout.title || '')}</h4>
        <p style="margin:0;">${formatInline(sec7.nayin_callout.body || '')}</p>
      </div>`
    : '';

  const tierMap = {
    good: { pgCls: 'pg-good', badgeStyle: 'background:var(--green-bg);color:var(--green-fg);border-color:var(--green-bd);' },
    mid: { pgCls: 'pg-mid', badgeStyle: 'background:var(--amber-bg);color:var(--amber-fg);border-color:var(--amber-bd);' },
    avoid: { pgCls: 'pg-avoid', badgeStyle: 'background:var(--red-bg);color:var(--red-fg);border-color:var(--red-bd);' }
  };

  const palettesHtml = (sec7.palettes || []).map(pg => {
    const tm = tierMap[pg.tier] || tierMap.good;
    const swatches = (pg.swatches || []).map(sw => {
      const hex = /^#[0-9A-Fa-f]{6}$/.test(String(sw.hex || '').trim()) ? String(sw.hex).trim().toUpperCase() : '#888888';
      return `<button type="button" class="swatch-chip" data-hex="${hex}" title="Nhấp để sao chép mã màu ${hex}">
            <span class="swatch-dot" style="background:${hex};"></span>
            <span><span class="swatch-name">${escapeHtml(sw.name || '')}</span><span class="swatch-hex">${hex}</span></span>
          </button>`;
    }).join('\n          ');

    return `<div class="palette-group ${tm.pgCls}">
        <div class="palette-head">
          <span class="palette-title">${escapeHtml(pg.title || '')}</span>
          ${pg.badge ? `<span class="badge" style="${tm.badgeStyle}">${escapeHtml(pg.badge)}</span>` : ''}
        </div>
        <div class="swatch-row">
          ${swatches}
        </div>
        <p style="margin:0 0 6px;font-size:0.94rem;"><strong>Ứng dụng thực tế:</strong> ${formatInline(pg.usage || '')}</p>
        <p style="margin:0;font-size:0.93rem;color:var(--text-muted);"><strong>Lý do chọn:</strong> ${formatInline(pg.reason || '')}</p>
      </div>`;
  }).join('\n\n      ');

  const dirs = (sec7.directions || []).map(it => `<li>${renderFormattedItem(it)}</li>`).join('\n            ');
  const ws = (sec7.workspace || []).map(it => `<li>${renderFormattedItem(it)}</li>`).join('\n            ');

  return `<!-- MỤC 7 -->
    <section class="section reveal" id="muc-7">
      <div class="sec-head">
        <div class="sec-badge">07</div>
        <div>
          <h2>Màu Sắc, Hướng Ngồi &amp; Không Gian Làm Việc</h2>
          <div class="sec-sub">${escapeHtml(sec7.subtitle || '')}</div>
        </div>
      </div>

      ${calloutHtml}
      ${buildCompactFiveElementStripHtml(elementStats)}

      <h3 class="subhead">Bảng màu chọn riêng cho lá số ${escapeHtml(subjectName || '')} (nhấp vào ô màu để sao chép mã Hex)</h3>
      ${palettesHtml}

      <h3 class="subhead">Hướng ngồi, phương vị &amp; Cách sắp xếp góc làm việc</h3>
      <div class="grid-2">
        <div class="card">
          <h4>Hướng ngồi &amp; Phương vị thuận lợi</h4>
          <ul style="margin:0;">
            ${dirs}
          </ul>
        </div>
        <div class="card">
          <h4>Chất liệu &amp; Bố trí góc làm việc (Thực tế, không mê tín)</h4>
          <ul style="margin:0;">
            ${ws}
          </ul>
        </div>
      </div>

      ${renderEvidenceDrawer('Xem căn cứ lá số (Mục 7)', sec7.evidence)}
    </section>`;
}

function buildClosingHtml(closing, targetYear) {
  const doItems = (closing.do_list || []).map(it => `<li>${renderFormattedItem(it)}</li>`).join('\n            ');
  const avoidItems = (closing.avoid_list || []).map(it => `<li>${renderFormattedItem(it)}</li>`).join('\n            ');
  const heading = closing.heading || `Kết Lại: 5 Việc Nên Ưu Tiên & 5 Điều Nên Tránh (${targetYear}–${targetYear + 1})`;

  return `<!-- KẾT LẠI -->
    <section class="section reveal" id="ket-lai">
      <div class="sec-head">
        <div class="sec-badge">★</div>
        <div>
          <h2>${escapeHtml(heading)}</h2>
          <div class="sec-sub">${escapeHtml(closing.subtitle || '')}</div>
        </div>
      </div>

      <div class="action-grid">
        <div class="action-box action-do">
          <h3>${escapeHtml(closing.do_title || '✓ 5 việc nên ưu tiên ngay')}</h3>
          <ol>
            ${doItems}
          </ol>
        </div>

        <div class="action-box action-avoid">
          <h3>${escapeHtml(closing.avoid_title || '✕ 5 điều nên tránh')}</h3>
          <ol>
            ${avoidItems}
          </ol>
        </div>
      </div>
    </section>`;
}

// === VALIDATION ĐẦU VÀO ===
function validateInput(doc) {
  const requiredTop = [
    'meta',
    'overview',
    'section_1_personality',
    'section_2_cognition',
    'section_3_wealth',
    'section_4_relationships',
    'section_5_health',
    'section_6_timeline',
    'section_7_environment',
    'closing'
  ];
  for (const k of requiredTop) {
    if (!doc[k] || typeof doc[k] !== 'object') {
      throw new Error(`File JSON thiếu khối bắt buộc "${k}". Chạy --schema để xem cấu trúc chuẩn.`);
    }
  }
  if (!Array.isArray(doc.overview.highlights) || doc.overview.highlights.length !== 4) {
    throw new Error('overview.highlights phải là mảng gồm đúng 4 nét riêng nổi bật.');
  }
  if (!Array.isArray(doc.overview.verify_items) || doc.overview.verify_items.length < 4) {
    throw new Error('overview.verify_items phải có ít nhất 4-5 dấu hiệu kiểm chứng quá khứ.');
  }
  if (!Array.isArray(doc.section_6_timeline.five_years) || doc.section_6_timeline.five_years.length < 5) {
    throw new Error('section_6_timeline.five_years phải có đủ 5 năm lộ trình.');
  }
  if (!Array.isArray(doc.section_6_timeline.months) || doc.section_6_timeline.months.length !== 12) {
    throw new Error('section_6_timeline.months phải có đủ 12 tháng tiết lệnh.');
  }
  if (!Array.isArray(doc.section_7_environment.palettes) || doc.section_7_environment.palettes.length < 3) {
    throw new Error('section_7_environment.palettes phải có tối thiểu 3 nhóm màu kèm mã Hex.');
  }
  if (!Array.isArray(doc.closing.do_list) || doc.closing.do_list.length !== 5) {
    throw new Error('closing.do_list phải gồm đúng 5 việc nên ưu tiên.');
  }
  if (!Array.isArray(doc.closing.avoid_list) || doc.closing.avoid_list.length !== 5) {
    throw new Error('closing.avoid_list phải gồm đúng 5 điều nên tránh.');
  }
}

// === ARCHIVE AN TOÀN (KHÔNG BAO GIỜ XÓA FILE) ===
function archivePreviousReports(outputPath, meta, birthYear) {
  const outAbs = path.resolve(outputPath);
  const outDir = path.dirname(outAbs);
  const outBase = path.basename(outAbs);
  if (!fs.existsSync(outDir)) return [];

  const backupDir = path.join(outDir, '_backup');
  const subjectToken = slugifyId(`${meta.name || ''}_${birthYear || ''}`);
  const nameToken = slugifyId(meta.name || '');

  const entries = fs.readdirSync(outDir, { withFileTypes: true });
  const moved = [];

  for (const ent of entries) {
    if (!ent.isFile() || !ent.name.toLowerCase().endsWith('.html')) continue;
    // Giữ nguyên báo cáo học thuật 14 mục (chức năng độc lập với hồ sơ đời sống thực tế)
    if (/^\d+_Bao_Cao_Bat_Tu_Manh_Phai_/i.test(ent.name)) continue;

    const normFile = slugifyId(ent.name.replace(/\.html$/i, ''));
    const isSameOutput = ent.name.toLowerCase() === outBase.toLowerCase();
    const isPracticalPrefix = /^(\d+_)?(ho_so_bat_tu|ban_de_hieu_bat_tu|bao_cao_doi_song)/i.test(ent.name);
    const matchesSubject = (subjectToken && normFile.includes(subjectToken)) ||
      (nameToken && nameToken.length >= 3 && normFile.includes(nameToken));

    if (isSameOutput || (isPracticalPrefix && matchesSubject)) {
      fs.mkdirSync(backupDir, { recursive: true });
      let destPath = path.join(backupDir, ent.name);
      if (fs.existsSync(destPath)) {
        const stamp = new Date().toISOString().replace(/[:.]/g, '-');
        const parsed = path.parse(ent.name);
        destPath = path.join(backupDir, `${parsed.name}_${stamp}${parsed.ext}`);
      }
      fs.renameSync(path.join(outDir, ent.name), destPath);
      moved.push({ from: path.join(outDir, ent.name), to: destPath });
    }
  }
  return moved;
}

function renderReportHtml(doc) {
  validateInput(doc);
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Không tìm thấy template HTML tại: ${TEMPLATE_PATH}`);
  }

  const meta = doc.meta;
  const { chart, gender, cityDisplay } = computeChartFromMeta(meta);
  const targetYear = Number(meta.target_year) || new Date().getFullYear();

  const b = chart.bazi || {};
  const fourPillarsVn = [
    vnPillar(`${b.year_pillar.heavenly_stem}${b.year_pillar.earthly_branch}`),
    vnPillar(`${b.month_pillar.heavenly_stem}${b.month_pillar.earthly_branch}`),
    vnPillar(`${b.day_pillar.heavenly_stem}${b.day_pillar.earthly_branch}`),
    vnPillar(`${b.hour_pillar.heavenly_stem}${b.hour_pillar.earthly_branch}`)
  ];
  const pillarsLine = fourPillarsVn.join(' – ');

  const effYear = chart.effective_time && /^\d{4}/.test(chart.effective_time)
    ? Number(chart.effective_time.slice(0, 4))
    : (chart.birth_year || '');
  const subjectName = String(meta.name || 'Mệnh chủ').trim();
  const genderVn = gender === 'male' ? 'Nam' : 'Nữ';

  const effTimeMatch = /^(\d{4}-\d{2}-\d{2})\s+(\d{2}:\d{2})/.exec(String(chart.effective_time || ''));
  const effClock = effTimeMatch ? effTimeMatch[2] : '';

  const pageTitle = meta.title
    ? String(meta.title)
    : `Hồ Sơ Bát Tự Thực Tế: ${subjectName}${effYear ? ` (${effYear})` : ''}`;
  const brandTitle = `Hồ Sơ Bát Tự · ${subjectName}`;

  const profileParts = [subjectName, genderVn];
  if (meta.date) profileParts.push(formatSolarDateVN(meta.date));
  if (meta.time) {
    const loc = cityDisplay ? ` ${cityDisplay}` : '';
    const solarTxt = (chart.use_true_solar_time && effClock) ? ` (Giờ mặt trời thực tế: ${effClock})` : '';
    profileParts.push(`${meta.time}${loc}${solarTxt}`);
  }

  const heroBadgesHtml = [
    `<span class="badge">✦ HỒ SƠ BÁT TỰ THỰC TẾ · MANH PHÁI</span>`,
    `<span class="badge badge-muted">${escapeHtml(profileParts.join(' · '))}</span>`,
    `<span class="badge badge-muted">Tứ Trụ: ${escapeHtml(pillarsLine)}</span>`
  ].join('\n        ');

  const heroHeadingHtml = `Hồ Sơ Bát Tự Thực Tế: <span>${escapeHtml(subjectName)}${effYear ? ` (${effYear})` : ''}</span>`;
  const heroSubtitleHtml = meta.subtitle
    ? `<p class="hero-sub">${formatInline(meta.subtitle)}</p>`
    : '';

  const highlightsCards = doc.overview.highlights.map((h, idx) => `<article class="card">
          <div class="card-num">Nét riêng 0${idx + 1}</div>
          <h4>${formatInline(h.title || '')}</h4>
          <p>${formatInline(h.body || '')}</p>
        </article>`).join('\n        ');
  const highlightsHtml = `<h3 class="subhead">4 nét riêng rõ nhất của lá số này</h3>
      <div class="grid-2">
        ${highlightsCards}
      </div>`;

  const boundary = detectHourBoundary(chart, gender);
  const boundaryVerifyHtml = buildBoundaryAndVerifyHtml(doc.overview, boundary, cityDisplay, meta.time);
  const overviewEvidenceHtml = renderEvidenceDrawer('Xem căn cứ lá số (Mở đầu & Kiểm chứng giờ sinh)', doc.overview.evidence);

  const elementStats = computeElementStats(chart, targetYear);
  const chartSlug = `bazi_${slugifyId(subjectName)}_${slugifyId(pillarsLine)}`;

  const footerSolar = (chart.use_true_solar_time && effClock)
    ? ` (giờ mặt trời thực tế ${escapeHtml(effClock)}${cityDisplay ? ` tại ${escapeHtml(cityDisplay)}` : ''})`
    : '';
  const footerHtml = `<strong>${escapeHtml(pageTitle)}</strong> · Tứ Trụ: ${escapeHtml(pillarsLine)}${footerSolar}.<br />
      Tài liệu tham khảo định hướng cá nhân theo hệ Bát Tự Manh Phái, không thay thế tư vấn y khoa, pháp lý hay tài chính chuyên nghiệp.`;

  let html = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  const replacements = {
    '{{PAGE_TITLE}}': escapeHtml(pageTitle),
    '{{BRAND_TITLE}}': escapeHtml(brandTitle),
    '{{TARGET_YEAR}}': escapeHtml(String(targetYear)),
    '{{HERO_BADGES_HTML}}': heroBadgesHtml,
    '{{HERO_HEADING_HTML}}': heroHeadingHtml,
    '{{HERO_SUBTITLE_HTML}}': heroSubtitleHtml,
    '{{FOUR_PILLARS_CARD_HTML}}': buildFourPillarsCardHtml(chart),
    '{{HIGHLIGHTS_HTML}}': highlightsHtml,
    '{{BOUNDARY_VERIFY_HTML}}': boundaryVerifyHtml,
    '{{OVERVIEW_EVIDENCE_HTML}}': overviewEvidenceHtml,
    '{{SECTION_1_HTML}}': buildSection1Html(doc.section_1_personality),
    '{{SECTION_2_HTML}}': buildSection2Html(doc.section_2_cognition),
    '{{SECTION_3_HTML}}': buildSection3Html(doc.section_3_wealth),
    '{{SECTION_4_HTML}}': buildSection4Html(doc.section_4_relationships),
    '{{SECTION_5_HTML}}': buildSection5Html(doc.section_5_health, elementStats, targetYear),
    '{{SECTION_6_HTML}}': buildSection6Html(doc.section_6_timeline, chart, targetYear),
    '{{SECTION_7_HTML}}': buildSection7Html(doc.section_7_environment, elementStats, subjectName),
    '{{CLOSING_HTML}}': buildClosingHtml(doc.closing, targetYear),
    '{{FOOTER_HTML}}': footerHtml,
    '{{CHART_SLUG_JSON}}': JSON.stringify(chartSlug),
    '{{BOUNDARY_META_JSON}}': JSON.stringify({
      nearBoundary: boundary.nearBoundary,
      currentPillar: boundary.currentPillar,
      adjacentPillar: boundary.adjacentPillar,
      boundaryClock: boundary.boundaryClock,
      offsetMin: boundary.offsetMin
    })
  };

  for (const [token, value] of Object.entries(replacements)) {
    html = html.split(token).join(value);
  }

  return { html, chart, effYear, boundary };
}

function main() {
  const args = parseArgs(process.argv);
  if (args.help) {
    printHelp();
    process.exit(0);
  }
  if (args.schema) {
    printSchema();
    process.exit(0);
  }
  if (!args.input || !args.output) {
    console.error('Thiếu tham số --input hoặc --output. Chạy --help để xem hướng dẫn.');
    process.exit(1);
  }

  try {
    const inputPath = path.resolve(args.input);
    const outputPath = path.resolve(args.output);
    if (!fs.existsSync(inputPath)) {
      throw new Error(`Không tìm thấy file JSON đầu vào: ${inputPath}`);
    }

    const doc = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
    const { html, effYear, boundary } = renderReportHtml(doc);

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    let archived = [];
    if (args.archivePrev) {
      archived = archivePreviousReports(outputPath, doc.meta || {}, effYear);
    }

    fs.writeFileSync(outputPath, html, 'utf8');

    for (const item of archived) {
      console.log(`[archive] Đã lưu trữ bản cũ: ${path.basename(item.from)} -> _backup/${path.basename(item.to)}`);
    }
    if (boundary.nearBoundary) {
      console.log(`[boundary] Phát hiện giờ sinh sát ranh giới (${boundary.effectiveClock}, cách ${boundary.boundaryClock} ${boundary.offsetMin} phút -> đối chiếu thêm giờ ${boundary.adjacentPillar}).`);
    }
    console.log(`[ok] Đã xuất báo cáo HTML thành công: ${outputPath} (${Buffer.byteLength(html, 'utf8')} bytes)`);
  } catch (err) {
    console.error(`Lỗi xuất HTML: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
} else {
  module.exports = { renderReportHtml };
}
