#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ENGINE_API_PATH = path.resolve(__dirname, '..', 'engine', 'dist', 'api.js');
const ENGINE_ADAPTER_PATH = path.resolve(__dirname, '..', 'engine', 'dist', 'core', 'LocalChartAdapter.js');
const CITIES_PATH = path.resolve(__dirname, 'vn_cities.json');

const { computePaipan } = require(ENGINE_API_PATH);
const { LocalChartAdapter } = require(ENGINE_ADAPTER_PATH);

// === BẢNG CHUYỂN NGỮ HÁN - VIỆT CHUẨN MANH PHÁI ===
const STEM_VN = {
  '甲': 'Giáp', '乙': 'Ất', '丙': 'Bính', '丁': 'Đinh', '戊': 'Mậu',
  '己': 'Kỷ', '庚': 'Canh', '辛': 'Tân', '壬': 'Nhâm', '癸': 'Quý'
};
const BRANCH_VN = {
  '子': 'Tý', '丑': 'Sửu', '寅': 'Dần', '卯': 'Mão', '辰': 'Thìn', '巳': 'Tỵ',
  '午': 'Ngọ', '未': 'Mùi', '申': 'Thân', '酉': 'Dậu', '戌': 'Tuất', '亥': 'Hợi'
};
const ELEMENT_VN = { '木': 'Mộc', '火': 'Hỏa', '土': 'Thổ', '金': 'Kim', '水': 'Thủy' };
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
  '红鸾': 'Hồng Loan', '天喜': 'Thiên Hỷ', '魁罡': 'Khôi Canh', '金舆': 'Kim Dư',
  '天医': 'Thiên Y', '学堂': 'Học Đường', '词馆': 'Từ Quán', '正学堂': 'Chính Học Đường',
  '正词馆': 'Chính Từ Quán', '空亡': 'Không Vong', '十灵日': 'Thập Linh Nhật',
  '孤鸾煞': 'Cô Loan Sát', '阴阳差错': 'Âm Dương Sai Thác', '童子煞': 'Đồng Tử Sát',
  '天罗': 'Thiên La', '地网': 'Địa Võng', '天罗地网': 'Thiên La Địa Võng', '元辰': 'Nguyên Thần', '血刃': 'Huyết Nhận',
  '丧门': 'Tang Môn', '吊客': 'Điếu Khách', '披麻': 'Phi Ma', '白虎': 'Bạch Hổ',
  '勾绞煞': 'Câu Giảo Sát', '六厄': 'Lục Ách', '十恶大败': 'Thập Ác Đại Bại',
  '四废': 'Tứ Phế', '进神': 'Tiến Thần', '退神': 'Thoái Thần', '金神': 'Kim Thần',
  '拱禄': 'Củng Lộc', '暗禄': 'Ám Lộc', '流霞': 'Lưu Hà', '披头': 'Phi Đầu',
  '天赦': 'Thiên Xá', '天官贵人': 'Thiên Quan Quý Nhân', '词馆贵人': 'Từ Quán Quý Nhân'
};
const GONG_TYPE_VN = {
  'zhi_yong': 'Chế Dụng', 'he_yong': 'Hợp Dụng', 'hua_yong': 'Hóa Dụng',
  'sheng_yong': 'Sinh Dụng', 'xie_yong': 'Tiết Dụng', 'mu_yong': 'Mộ Dụng',
  'sheng_xie_yong': 'Sinh Tiết Dụng', 'xiang_fallback': 'Tượng Pháp Phụ Trợ'
};
const STATUS_VN = {
  'effective': 'Hiệu quả thành lập', 'conditional': 'Thành lập có điều kiện',
  'intent_only': 'Mới ở mức ý hướng', 'countered': 'Phản cục / Bị phá',
  'invalid': 'Không thành lập'
};
const OWNERSHIP_VN = {
  'native': 'Thành quả hoàn toàn quy Chủ',
  'mostly_native': 'Thành quả chủ yếu quy Chủ',
  'shared': 'Chủ – Tân đồng hưởng / chia sẻ',
  'mostly_external': 'Thành quả chủ yếu thuộc Tân vị',
  'external': 'Thành quả thuộc Tân vị (người ngoài / nền tảng hưởng)',
  'unclear': 'Quy thuộc chưa khép kín'
};
const ROOT_STATUS_VN = {
  'rooted': 'Tọa thực / Hữu căn',
  'weak_root': 'Căn yếu / Nương ngoại viện',
  'rootless': 'Hư thấu / Vô căn'
};
const REPLAY_STATE_VN = {
  'maintained': 'Duy trì nguyên cục',
  'strengthened': 'Tăng cường Chủ Công',
  'altered_candidate': 'Có biến động cần trọng tài ngữ cảnh',
  'activated': 'Kích hoạt ứng kỳ',
  'weakened': 'Suy giảm / Gặp lực cản',
  'broken_candidate': 'Nguy cơ phá cục (cần kiểm chứng)'
};
const DIRECTION_VN = {
  'forward': 'Chính hướng làm công (Chủ vị chế/thủ Tân vị)',
  'reverse': 'Phản hướng làm công (Tân vị hướng về Chủ vị)',
  'internal': 'Nội bộ Chủ vị làm công',
  'external': 'Ngoại bộ Tân vị làm công',
  'unclear': 'Chưa rõ hướng làm công'
};
const ZHENGFAN_VN = {
  'zheng': 'Chính Cục (thuận thế, đồng hướng)',
  'fan': 'Phản Cục (nghịch thế, tự mâu thuẫn)',
  'mixed': 'Bán Chính Bán Phản (có lực cản nội tại)',
  'unclear': 'Chưa cưỡng ép định Chính/Phản Cục'
};
const REL_TYPE_VN = {
  'generate': 'Sinh', 'control': 'Khắc', 'stem_combine': 'Thiên Can Ngũ Hợp',
  'six_combine': 'Địa Chi Lục Hợp', 'branch_combine': 'Địa Chi Lục Hợp',
  'stem_branch_combine': 'Can Chi Tự Hợp (Ám Hợp)', 'tonglu': 'Thông Lộc / Nguyên Thân',
  'three_combine': 'Tam Hợp', 'three_meeting': 'Tam Hội',
  'half_combine': 'Bán Hợp', 'clash': 'Lục Xung', 'punish': 'Hình',
  'harm': 'Lục Xuyên (Hại)', 'break': 'Phá', 'tomb': 'Nhập Mộ / Mộ Khố',
  'tomb_candidate': 'Ứng viên Nhập Mộ / Thu Khố',
  'hidden_combine': 'Ám Hợp', 'same': 'Đồng hành', 'same_char': 'Phục Ngâm / Đồng chữ'
};
const NODE_POS_VN = {
  'original.year.stem': 'Niên Can', 'original.year.branch': 'Niên Chi',
  'original.month.stem': 'Nguyệt Can', 'original.month.branch': 'Nguyệt Chi',
  'original.day.stem': 'Nhật Chủ (Nhật Can)', 'original.day.branch': 'Nhật Chi (Phối Ngẫu Cung)',
  'original.hour.stem': 'Thời Can', 'original.hour.branch': 'Thời Chi'
};

function vnStem(s) { return STEM_VN[s] || s || ''; }
function vnBranch(b) { return BRANCH_VN[b] || b || ''; }
function vnPillar(p) {
  if (!p) return '';
  if (p.length === 2 && STEM_VN[p[0]] && BRANCH_VN[p[1]]) {
    return `${STEM_VN[p[0]]} ${BRANCH_VN[p[1]]}`;
  }
  return p;
}
function vnPairBranches(s) {
  if (!s) return '';
  return [...s].map(ch => BRANCH_VN[ch] || STEM_VN[ch] || ch).join(' ');
}
function vnShiShen(s) { return SHISHEN_VN[s] || s || ''; }
function vnChangSheng(s) { return CHANGSHENG_VN[s] || s || ''; }
function vnNaYin(s) { return NAYIN_VN[s] || s || ''; }
function vnElement(e) { return ELEMENT_VN[e] || e || ''; }
function vnTerm(t) { return TERM_VN[t] || t || ''; }
function vnShenSha(s) { return SHENSHA_VN[s] || s || ''; }
function vnNodeId(id) {
  if (!id) return '';
  if (NODE_POS_VN[id]) return NODE_POS_VN[id];
  return id
    .replace('original.year.', 'Niên ')
    .replace('original.month.', 'Nguyệt ')
    .replace('original.day.', 'Nhật ')
    .replace('original.hour.', 'Thời ')
    .replace('dayun.', 'Đại Vận ')
    .replace('liunian.', 'Lưu Niên ')
    .replace('liuyue.', 'Lưu Nguyệt ')
    .replace('stem', 'Can')
    .replace('branch', 'Chi')
    .replace('hidden.', 'Tàng Can #');
}

function translateTitle(title) {
  if (!title) return 'Chưa xác định';
  let out = String(title);
  const replacements = [
    ['食伤制杀', 'Thực Thương Chế Sát'],
    ['食伤制官', 'Thực Thương Chế Quan'],
    ['伤官制官', 'Thương Quan Chế Quan'],
    ['伤官合杀', 'Thương Quan Hợp Sát'],
    ['食伤生财', 'Thực Thương Sinh Tài'],
    ['食伤泄秀', 'Thực Thương Tiết Tú'],
    ['比劫制财', 'Tỷ Kiếp Chế Tài'],
    ['财制印', 'Tài Chế Ấn'],
    ['印制食伤', 'Ấn Chế Thực Thương'],
    ['印化官杀', 'Ấn Hóa Quan Sát'],
    ['杀印相生', 'Sát Ấn Tương Sinh'],
    ['官印相生', 'Quan Ấn Tương Sinh'],
    ['阳刃驾杀', 'Dương Nhận Giá Sát'],
    ['羊刃驾杀', 'Dương Nhận Giá Sát'],
    ['成势制官', 'Thành Thế Chế Quan'],
    ['成势制杀', 'Thành Thế Chế Sát'],
    ['成势制财', 'Thành Thế Chế Tài'],
    ['成势制印', 'Thành Thế Chế Ấn'],
    ['成势', 'Thành Thế'],
    ['象法辅助', 'Tượng Pháp Phụ Trợ'],
    ['命局意向尚未形成闭环', 'Ý hướng mệnh cục chưa tạo thành vòng khép kín'],
    ['合财', 'Hợp Tài'], ['合官', 'Hợp Quan'], ['合杀', 'Hợp Sát'], ['合印', 'Hợp Ấn'],
    ['制财', 'Chế Tài'], ['制官', 'Chế Quan'], ['制杀', 'Chế Sát'], ['制印', 'Chế Ấn'],
    ['墓库', 'Mộ Khố'], ['入墓', 'Nhập Mộ'], ['开库', 'Khai Khố'],
    ['正财', 'Chính Tài'], ['偏财', 'Thiên Tài'], ['正官', 'Chính Quan'], ['七杀', 'Thất Sát'],
    ['正印', 'Chính Ấn'], ['偏印', 'Thiên Ấn'], ['食神', 'Thực Thần'], ['伤官', 'Thương Quan'],
    ['比肩', 'Tỷ Kiên'], ['劫财', 'Kiếp Tài'], ['主位', 'Chủ vị '], ['宾位', 'Tân vị '],
    ['候选', ' (ứng viên)'], ['入', ' nhập '], ['库', ' Khố']
  ];
  for (const [zh, vi] of replacements) {
    out = out.split(zh).join(vi);
  }
  for (const [zh, vi] of Object.entries(BRANCH_VN)) {
    out = out.split(zh).join(vi);
  }
  for (const [zh, vi] of Object.entries(ELEMENT_VN)) {
    out = out.split(zh).join(vi);
  }
  return out.replace(/\s+/g, ' ').trim();
}

// === CHUYỂN ĐẦU VÀO HÁN-VIỆT SANG CHỮ HÁN CHO ENGINE ===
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

const VN_TO_STEM = {
  'giap': '甲', 'at': '乙', 'binh': '丙', 'dinh': '丁', 'mau': '戊',
  'ky': '己', 'canh': '庚', 'tan': '辛', 'nham': '壬', 'quy': '癸'
};
const VN_TO_BRANCH = {
  'ty': '子', 'ti': '巳', 'suu': '丑', 'dan': '寅', 'mao': '卯', 'meo': '卯',
  'thin': '辰', 'ngo': '午', 'mui': '未', 'than': '申', 'dau': '酉', 'tuat': '戌', 'hoi': '亥'
};

function parseSinglePillar(raw) {
  const s = String(raw || '').trim();
  if (s.length === 2 && STEM_VN[s[0]] && BRANCH_VN[s[1]]) {
    return { stem: s[0], branch: s[1] };
  }
  // Phân biệt Tý (子) vs Tỵ (巳) dựa trên dấu gốc trước khi bỏ dấu
  const rawLower = s.toLowerCase().trim();
  const rawTokens = rawLower.split(/[\s\-_]+/).filter(Boolean);
  if (rawTokens.length === 2) {
    const stemKey = normalizeAscii(rawTokens[0]);
    const rawBranch = rawTokens[1];
    let branchChar = null;
    if (rawBranch === 'tỵ' || rawBranch === 'tị' || rawBranch === 'ti') branchChar = '巳';
    else if (rawBranch === 'tý' || rawBranch === 'tí') branchChar = '子';
    else branchChar = VN_TO_BRANCH[normalizeAscii(rawBranch)] || null;
    const stemChar = VN_TO_STEM[stemKey] || null;
    if (stemChar && branchChar) return { stem: stemChar, branch: branchChar };
  }
  throw new Error(`Không nhận diện được trụ Can Chi: "${raw}". Dùng dạng "Canh Ngọ" hoặc "庚午" (ghi rõ dấu "Tý" / "Tỵ").`);
}

function lookupCity(cityQuery) {
  if (!cityQuery) return null;
  const db = JSON.parse(fs.readFileSync(CITIES_PATH, 'utf8'));
  const all = [...(db.vietnam || []), ...(db.international || [])];
  const q = normalizeAscii(cityQuery);
  for (const c of all) {
    if (normalizeAscii(c.name) === q) return c;
    for (const a of c.aliases || []) {
      if (normalizeAscii(a) === q) return c;
    }
  }
  for (const c of all) {
    if (normalizeAscii(c.name).includes(q) || q.includes(normalizeAscii(c.name))) return c;
  }
  return null;
}

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const tok = argv[i];
    if (tok === '-h' || tok === '--help') { args.help = true; continue; }
    if (tok === '--lunar') { args.lunar = true; continue; }
    if (tok === '--leap') { args.leap = true; continue; }
    if (tok === '--no-tst') { args.noTst = true; continue; }
    if (tok === '--liuyue') { args.liuyue = true; continue; }
    if (tok === '--json') { args.json = true; continue; }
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
  console.log(`Công cụ Lập Lá Số & Phán Bàn Bát Tự Manh Phái (Nhân Zhenyi-bazi v2.0.2)

Cách dùng:
  node mangpai_paipan.js --date YYYY-MM-DD --time HH:MM --gender nam|nu [tùy chọn]
  node mangpai_paipan.js --pillars "Canh Ngọ, Nhâm Ngọ, Tân Hợi, Ất Mùi" --gender nam [--birth-year 1990]

Tùy chọn:
  --name <tên>           Tên mệnh chủ (không bắt buộc)
  --date <YYYY-MM-DD>    Ngày sinh (mặc định Dương lịch; thêm --lunar nếu là Âm lịch)
  --time <HH:MM>         Giờ sinh (00:00 - 23:59)
  --gender <nam|nu>      Giới tính (nam / nu / male / female)
  --city <tỉnh/thành>    Nơi sinh (hỗ trợ sẵn 63 tỉnh/thành Việt Nam & quốc tế)
  --lon <kinh độ>        Kinh độ thủ công (Đông dương, Tây âm; ưu tiên hơn --city)
  --tz <IANA timezone>   Múi giờ (VD: Asia/Ho_Chi_Minh, Asia/Shanghai)
  --no-tst               Tắt Chân Thái Dương Thời (dùng thẳng giờ đồng hồ)
  --lunar                Đầu vào là ngày Âm lịch
  --leap                 Tháng nhuận (dùng kèm --lunar)
  --pillars <4 trụ>      Nhập thẳng Tứ Trụ (phân cách bằng dấu phẩy hoặc khoảng trắng nếu là chữ Hán)
  --birth-year <YYYY>    Năm sinh (khi dùng --pillars)
  --qiyun-year <số>      Số tuổi khởi vận (khi dùng --pillars)
  --year <YYYY>          Năm cần soi trọng điểm Đại Vận / Lưu Niên / Lưu Nguyệt
  --liuyue               Xuất thêm bảng 12 Lưu Nguyệt theo tiết lệnh cho --year (hoặc năm hiện tại)
  --json                 Xuất nguyên dữ liệu JSON đầy đủ`);
}

function parseGenderArg(g) {
  const s = normalizeAscii(g || 'male');
  if (['nam', 'male', 'm', '0', 'trai'].includes(s)) return 'male';
  if (['nu', 'female', 'f', '1', 'gai'].includes(s)) return 'female';
  throw new Error(`Giới tính không hợp lệ: "${g}". Hãy dùng "nam" hoặc "nu".`);
}

function formatMarkdown(data, opts) {
  const lines = [];
  const genderVn = opts.gender === 'male' ? 'Nam mệnh (Càn tạo)' : 'Nữ mệnh (Khôn tạo)';
  const b = data.bazi || {};
  const yp = `${b.year_pillar.heavenly_stem}${b.year_pillar.earthly_branch}`;
  const mp = `${b.month_pillar.heavenly_stem}${b.month_pillar.earthly_branch}`;
  const dp = `${b.day_pillar.heavenly_stem}${b.day_pillar.earthly_branch}`;
  const hp = `${b.hour_pillar.heavenly_stem}${b.hour_pillar.earthly_branch}`;

  lines.push(`# LÁ SỐ BÁT TỰ MANH PHÁI (XÁC ĐỊNH TỪ ĐỘNG CƠ ZHENYI v2.0.2)`);
  lines.push('');
  lines.push(`## 1. Thông Tin Cơ Bản & Khẩu Kính Lập Bàn`);
  if (opts.name) lines.push(`- **Mệnh chủ**: ${opts.name}`);
  lines.push(`- **Giới tính**: ${genderVn}`);
  if (data.input_mode === 'pillars') {
    lines.push(`- **Chế độ nhập**: Nhập thẳng Tứ Trụ${opts.birthYear ? ` (Năm sinh: ${opts.birthYear})` : ''}`);
  } else {
    lines.push(`- **Giờ đồng hồ nhập vào**: ${data.civil_time || `${opts.date} ${opts.time}`} (${data.birth_timezone_id || opts.tz || 'Mặc định'})`);
    if (opts.cityLabel) lines.push(`- **Nơi sinh / Tọa độ**: ${opts.cityLabel}`);
    lines.push(`- **Chân Thái Dương Thời**: ${data.use_true_solar_time ? `Bật → **${data.true_solar_time}**` : 'Tắt (dùng giờ đồng hồ)'}`);
    lines.push(`- **Thời điểm tính Tứ Trụ thực tế**: ${data.effective_time || data.solar_time || ''}`);
    if (data.lunar) {
      lines.push(`- **Âm lịch tương ứng**: Năm ${vnPillar(data.lunar.year_ganzhi || yp)}, tháng ${data.lunar.is_leap ? 'nhuận ' : ''}${data.lunar.month}, ngày ${data.lunar.day}`);
    }
    if (data.zi_hour_variant && data.zi_hour_variant !== 'none') {
      const zv = (data.zi_hour_variant === 'late_zi' || data.zi_hour_variant === 'night')
        ? 'Vãn Tý (23:00–24:00, giữ Nhật trụ hôm nay, nạp Thời Can theo quy tắc Vãn Tý)'
        : (data.zi_hour_variant === 'early_zi' || data.zi_hour_variant === 'early')
        ? 'Tảo Tý (00:00–01:00, đổi sang Nhật trụ ngày mới)'
        : data.zi_hour_variant;
      lines.push(`- **Phân định giờ Tý (00:00 đổi ngày)**: ${zv}`);
    }
    if (data.prev_jie || data.next_jie) {
      const pj = data.prev_jie ? `${vnTerm(data.prev_jie.name)} (${data.prev_jie.date || data.prev_jie.time || ''})` : '';
      const nj = data.next_jie ? `${vnTerm(data.next_jie.name)} (${data.next_jie.date || data.next_jie.time || ''})` : '';
      lines.push(`- **Tiết lệnh giáp ranh**: Trước: ${pj} | Sau: ${nj}`);
    }
  }
  lines.push(`- **Khẩu kính Manh Phái**: 00:00 đổi ngày (Tảo/Vãn Tý) · Lập Xuân đổi năm · Tiết lệnh đổi tháng · Manh Phái hư tuế khởi vận · Nạp Âm giao vận · Đại vận 5 năm Can / 5 năm Chi`);
  lines.push('');

  // Bảng Tứ Trụ
  lines.push(`## 2. Bản Mệnh Tứ Trụ (Tân – Chủ)`);
  lines.push('');
  lines.push(`| Hạng mục | Trụ Năm (Tân vị) | Trụ Tháng (Tân vị) | Trụ Ngày (Chủ vị) | Trụ Giờ (Chủ vị) |`);
  lines.push(`| :--- | :---: | :---: | :---: | :---: |`);
  lines.push(`| **Thập Thần Thiên Can** | ${vnShiShen(data.shi_shen?.year_stem)} | ${vnShiShen(data.shi_shen?.month_stem)} | **Nhật Chủ** | ${vnShiShen(data.shi_shen?.hour_stem)} |`);
  lines.push(`| **Thiên Can** | **${vnStem(b.year_pillar.heavenly_stem)}** | **${vnStem(b.month_pillar.heavenly_stem)}** | **${vnStem(b.day_pillar.heavenly_stem)}** | **${vnStem(b.hour_pillar.heavenly_stem)}** |`);
  lines.push(`| **Địa Chi** | **${vnBranch(b.year_pillar.earthly_branch)}** | **${vnBranch(b.month_pillar.earthly_branch)}** | **${vnBranch(b.day_pillar.earthly_branch)}** | **${vnBranch(b.hour_pillar.earthly_branch)}** |`);
  lines.push(`| **Thập Thần Bản Khí Chi** | ${vnShiShen(data.shi_shen?.year_branch)} | ${vnShiShen(data.shi_shen?.month_branch)} | ${vnShiShen(data.shi_shen?.day_branch)} | ${vnShiShen(data.shi_shen?.hour_branch)} |`);

  const fmtHidden = (arr) => (arr || []).map(h => `${vnStem(h.stem)} (${vnShiShen(h.shi_shen)}, ${HIDDEN_LABEL_VN[h.label] || h.label})`).join('<br>');
  lines.push(`| **Tàng Can (Địa Chi)** | ${fmtHidden(data.hidden_stems?.year)} | ${fmtHidden(data.hidden_stems?.month)} | ${fmtHidden(data.hidden_stems?.day)} | ${fmtHidden(data.hidden_stems?.hour)} |`);
  lines.push(`| **Nạp Âm** | ${vnNaYin(data.nayin?.year)} | ${vnNaYin(data.nayin?.month)} | ${vnNaYin(data.nayin?.day)} | ${vnNaYin(data.nayin?.hour)} |`);
  lines.push(`| **Trường Sinh (Hành Vận)** | ${vnChangSheng(data.xing_yun?.year)} | ${vnChangSheng(data.xing_yun?.month)} | ${vnChangSheng(data.xing_yun?.day)} | ${vnChangSheng(data.xing_yun?.hour)} |`);
  lines.push(`| **Tự Tọa (12 Trường Sinh)** | ${vnChangSheng(data.zi_zuo?.year)} | ${vnChangSheng(data.zi_zuo?.month)} | ${vnChangSheng(data.zi_zuo?.day)} | ${vnChangSheng(data.zi_zuo?.hour)} |`);
  lines.push(`| **Tuần Không** | ${vnPairBranches(data.kong_wang?.year)} | ${vnPairBranches(data.kong_wang?.month)} | ${vnPairBranches(data.kong_wang?.day)} | ${vnPairBranches(data.kong_wang?.hour)} |`);
  lines.push('');

  lines.push(`- **Cung phụ trợ**: Thai Nguyên: **${vnPillar(data.taiyuan)}** (${vnNaYin(data.taiyuan_nayin)}) | Mệnh Cung: **${vnPillar(data.minggong)}** (${vnNaYin(data.minggong_nayin)}) | Thân Cung: **${vnPillar(data.shenggong)}** (${vnNaYin(data.shenggong_nayin)}) | Thai Tức: **${vnPillar(data.taixi)}** (${vnNaYin(data.taixi_nayin)})`);
  lines.push('');

  // Thần Sát
  lines.push(`## 3. Thần Sát Nguyên Cục`);
  for (const [k, label] of [['year', 'Trụ Năm'], ['month', 'Trụ Tháng'], ['day', 'Trụ Ngày'], ['hour', 'Trụ Giờ']]) {
    const list = (data.shen_sha?.[k] || []).map(vnShenSha);
    lines.push(`- **${label}**: ${list.length ? list.join(', ') : 'Không có'}`);
  }
  lines.push('');

  // Khởi vận & Đại vận
  lines.push(`## 4. Khởi Vận, Giao Vận & Đại Vận Manh Phái (5 Năm Can – 5 Năm Chi)`);
  if (data.qiyun) {
    const pr = data.qiyun.precision_reference;
    const prTxt = pr ? ` (Tham chiếu Tử Bình chính xác: ${pr.year} năm ${pr.month} tháng ${pr.day} ngày ${pr.hour} giờ)` : '';
    lines.push(`- **Khởi vận Manh Phái**: **${data.qiyun.year} tuổi mụ (hư tuế)**${prTxt}`);
  }
  if (data.da_yun && data.da_yun.length) {
    const firstEv = data.da_yun[0]?.start_event;
    if (firstEv) {
      lines.push(`- **Quy tắc Nạp Âm Giao Vận (Niên mệnh hành ${vnElement(firstEv.element)})**: Giao vận vào tiết **${vnTerm(firstEv.term)}**, giờ **${vnBranch(firstEv.hour_branch)}** (khởi đầu: ${firstEv.date} ${firstEv.window_start?.split(' ')[1] || ''}–${firstEv.window_end?.split(' ')[1] || ''})`);
    }
    lines.push('');
    lines.push(`| Bước | Đại Vận | Tuổi mụ | Năm bắt đầu | 5 năm đầu (Can vận) | 5 năm sau (Chi vận) | Thần Sát Đại Vận (tiêu biểu) |`);
    lines.push(`| :---: | :---: | :---: | :---: | :---: | :---: | :--- |`);
    for (const dy of data.da_yun.slice(0, 10)) {
      const sYear = dy.start_year;
      const mYear = dy.stem_to_branch_event?.year || (sYear ? sYear + 5 : '');
      const eYear = sYear ? sYear + 9 : '';
      const ss = (dy.shen_sha || []).slice(0, 5).map(vnShenSha).join(', ');
      lines.push(`| ${dy.index} | **${vnPillar(dy.pillar)}** | ${dy.start_age}–${dy.end_age} | ${sYear || ''} | ${vnStem(dy.heavenly_stem)} (${sYear}–${mYear}) | ${vnBranch(dy.earthly_branch)} (${mYear}–${eYear}) | ${ss || '—'} |`);
    }
  }
  lines.push('');

  // Động cơ phán bàn Manh Phái
  const bj = data.blind_judgment;
  lines.push(`## 5. Kết Quả Động Cơ Phán Bàn Manh Phái (BlindJudgmentEngine ${bj?.engine_version || ''})`);
  if (bj && bj.ok) {
    const pri = bj.mainline?.primary;
    const sec = bj.mainline?.secondary;
    if (pri) {
      lines.push(`- **Đệ Nhất Chủ Công**: **${translateTitle(pri.title)}** (${GONG_TYPE_VN[pri.type] || pri.type}) — Mã luật: \`${pri.ruleId || pri.id}\``);
      lines.push(`- **Trạng thái thành lập**: ${STATUS_VN[pri.status] || pri.status} | **Cấp độ làm công (nội bộ)**: \`${pri.gong_level || '—'}\` (Điểm xếp hạng: ${pri.rank_score ?? '—'})`);
      lines.push(`- **Chủ thể phát công (Actor)**: ${(pri.actorNodes || []).map(vnNodeId).join(', ')} → **Đối tượng chịu công (Target)**: ${(pri.targetNodes || []).map(vnNodeId).join(', ')}`);
      lines.push(`- **Quy thuộc thành quả (Ownership)**: ${OWNERSHIP_VN[pri.ownership?.result] || pri.ownership?.result || '—'} (Độ tin cậy: ${pri.ownership?.confidence || '—'})`);
      lines.push(`- **Hướng làm công**: ${DIRECTION_VN[pri.gongDirection] || pri.gongDirection || '—'}`);
      lines.push(`- **Chính Cục / Phản Cục**: ${ZHENGFAN_VN[pri.zhengFan] || pri.zhengFan || '—'}`);
    } else {
      lines.push(`- **Đệ Nhất Chủ Công**: Mệnh cục chưa hình thành vòng làm công khép kín nổi bật → ưu tiên luận theo **Tượng Pháp & Khí Thế**`);
    }
    if (sec) {
      lines.push(`- **Thứ Công (Phụ tuyến)**: **${translateTitle(sec.title)}** (${GONG_TYPE_VN[sec.type] || sec.type}) — Trạng thái: ${STATUS_VN[sec.status] || sec.status} — Cấp: \`${sec.gong_level || '—'}\``);
    }

    // Khí thế
    if (bj.qishi?.dominant) {
      const dom = bj.qishi.dominant;
      const elems = (dom.elements || []).map(vnElement).join(' – ');
      lines.push(`- **Khí Thế (Đảng Thế) nổi trội**: **${elems}** (Điểm trọng số: ${dom.score}, Khắc chế mục tiêu: ${vnElement(dom.targetElement)}, Độ tin cậy: ${dom.confidence})`);
    } else {
      lines.push(`- **Khí Thế**: Không có đảng thế thiên lệch áp đảo; ngũ hành tương đối phân tán`);
    }

    // Toàn bộ các đường làm công phát hiện được
    const validPaths = (bj.gong_paths || []).filter(g => g.status === 'effective' || g.status === 'conditional' || g.status === 'countered').slice(0, 8);
    if (validPaths.length) {
      lines.push('');
      lines.push(`### Các Đường Làm Công Phát Hiện Trong Nguyên Cục`);
      lines.push(`| Mã | Tên Cấu Trúc | Loại | Chủ thể → Mục tiêu | Trạng thái | Quy thuộc | Chính/Phản | Cấp |`);
      lines.push(`| :---: | :--- | :---: | :--- | :--- | :--- | :--- | :---: |`);
      for (const g of validPaths) {
        const act = (g.actorNodes || []).map(vnNodeId).join('+');
        const tgt = (g.targetNodes || []).map(vnNodeId).join('+');
        lines.push(`| ${g.id} | ${translateTitle(g.title)} | ${GONG_TYPE_VN[g.type] || g.type} | ${act} → ${tgt} | ${STATUS_VN[g.status] || g.status} | ${OWNERSHIP_VN[g.ownership?.result] || g.ownership?.result || '—'} | ${ZHENGFAN_VN[g.zhengFan] || g.zhengFan || '—'} | ${g.gong_level || '—'} |`);
      }
    }

    // Quan hệ Hình Xung Hợp Xuyên Mộ trong Nguyên Cục
    const rels = (bj.relations || []).filter(r => r.layer === 'original' && !['generate', 'same'].includes(r.type));
    if (rels.length) {
      lines.push('');
      lines.push(`### Quan Hệ Can Chi Nguyên Cục (Hợp – Xung – Hình – Xuyên – Phá – Mộ – Khắc)`);
      for (const r of rels) {
        const nodes = (r.nodes || []).map(vnNodeId).join(' ↔ ');
        const adj = r.adjacent ? 'Dán thân (kề nhau)' : (r.distance !== undefined ? `Cách ${r.distance} trụ` : 'Tàng can / Liên đới');
        lines.push(`- [${r.id}] **${REL_TYPE_VN[r.type] || r.type}**: ${nodes} (${adj})`);
      }
    }

    // Phân tầng Căn Khí (Root Strata v1.9)
    if (bj.roots && bj.roots.length) {
      lines.push('');
      lines.push(`### Phân Tầng Căn Khí Thiên Can (Root Strata v1.9)`);
      for (const rt of bj.roots) {
        const directCount = (rt.direct_root_strata || []).length;
        const extCount = (rt.external_support_strata || []).length;
        const cap = rt.actor_capable ? 'Đủ lực phát công' : 'Hư thấu / Lực yếu';
        lines.push(`- **${vnNodeId(rt.stemNodeId)}**: ${ROOT_STATUS_VN[rt.status] || rt.status} | Căn trực tiếp tọa hạ: ${directCount} | Ngoại viện trụ khác: ${extCount} → **${cap}**`);
      }
    }

    // Timing / State Replay cho năm hiện tại hoặc năm chọn
    const targetYear = opts.year ? Number(opts.year) : (bj.timing?.current_year || new Date().getFullYear());
    if (bj.timing?.available) {
      lines.push('');
      lines.push(`### Tuế Vận & Tái Hiện Trạng Thái (State Replay — Năm ${bj.timing.current_year})`);
      if (bj.timing.dayun) {
        const tdy = bj.timing.dayun;
        const activeStr = tdy.active_component === 'stem'
          ? `Can vận **${vnStem(tdy.active_value)}** (5 năm đầu)`
          : `Chi vận **${vnBranch(tdy.active_value)}** (5 năm sau)`;
        lines.push(`- **Đại vận hiện hành**: **${vnPillar(tdy.pillar)}** (từ ${tdy.start_year}, ${tdy.start_age} tuổi mụ) — Đang hành: ${activeStr}`);
      }
      if (bj.timing.liunian) {
        lines.push(`- **Lưu niên hiện hành**: **${bj.timing.liunian.year} (${vnPillar(bj.timing.liunian.ganzhi)})** — Lập Xuân: ${bj.timing.liunian.start_event?.date || ''} ${bj.timing.liunian.start_event?.time || ''}`);
      }
      if (bj.timing.state_replay?.available) {
        const sr = bj.timing.state_replay;
        const dyState = REPLAY_STATE_VN[sr.dayun?.state] || sr.dayun?.state || '—';
        const lnState = REPLAY_STATE_VN[sr.liunian?.state] || sr.liunian?.state || '—';
        lines.push(`- **Tái hiện Chủ Công (State Replay)**: Đại vận: **${dyState}** (${sr.dayun?.engaged ? 'Đã tiếp quản Chủ Công' : 'Chưa trực tiếp tiếp quản'}) | Lưu niên: **${lnState}** (${sr.liunian?.engaged ? 'Trực tiếp kích hoạt' : 'Tạo tín hiệu ứng kỳ'})`);
      }
    }

    // Nếu người dùng yêu cầu năm cụ thể khác với năm mặc định của engine, tra Đại Vận + Lưu Niên tương ứng
    if (opts.year && data.da_yun) {
      const yr = Number(opts.year);
      let foundDy = null, foundLn = null;
      for (const dy of data.da_yun) {
        for (const ln of dy.liu_nian || []) {
          if (Number(ln.year) === yr) { foundDy = dy; foundLn = ln; break; }
        }
        if (foundLn) break;
      }
      if (foundDy && foundLn) {
        const phaseTxt = foundLn.active_dayun_component === 'stem'
          ? `5 năm Can vận (${vnStem(foundDy.heavenly_stem)})`
          : `5 năm Chi vận (${vnBranch(foundDy.earthly_branch)})`;
        const lnSs = (foundLn.shen_sha || []).slice(0, 6).map(vnShenSha).join(', ');
        const cleanAge = String(foundLn.age || '').replace(/岁/g, '');
        lines.push('');
        lines.push(`### Chi Tiết Năm Trọng Điểm Đã Chọn: ${yr}`);
        lines.push(`- **Lưu niên ${yr}**: **${vnPillar(foundLn.ganzhi || foundLn.pillar)}** (${cleanAge} tuổi mụ)`);
        lines.push(`- **Nằm trong Đại Vận**: **${vnPillar(foundDy.pillar)}** — Giai đoạn: **${phaseTxt}**`);
        if (lnSs) lines.push(`- **Thần Sát Lưu Niên ${yr}**: ${lnSs}`);
      }
    }

    // Lưu nguyệt nếu yêu cầu --liuyue
    if (opts.liuyue) {
      const adapter = new LocalChartAdapter();
      const fmYear = targetYear;
      const months = adapter.buildFlowMonths(fmYear, b.day_pillar.heavenly_stem);
      if (months && months.length) {
        lines.push('');
        lines.push(`### Bảng 12 Lưu Nguyệt Theo Tiết Lệnh — Năm ${fmYear}`);
        lines.push(`| Tháng tiết lệnh | Can Chi | Thập Thần (Can / Chi) | Tiết khởi đầu | Thời điểm giao tiết |`);
        lines.push(`| :---: | :---: | :--- | :--- | :--- |`);
        for (let i = 0; i < months.length; i++) {
          const m = months[i];
          const pName = vnPillar(m.pillar || `${m.heavenly_stem || ''}${m.earthly_branch || ''}`);
          const ssTxt = `${vnShiShen(m.stem_shi_shen)} / ${vnShiShen(m.branch_shi_shen)}`;
          const tName = vnTerm(m.start_term || m.term || '');
          const tTime = m.start_event?.window_start || (m.start_event ? `${m.start_event.date} ${m.start_event.time}` : '');
          lines.push(`| Tháng ${i + 1} | **${pName}** | ${ssTxt} | ${tName} | ${tTime} |`);
        }
      }
    }
  } else {
    lines.push(`- Cảnh báo: Động cơ phán bàn trả về lỗi (${bj?.message || 'không rõ'}). Dữ liệu Tứ Trụ cơ bản vẫn chính xác.`);
  }

  return lines.join('\n');
}

function main() {
  const args = parseArgs(process.argv);
  if (args.help) {
    printHelp();
    process.exit(0);
  }

  try {
    const gender = parseGenderArg(args.gender);
    let payload;
    let cityLabel = '';

    if (args.pillars) {
      let rawList = String(args.pillars).split(/[,;|/]+/).map(s => s.trim()).filter(Boolean);
      if (rawList.length === 1) {
        rawList = String(args.pillars).trim().split(/\s+/).filter(Boolean);
      }
      if (rawList.length !== 4) {
        throw new Error('Tham số --pillars phải gồm đúng 4 trụ (Năm, Tháng, Ngày, Giờ). VD: --pillars "Canh Ngọ, Nhâm Ngọ, Tân Hợi, Ất Mùi"');
      }
      const [y, m, d, h] = rawList.map(parseSinglePillar);
      payload = {
        name: args.name || '',
        gender,
        input_mode: 'pillars',
        direct_pillars: {
          year: `${y.stem}${y.branch}`,
          month: `${m.stem}${m.branch}`,
          day: `${d.stem}${d.branch}`,
          hour: `${h.stem}${h.branch}`
        },
        direct_birth_year: args['birth-year'] || '',
        direct_qiyun_year: args['qiyun-year'] || ''
      };
    } else {
      if (!args.date || !args.time) {
        printHelp();
        process.exit(1);
      }
      let lon = args.lon !== undefined ? Number(args.lon) : null;
      let tz = args.tz || '';
      if (args.city) {
        const found = lookupCity(args.city);
        if (!found && lon === null) {
          throw new Error(`Không tìm thấy tỉnh/thành "${args.city}" trong bảng tra. Hãy truyền trực tiếp --lon <kinh độ> --tz <múi giờ>.`);
        }
        if (found) {
          if (lon === null) lon = found.lon;
          if (!tz) tz = found.tz;
          cityLabel = `${found.name} (Kinh độ ${lon}°, Múi giờ ${tz})`;
        }
      }
      const useTst = !args.noTst && lon !== null;
      if (!tz) tz = 'Asia/Ho_Chi_Minh';
      if (!cityLabel && lon !== null) cityLabel = `Kinh độ ${lon}°, Múi giờ ${tz}`;

      payload = {
        name: args.name || '',
        birthday: args.date,
        birth_time: args.time,
        gender,
        is_lunar: Boolean(args.lunar),
        is_leap: Boolean(args.leap),
        use_true_solar_time: useTst,
        longitude: lon,
        timezone_id: tz,
        birth_region: cityLabel || args.city || ''
      };
    }

    const res = computePaipan(payload);
    if (!res.ok) {
      console.error(`Lỗi lập lá số: ${res.message}`);
      process.exit(2);
    }

    if (args.json) {
      console.log(JSON.stringify(res.data, null, 2));
    } else {
      console.log(formatMarkdown(res.data, {
        name: args.name || '',
        gender,
        date: args.date,
        time: args.time,
        tz: payload.timezone_id,
        cityLabel,
        birthYear: args['birth-year'],
        year: args.year,
        liuyue: Boolean(args.liuyue)
      }));
    }
  } catch (err) {
    console.error(`Lỗi: ${err.message}`);
    process.exit(1);
  }
}

main();
