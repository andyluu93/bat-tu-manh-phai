#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ENGINE_API_PATH = path.resolve(__dirname, '..', 'engine', 'dist', 'api.js');
const ENGINE_ADAPTER_PATH = path.resolve(__dirname, '..', 'engine', 'dist', 'core', 'LocalChartAdapter.js');
const ENGINE_PAIPAN_PATH = path.resolve(__dirname, '..', 'engine', 'dist', 'core', 'LocalPaipan.js');
const ENGINE_JUDGMENT_PATH = path.resolve(__dirname, '..', 'engine', 'dist', 'core', 'judgment', 'BlindJudgmentEngine.js');
const CITIES_PATH = path.resolve(__dirname, 'vn_cities.json');

const { computePaipan } = require(ENGINE_API_PATH);
const { LocalChartAdapter } = require(ENGINE_ADAPTER_PATH);
const { LocalPaipan } = require(ENGINE_PAIPAN_PATH);
const { BlindJudgmentEngine } = require(ENGINE_JUDGMENT_PATH);

// === BẢNG CHUYỂN NGỮ HÁN - VIỆT CHUẨN MANH PHÁI ===
const STEM_VN = {
  '甲': 'Giáp', '乙': 'Ất', '丙': 'Bính', '丁': 'Đinh', '戊': 'Mậu',
  '己': 'Kỷ', '庚': 'Canh', '辛': 'Tân', '壬': 'Nhâm', '癸': 'Quý'
};
const BRANCH_VN = {
  '子': 'Tý', '丑': 'Sửu', '寅': 'Dần', '卯': 'Mão', '辰': 'Thìn', '巳': 'Tỵ',
  '午': 'Ngọ', '未': 'Mùi', '申': 'Thân', '酉': 'Dậu', '戌': 'Tuất', '亥': 'Hợi'
};
const STEMS_ORDER = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const BRANCHES_ORDER = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const YANG_STEMS = new Set(['甲', '丙', '戊', '庚', '壬']);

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
  '红鸾': 'Hồng Loan', '天喜': 'Thiên Hỷ', '魁罡': 'Khôi Canh', '魁罡日': 'Khôi Canh Nhật', '金舆': 'Kim Dư',
  '天医': 'Thiên Y', '学堂': 'Học Đường', '词馆': 'Từ Quán', '正学堂': 'Chính Học Đường',
  '正词馆': 'Chính Từ Quán', '空亡': 'Không Vong', '十灵日': 'Thập Linh Nhật',
  '孤鸾煞': 'Cô Loan Sát', '阴差阳错': 'Âm Sai Dương Thác', '阴阳差错': 'Âm Dương Sai Thác', '童子煞': 'Đồng Tử Sát',
  '九丑日': 'Cửu Sửu Nhật', '六秀日': 'Lục Tú Nhật', '八专日': 'Bát Chuyên Nhật',
  '天转日': 'Thiên Chuyển Nhật', '地转日': 'Địa Chuyển Nhật', '天赦日': 'Thiên Xá Nhật', '四废日': 'Tứ Phế Nhật',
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
  'sheng_xie_yong': 'Sinh Tiết Dụng', 'composite': 'Phức Hợp Làm Công',
  'xiang_fallback': 'Tượng Pháp Phụ Trợ'
};
const STATUS_VN = {
  'effective': 'Hiệu quả thành lập', 'conditional': 'Thành lập có điều kiện',
  'intent_only': 'Mới ở mức ý hướng', 'broken': 'Chủ tuyến tổn thương / Phản cục',
  'countered': 'Phản cục / Bị phá', 'invalid': 'Không thành lập'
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
  'stage_engaged': 'Chủ Công bước vào giai đoạn ứng nghiệm',
  'strengthened': 'Tăng cường Chủ Công',
  'strengthened_candidate': 'Ứng viên tăng cường sức tải Chủ Công',
  'altered_candidate': 'Biến động cấu trúc Chủ Công (cần trọng tài ngữ cảnh)',
  'transformed_candidate': 'Biến đổi tổ hợp tam hợp/tam hội/tam hình (cần xét cải tính)',
  'activated': 'Kích hoạt ứng kỳ',
  'weakened': 'Suy giảm / Gặp lực cản',
  'broken_candidate': 'Nguy cơ phá cục (cần kiểm chứng)'
};
const STAGE_GATE_VN = {
  'engaged': 'Đã mở cổng ứng kỳ (Đại vận tiếp quản Chủ tuyến)',
  'context_only': 'Chỉ có bối cảnh sinh khắc (Chưa mở cổng đại sự)',
  'quiet': 'Tĩnh (Đại vận chưa tiếp quản Chủ tuyến)'
};
const TIMING_EFFECT_VN = {
  'identity_triggered': 'Kích hoạt ứng kỳ danh phận (Phản khách vi chủ / Đáo vị)',
  'state_changed': 'Trạng thái Chủ Công biến chuyển',
  'activated': 'Trực tiếp dẫn động quan hệ Chủ tuyến',
  'stage_context': 'Đại vận mở cổng, Lưu niên đóng vai trò bối cảnh',
  'neutral': 'Bình ổn / Chưa phát sinh xung hợp trực tiếp lên Chủ tuyến',
  'unknown': 'Chưa xác định (thiếu thông tin khởi vận)'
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
const LUCK_LAYER_VN = {
  'dayun': 'Đại vận', 'liunian': 'Lưu niên', 'liuyue': 'Lưu nguyệt'
};
const LUCK_REL_SHORT_VN = {
  'same_char': 'phục ngâm / đáo vị',
  'combine': 'hợp',
  'clash': 'xung',
  'harm': 'xuyên (hại)',
  'break': 'phá',
  'punish': 'hình',
  'tonglu': 'thông lộc',
  'yuanshen': 'nguyên thân'
};
const IDENTITY_TYPE_VN = {
  'tonglu_appearance': 'Thông lộc đáo vị',
  'yuanshen_appearance': 'Nguyên thân đáo vị',
  'same_stem_appearance': 'Đồng Thiên Can đáo vị',
  'same_branch_appearance': 'Đồng Địa Chi đáo vị',
  'hidden_stem_manifestation': 'Tàng can thấu xuất',
  'hidden_form_appearance': 'Tàng can hiện hình tại chi'
};

function vnStem(s) { return STEM_VN[s] || s || ''; }
function vnBranch(b) { return BRANCH_VN[b] || b || ''; }
function vnPillar(p) {
  if (!p) return '';
  const chars = Array.from(String(p).trim());
  if (chars.length === 2 && STEM_VN[chars[0]] && BRANCH_VN[chars[1]]) {
    return `${STEM_VN[chars[0]]} ${BRANCH_VN[chars[1]]}`;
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
function yearToGanzhi(year) {
  const y = Number(year);
  if (!Number.isFinite(y) || y <= 0) return '';
  const si = ((y - 4) % 10 + 10) % 10;
  const bi = ((y - 4) % 12 + 12) % 12;
  return `${STEMS_ORDER[si]}${BRANCHES_ORDER[bi]}`;
}
function trimMinute(ts) {
  if (!ts) return '';
  const m = /^(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2})/.exec(String(ts).trim());
  return m ? m[1] : String(ts).trim();
}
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
    ['复合做功', 'Phức Hợp Làm Công'],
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
  for (const [zh, vi] of Object.entries(STEM_VN)) {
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

function translateEngineError(msg) {
  const raw = String(msg || '').trim();
  if (!raw) return 'Lỗi không xác định từ động cơ lập bàn.';
  const pillarLabelVn = { '年柱': 'Trụ Năm', '月柱': 'Trụ Tháng', '日柱': 'Trụ Ngày', '时柱': 'Trụ Giờ' };

  let m = /^(年柱|月柱|日柱|时柱)格式无效/.exec(raw);
  if (m) return `${pillarLabelVn[m[1]]} không đúng định dạng; vui lòng nhập đúng tổ hợp Can Chi trong 60 Hoa Giáp.`;

  m = /^(年柱|月柱|日柱|时柱)[“"](.+?)[”"]不是合法六十甲子/.exec(raw);
  if (m) {
    const pVn = vnPillar(m[2]) || m[2];
    return `${pillarLabelVn[m[1]]} "${pVn}" (${m[2]}) không thuộc 60 Hoa Giáp hợp lệ (Can Dương chỉ ghép Chi Dương, Can Âm chỉ ghép Chi Âm).`;
  }

  m = /^月柱与年柱不符合五虎遁规则：(.+?)年对应当前月支应为(.+)$/.exec(raw);
  if (m) {
    return `Trụ Tháng không khớp quy tắc Ngũ Hổ Độn với Trụ Năm: Năm ${vnPillar(m[1])} ứng với chi tháng này phải là ${vnPillar(m[2])}.`;
  }

  m = /^时柱与日柱不符合五鼠遁规则：(.+?)日对应当前时支应为([^，]+)(?:，夜子时亦可为(.+))?$/.exec(raw);
  if (m) {
    const nightNote = m[3] ? ` (hoặc Vãn Tý 23:00–24:00 là ${vnPillar(m[3])})` : '';
    return `Trụ Giờ không khớp quy tắc Ngũ Thử Độn với Trụ Ngày: Ngày ${vnPillar(m[1])} ứng với chi giờ này phải là ${vnPillar(m[2])}${nightNote}.`;
  }

  m = /^出生年份\s*(\d+)\s*与年柱\s*(.+?)\s*不一致/.exec(raw);
  if (m) return `Năm sinh ${m[1]} không khớp với Trụ Năm ${vnPillar(m[2])}, vui lòng kiểm tra lại (lưu ý ranh giới Lập Xuân).`;

  m = /^农历转公历失败:\s*(.+)$/.exec(raw);
  if (m) return `Không đổi được ngày Âm lịch sang Dương lịch (${m[1].replace('（闰月）', ' - tháng nhuận')}); kiểm tra lại ngày hoặc tháng nhuận.`;

  if (raw.includes('请填写完整的出生日期和时间') || raw.includes('出生日期或时间格式无效') || raw.startsWith('出生日期格式无效')) {
    return 'Định dạng ngày sinh hoặc giờ sinh không hợp lệ (cần dùng --date YYYY-MM-DD và --time HH:MM).';
  }
  if (raw === '出生日期无效') return 'Ngày sinh Dương lịch không hợp lệ (kiểm tra lại số ngày trong tháng / năm nhuận).';
  if (raw === '出生时间无效') return 'Giờ sinh không hợp lệ (giờ từ 00–23, phút từ 00–59).';
  if (raw === '农历出生日期无效') return 'Ngày sinh Âm lịch không hợp lệ (hoặc năm đó không có tháng nhuận này).';
  if (raw.includes('出生年份应填写')) return 'Năm sinh (--birth-year) phải nằm trong khoảng 1600–2200.';
  if (raw.includes('盲派起运年龄应填写')) return 'Tuổi khởi vận Manh Phái (--qiyun-year) phải là số nguyên từ 1 đến 10 tuổi mụ.';
  if (raw.includes('出生地经度') || raw.includes('启用真太阳时时')) {
    return 'Khi bật Chân Thái Dương Thời, cần truyền kinh độ hợp lệ (-180 đến 180) qua --lon hoặc truyền --city.';
  }
  if (raw.includes('IANA 时区无效')) return 'Múi giờ IANA (--tz) không hợp lệ (ví dụ hợp lệ: Asia/Ho_Chi_Minh, Asia/Shanghai, America/New_York).';
  if (raw.includes('UTC 时区偏移')) return 'Độ lệch múi giờ UTC phải nằm trong khoảng -14 đến +14.';
  if (raw === '性别参数无效') return 'Giới tính không hợp lệ (hãy dùng "nam" hoặc "nu").';
  if (raw === '布尔参数格式无效') return 'Tham số logic (boolean) không hợp lệ.';
  if (raw === '请求数据格式无效') return 'Dữ liệu đầu vào lập lá số không hợp lệ.';
  if (raw.includes('夏令时跳时') || raw.includes('不存在')) return 'Giờ sinh rơi vào khoảng nhảy giờ Mùa Hè (DST) không tồn tại ở múi giờ địa phương.';
  return raw;
}

function formatTriggerVn(t, factsById) {
  if (!t) return '';
  const layer = LUCK_LAYER_VN[t.layer] || t.layer || 'Tuế vận';
  const node = t.targetNodeId && factsById ? factsById[t.targetNodeId] : null;
  const nodeCharVn = node ? (STEM_VN[node.char] || BRANCH_VN[node.char] || node.char) : '';
  const targetLabel = t.targetNodeId ? `${vnNodeId(t.targetNodeId)}${nodeCharVn ? ` (${nodeCharVn})` : ''}` : '';

  if (t.type === 'cross_phase_activate') {
    const rel = LUCK_REL_SHORT_VN[t.relation] || t.relation || 'tác động';
    return `${layer}: Lưu niên ${rel} nửa vận chưa đương lệnh → kích hoạt sớm/gọi dậy nửa vận kia`;
  }
  if (t.type === 'cross_phase_identity_activate') {
    const rel = LUCK_REL_SHORT_VN[t.relation] || t.relation || 'thông lộc/nguyên thân';
    return `${layer}: Lưu niên ${rel} với nửa vận chưa đương lệnh → gọi dậy cả trụ Đại vận`;
  }
  if (t.type === 'identity_appearance') {
    const idLabel = IDENTITY_TYPE_VN[t.identity_type] || 'Đáo vị danh phận';
    return `${layer}: ${idLabel}${targetLabel ? ` → ứng với ${targetLabel}` : ''}`;
  }
  const typeMap = {
    'appearance': 'Phục ngâm / đồng tự đáo vị',
    'combine_activate': 'Hợp động',
    'clash_activate': 'Xung động',
    'harm_activate': 'Tương xuyên (hại)',
    'break_activate': 'Tương phá',
    'punish_activate': 'Tương hình'
  };
  const act = typeMap[t.type] || t.type || 'Dẫn động';
  return `${layer}: ${act}${targetLabel ? ` → ${targetLabel}` : ''}`;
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

const ADMIN_PREFIXES = [
  'thanh pho truc thuoc trung uong ',
  'thanh pho ',
  'dac khu ',
  'thi tran ',
  'thi xa ',
  'phuong ',
  'huyen ',
  'quan ',
  'tinh ',
  'dao ',
  'tp ',
  'tx ',
  'tt ',
  'q ',
  'h ',
  'p '
];

function stripAdminPrefix(normStr) {
  let cur = String(normStr || '').trim();
  for (let pass = 0; pass < 2; pass++) {
    let changed = false;
    for (const prefix of ADMIN_PREFIXES) {
      if (cur.startsWith(prefix)) {
        const rest = cur.slice(prefix.length).trim();
        if (rest && /[a-z]/.test(rest)) {
          cur = rest;
          changed = true;
          break;
        }
      }
    }
    if (!changed) break;
  }
  return cur;
}

const VN_TO_STEM = {
  'giap': '甲', 'at': '乙', 'binh': '丙', 'dinh': '丁', 'mau': '戊',
  'ky': '己', 'ki': '己', 'canh': '庚', 'tan': '辛', 'nham': '壬', 'quy': '癸'
};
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
  const rawLower = s.toLowerCase().trim();
  const rawTokens = rawLower.split(/[\s\-_]+/).filter(Boolean);
  if (rawTokens.length === 2) {
    const stemKey = normalizeAscii(rawTokens[0]);
    const stemChar = VN_TO_STEM[stemKey] || null;
    const rawBranch = rawTokens[1];
    const normBranch = normalizeAscii(rawBranch);
    let branchChar = null;
    if (rawBranch === 'tỵ' || rawBranch === 'tị') {
      branchChar = '巳';
    } else if (rawBranch === 'tý' || rawBranch === 'tí') {
      branchChar = '子';
    } else if (normBranch === 'ty' || normBranch === 'ti') {
      // Trong 60 Hoa Giáp: Can Dương chỉ ghép Tý (子), Can Âm chỉ ghép Tỵ (巳)
      branchChar = stemChar ? (YANG_STEMS.has(stemChar) ? '子' : '巳') : null;
    } else {
      branchChar = VN_TO_BRANCH[normBranch] || null;
    }
    if (stemChar && branchChar) return { stem: stemChar, branch: branchChar };
  }
  throw new Error(`Không nhận diện được trụ Can Chi: "${raw}". Dùng dạng "Canh Ngọ", "Quý Tỵ" hoặc "庚午".`);
}

function escapeRegExp(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasWordSequence(haystack, needle) {
  if (!haystack || !needle) return false;
  const re = new RegExp(`(?:^|\\s)${escapeRegExp(needle)}(?:$|\\s)`);
  return re.test(haystack);
}

function buildCityIndex(allCities) {
  return allCities.map((city) => {
    const baseName = String(city.name || '').replace(/\s*\([^)]*\)/g, '').trim();
    const rawForms = new Set(
      [city.name, baseName, ...(city.aliases || [])]
        .map(v => String(v || '').trim().toLowerCase())
        .filter(Boolean)
    );
    const normKeys = new Set();
    for (const f of [city.name, baseName, ...(city.aliases || [])]) {
      const n = normalizeAscii(f);
      if (n) {
        normKeys.add(n);
        const stripped = stripAdminPrefix(n);
        if (stripped) normKeys.add(stripped);
      }
    }
    return { city, baseName, rawForms, normKeys: [...normKeys] };
  });
}

function lookupCity(cityQuery) {
  if (!cityQuery) return null;
  const rawQuery = String(cityQuery).trim();
  if (!rawQuery) return null;
  const db = JSON.parse(fs.readFileSync(CITIES_PATH, 'utf8'));
  const all = [...(db.vietnam || []), ...(db.international || [])];
  const indexed = buildCityIndex(all);

  const exactMatchSegment = (seg) => {
    const rawLow = String(seg || '').trim().toLowerCase();
    if (!rawLow) return null;
    for (const item of indexed) {
      if (item.rawForms.has(rawLow)) return item.city;
    }
    const qNorm = normalizeAscii(seg);
    if (!qNorm) return null;
    const qClean = stripAdminPrefix(qNorm);
    for (const item of indexed) {
      if (item.normKeys.includes(qNorm) || (qClean && item.normKeys.includes(qClean))) {
        return item.city;
      }
    }
    return null;
  };

  // Pass 1a: khớp chính xác toàn chuỗi (giữ nguyên các tên có dấu gạch ngang như "Bà Rịa - Vũng Tàu")
  const wholeExact = exactMatchSegment(rawQuery);
  if (wholeExact) return wholeExact;

  // Pass 1b: tách theo dấu phẩy / chấm phẩy / gạch chéo ("Quận 1, TP.HCM", "Thủ Đức, TP.HCM")
  const commaSegments = rawQuery.split(/[,;/|]+/).map(s => s.trim()).filter(Boolean);
  if (commaSegments.length > 1) {
    for (const seg of commaSegments) {
      const hit = exactMatchSegment(seg);
      if (hit) return hit;
    }
  }

  // Pass 1c: tách theo dấu gạch ngang có khoảng trắng ("Quận 1 - TP.HCM")
  const dashSegments = rawQuery.split(/\s+[-–—]\s+/).map(s => s.trim()).filter(Boolean);
  if (dashSegments.length > 1) {
    for (const seg of dashSegments) {
      const hit = exactMatchSegment(seg);
      if (hit) return hit;
    }
  }

  // Pass 2: fallback theo ranh giới từ (chặn chuỗi ngắn < 4 ký tự & chặn kết quả mơ hồ trùng nhiều tỉnh)
  const fallbackSegments = commaSegments.length > 1 ? [...commaSegments, rawQuery] : [rawQuery];
  for (const seg of fallbackSegments) {
    const qNorm = normalizeAscii(seg);
    const qClean = stripAdminPrefix(qNorm);
    if (!qClean || qClean.length < 4) continue;

    // 2a: câu truy vấn dài chứa trọn tên tỉnh/thành hoặc alias đa âm tiết (>= 5 ký tự hoặc >= 2 từ)
    let bestContained = null;
    let bestLen = 0;
    for (const item of indexed) {
      for (const k of item.normKeys) {
        if (k.length < 4) continue;
        if (!k.includes(' ') && k.length < 5) continue;
        if (hasWordSequence(qClean, k) || hasWordSequence(qNorm, k)) {
          if (k.length > bestLen) {
            bestLen = k.length;
            bestContained = item.city;
          }
        }
      }
    }
    if (bestContained) return bestContained;

    // 2b: tên tỉnh/thành hoặc alias chứa từ khóa truy vấn (chỉ nhận nếu khớp duy nhất 1 địa danh)
    const matchedCities = [];
    for (const item of indexed) {
      if (item.normKeys.some(k => k.length >= 4 && hasWordSequence(k, qClean))) {
        matchedCities.push(item);
      }
    }
    if (matchedCities.length === 1) return matchedCities[0].city;
    if (matchedCities.length > 1 && seg === rawQuery) {
      const sample = matchedCities.slice(0, 5).map(m => m.baseName).join(', ');
      throw new Error(`Địa danh "${cityQuery}" quá ngắn hoặc trùng nhiều tỉnh/thành (${sample}${matchedCities.length > 5 ? '...' : ''}). Vui lòng ghi rõ tên tỉnh/thành phố.`);
    }
  }

  return null;
}

function parseYearsRange(rawYears, fallbackBaseYear) {
  if (rawYears === true) {
    return { startYear: fallbackBaseYear, endYear: fallbackBaseYear + 4 };
  }
  const s = String(rawYears || '').trim();
  const mRange = /^(\d{4})\s*(?:[-–—~]|(?:\.\.))\s*(\d{4})$/.exec(s);
  if (mRange) {
    const a = Number(mRange[1]);
    const b = Number(mRange[2]);
    if (a < 1600 || b > 2200 || b < a) {
      throw new Error(`Khoảng năm --years "${rawYears}" không hợp lệ (cần từ năm nhỏ đến năm lớn trong khoảng 1600–2200, VD: --years 2026-2030).`);
    }
    if (b - a > 30) {
      throw new Error(`Khoảng năm --years "${rawYears}" quá dài (tối đa 31 năm mỗi lần tra).`);
    }
    return { startYear: a, endYear: b };
  }
  const mSingle = /^(\d{4})$/.exec(s);
  if (mSingle) {
    const a = Number(mSingle[1]);
    if (a < 1600 || a > 2200) throw new Error(`Năm --years "${rawYears}" phải nằm trong khoảng 1600–2200.`);
    return { startYear: a, endYear: a + 4 };
  }
  throw new Error(`Định dạng --years "${rawYears}" không hợp lệ. Hãy dùng dạng --years 2026-2030.`);
}

function findDayunLiunianForYear(chart, yr) {
  for (const dy of chart.da_yun || []) {
    for (const ln of dy.liu_nian || []) {
      if (Number(ln.year) === Number(yr)) return { dy, ln };
    }
  }
  return { dy: null, ln: null };
}

function formatHandoverEventVn(dy, ln, prevDy) {
  if (!ln || !ln.is_transition_year || !ln.transition_event) return '';
  const ev = ln.transition_event;
  const termName = vnTerm(ev.term || '');
  const hourBr = vnBranch(ev.hour_branch || '');
  const winStartTime = (ev.window_start || '').split(' ')[1] || '';
  const winEndTime = (ev.window_end || '').split(' ')[1] || '';
  const timeRange = winStartTime && winEndTime ? ` ${winStartTime}–${winEndTime}` : (winStartTime ? ` ${winStartTime}` : '');
  const beforeComp = ln.component_before_transition;
  const beforeVal = ln.value_before_transition;
  const afterComp = ln.component_after_transition;
  const afterVal = ln.value_after_transition;

  let beforeTxt = 'Chưa khởi vận';
  if (beforeComp === 'branch' && beforeVal) {
    beforeTxt = `Chi vận ${vnBranch(beforeVal)}${prevDy ? ` (${vnPillar(prevDy.pillar)})` : ''}`;
  } else if (beforeComp === 'stem' && beforeVal) {
    beforeTxt = `Can vận ${vnStem(beforeVal)} (${vnPillar(dy?.pillar)})`;
  }
  const afterTxt = afterComp === 'branch'
    ? `Chi vận ${vnBranch(afterVal)} (Đại vận ${vnPillar(dy?.pillar)})`
    : `Can vận ${vnStem(afterVal)} (Đại vận ${vnPillar(dy?.pillar)})`;

  return `Giao vận ${ev.date}${timeRange} (Tiết ${termName}${hourBr ? `, giờ ${hourBr}` : ''}): ${beforeTxt} → ${afterTxt}`;
}

function buildMultiYearRoadmap(chart, startYear, endYear) {
  const engine = new BlindJudgmentEngine();
  const adapter = new LocalChartAdapter();
  const birthYear = Number(chart.birth_year || 0);
  const dayStem = chart.bazi?.day_pillar?.heavenly_stem || '';
  const dys = chart.da_yun || [];
  const rows = [];

  for (let yr = startYear; yr <= endYear; yr++) {
    let foundDy = null;
    let foundLn = null;
    let prevDy = null;
    for (let di = 0; di < dys.length; di++) {
      const hit = (dys[di].liu_nian || []).find(x => Number(x.year) === yr);
      if (hit) {
        foundDy = dys[di];
        foundLn = hit;
        prevDy = di > 0 ? dys[di - 1] : null;
        break;
      }
    }

    const bjMid = engine.analyze(chart, { now: `${yr}-06-15T12:00:00Z` });
    const isTrans = Boolean(foundLn?.is_transition_year && foundLn?.transition_event);
    const bjEffective = isTrans ? engine.analyze(chart, { now: `${yr}-12-28T12:00:00Z` }) : bjMid;
    const timing = bjEffective.timing || {};
    const factsById = (bjEffective.facts?.nodes || []).reduce((acc, n) => { acc[n.id] = n; return acc; }, {});

    const ganzhi = foundLn?.ganzhi || timing.liunian?.ganzhi || yearToGanzhi(yr);
    const ganzhiVn = vnPillar(ganzhi);
    const calAge = birthYear ? yr - birthYear : null;
    const rawVirtAge = foundLn?.age ? Number(String(foundLn.age).replace(/\D/g, '')) : (birthYear ? yr - birthYear + 1 : null);
    const virtAge = Number.isFinite(rawVirtAge) ? rawVirtAge : null;
    const ageLabel = (calAge !== null && virtAge !== null)
      ? `${calAge} tuổi / ${virtAge} tuổi mụ`
      : (virtAge !== null ? `${virtAge} tuổi mụ` : '—');

    let lichunStart = trimMinute(foundLn?.liunian_start_event?.window_start || timing.liunian?.start_event?.window_start || '');
    let lichunEnd = trimMinute(foundLn?.liunian_end_event?.window_start || timing.liunian?.end_event?.window_start || '');
    if ((!lichunStart || !lichunEnd) && dayStem) {
      const fm = adapter.buildFlowMonths(yr, dayStem);
      if (fm && fm.length === 12) {
        if (!lichunStart) lichunStart = trimMinute(fm[0].start_event?.window_start || '');
        if (!lichunEnd) lichunEnd = trimMinute(fm[11].end_event?.window_start || '');
      }
    }

    const activeDy = timing.dayun;
    const dyPillar = foundDy?.pillar || activeDy?.pillar || '';
    const dyPillarVn = vnPillar(dyPillar);
    const comp = foundLn?.active_dayun_component || activeDy?.active_component || '';
    const compVal = foundLn?.active_dayun_value || activeDy?.active_value || '';
    const compValVn = comp === 'stem' ? vnStem(compVal) : vnBranch(compVal);
    const handoverVn = isTrans ? formatHandoverEventVn(foundDy, foundLn, prevDy) : '';
    const phaseVn = isTrans
      ? handoverVn
      : (dyPillarVn
          ? `Đại vận ${dyPillarVn} — ${comp === 'stem' ? `Can vận ${compValVn}` : `Chi vận ${compValVn}`}`
          : 'Chưa vào Đại vận');

    const sgStatus = timing.stage_gate?.status || (timing.available ? 'quiet' : 'unknown');
    const sgVn = STAGE_GATE_VN[sgStatus] || sgStatus;
    const sr = timing.state_replay || {};
    const dyState = sr.dayun?.state || '';
    const lnState = sr.liunian?.state || '';
    const dyReplayVn = REPLAY_STATE_VN[dyState] || dyState || '—';
    const lnReplayVn = REPLAY_STATE_VN[lnState] || lnState || '—';
    const effectKey = timing.effect || 'unknown';
    const effectVn = TIMING_EFFECT_VN[effectKey] || effectKey;
    const triggersVn = (timing.triggers || [])
      .filter(t => t.layer === 'dayun' || t.layer === 'liunian')
      .slice(0, 4)
      .map(t => formatTriggerVn(t, factsById));

    rows.push({
      year: yr,
      ganzhi,
      ganzhi_vn: ganzhiVn,
      nayin: foundLn?.nayin || '',
      nayin_vn: vnNaYin(foundLn?.nayin || ''),
      calendar_age: calAge,
      virtual_age: virtAge,
      age_label: ageLabel,
      lichun_start: lichunStart,
      lichun_end: lichunEnd,
      dayun_pillar: dyPillar,
      dayun_pillar_vn: dyPillarVn,
      active_component: comp || null,
      active_value: compVal || null,
      active_value_vn: compValVn || null,
      is_transition_year: isTrans,
      transition_event: foundLn?.transition_event || null,
      handover_vn: handoverVn || null,
      dayun_phase_vn: phaseVn,
      stage_gate_engaged: Boolean(timing.stage_gate?.engaged),
      stage_gate_status: sgStatus,
      stage_gate_vn: sgVn,
      dayun_replay_state: dyState || null,
      dayun_replay_vn: dyReplayVn,
      liunian_replay_state: lnState || null,
      liunian_replay_vn: lnReplayVn,
      timing_effect: effectKey,
      timing_effect_vn: effectVn,
      triggers_vn: triggersVn
    });
  }
  return rows;
}

function enrichFlowMonths(months) {
  return (months || []).map((m) => {
    const p = m.pillar || `${m.heavenly_stem || ''}${m.earthly_branch || ''}`;
    const startSolar = trimMinute(m.start_event?.window_start || (m.start_event ? `${m.start_event.date} ${m.start_event.time}` : ''));
    const endSolar = trimMinute(m.end_event?.window_start || (m.end_event ? `${m.end_event.date} ${m.end_event.time}` : ''));
    return {
      ...m,
      pillar_vn: vnPillar(p),
      nayin_vn: vnNaYin(m.nayin || ''),
      start_term_vn: vnTerm(m.start_term || m.term || ''),
      end_term_vn: vnTerm(m.end_term || ''),
      stem_shi_shen_vn: vnShiShen(m.stem_shi_shen || ''),
      branch_shi_shen_vn: vnShiShen(m.branch_shi_shen || ''),
      start_solar: startSolar,
      end_solar: endSolar
    };
  });
}

function parseLocalDateTimeToUtcMs(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})(?::(\d{2}))?/.exec(String(str || '').trim());
  if (!m) return null;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), Number(m[6] || 0));
}

function utcMsToParts(ms) {
  const d = new Date(ms);
  return [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()];
}

function pillarsFromInfo(paipan, info) {
  if (!info || !info.tg || !info.dz) return null;
  const s = paipan.ctg;
  const b = paipan.cdz;
  const yp = `${s[info.tg[0]]}${b[info.dz[0]]}`;
  const mp = `${s[info.tg[1]]}${b[info.dz[1]]}`;
  const dp = `${s[info.tg[2]]}${b[info.dz[2]]}`;
  const hp = `${s[info.tg[3]]}${b[info.dz[3]]}`;
  return {
    year: yp, month: mp, day: dp, hour: hp,
    year_vn: vnPillar(yp), month_vn: vnPillar(mp), day_vn: vnPillar(dp), hour_vn: vnPillar(hp),
    full_vn: `${vnPillar(yp)} – ${vnPillar(mp)} – ${vnPillar(dp)} – ${vnPillar(hp)}`
  };
}

function computeBoundaryWarnings(chart, gender) {
  const warnings = [];
  if (!chart || chart.input_mode === 'pillars') return warnings;
  const effStr = chart.effective_time || chart.solar_time || '';
  const effMs = parseLocalDateTimeToUtcMs(effStr);
  if (effMs === null) return warnings;

  const paipan = new LocalPaipan();
  const genderNum = gender === 'male' ? 0 : 1;
  const [, , , hh, mi] = utcMsToParts(effMs);
  const totalMin = hh * 60 + mi;

  const b = chart.bazi || {};
  const curYp = `${b.year_pillar?.heavenly_stem || ''}${b.year_pillar?.earthly_branch || ''}`;
  const curMp = `${b.month_pillar?.heavenly_stem || ''}${b.month_pillar?.earthly_branch || ''}`;
  const curDp = `${b.day_pillar?.heavenly_stem || ''}${b.day_pillar?.earthly_branch || ''}`;
  const curHp = `${b.hour_pillar?.heavenly_stem || ''}${b.hour_pillar?.earthly_branch || ''}`;

  // 1) Ranh giới giờ sinh / đổi ngày Tảo-Vãn Tý (±20 phút quanh các mốc 00:00, 01:00, 03:00, ..., 23:00, 24:00)
  const HOUR_BOUNDARIES = [
    { min: 0, clock: '00:00', kind: 'zi_day_boundary', label: '00:00 (Ranh giới Vãn Tý hôm trước ↔ Tảo Tý đổi Trụ Ngày)' },
    { min: 60, clock: '01:00', kind: 'hour_boundary', label: '01:00 (Giờ Tý ↔ Giờ Sửu)' },
    { min: 180, clock: '03:00', kind: 'hour_boundary', label: '03:00 (Giờ Sửu ↔ Giờ Dần)' },
    { min: 300, clock: '05:00', kind: 'hour_boundary', label: '05:00 (Giờ Dần ↔ Giờ Mão)' },
    { min: 420, clock: '07:00', kind: 'hour_boundary', label: '07:00 (Giờ Mão ↔ Giờ Thìn)' },
    { min: 540, clock: '09:00', kind: 'hour_boundary', label: '09:00 (Giờ Thìn ↔ Giờ Tỵ)' },
    { min: 660, clock: '11:00', kind: 'hour_boundary', label: '11:00 (Giờ Tỵ ↔ Giờ Ngọ)' },
    { min: 780, clock: '13:00', kind: 'hour_boundary', label: '13:00 (Giờ Ngọ ↔ Giờ Mùi)' },
    { min: 900, clock: '15:00', kind: 'hour_boundary', label: '15:00 (Giờ Mùi ↔ Giờ Thân)' },
    { min: 1020, clock: '17:00', kind: 'hour_boundary', label: '17:00 (Giờ Thân ↔ Giờ Dậu)' },
    { min: 1140, clock: '19:00', kind: 'hour_boundary', label: '19:00 (Giờ Dậu ↔ Giờ Tuất)' },
    { min: 1260, clock: '21:00', kind: 'hour_boundary', label: '21:00 (Giờ Tuất ↔ Giờ Hợi)' },
    { min: 1380, clock: '23:00', kind: 'zi_hour_boundary', label: '23:00 (Giờ Hợi ↔ Giờ Vãn Tý)' },
    { min: 1440, clock: '00:00', kind: 'zi_day_boundary', label: '00:00 (Ranh giới Vãn Tý 23:00–24:00 ↔ Tảo Tý ngày mới)' }
  ];

  let nearest = null;
  for (const hb of HOUR_BOUNDARIES) {
    const diff = totalMin - hb.min; // >= 0: sau mốc; < 0: trước mốc
    const absDiff = Math.abs(diff);
    if (absDiff <= 20 && (!nearest || absDiff < nearest.absDiff)) {
      nearest = { ...hb, diff, absDiff };
    }
  }

  if (nearest) {
    // Thăm dò phía bên kia ranh giới 10 phút để lấy chính xác Tứ Trụ giáp ranh
    const probeOffsetMin = nearest.diff >= 0 ? -(nearest.absDiff + 10) : (nearest.absDiff + 10);
    const [py, pm, pd, ph, pmi] = utcMsToParts(effMs + probeOffsetMin * 60 * 1000);
    const adjInfo = paipan.GetInfo(genderNum, py, pm, pd, ph, pmi, 0);
    const adj = pillarsFromInfo(paipan, adjInfo);
    if (adj && (adj.hour !== curHp || adj.day !== curDp)) {
      const sideTxt = nearest.diff >= 0
        ? `sau mốc **${nearest.clock}** chỉ **${nearest.absDiff} phút**`
        : `trước mốc **${nearest.clock}** chỉ **${nearest.absDiff} phút**`;
      const shiftCond = nearest.diff >= 0
        ? `sớm hơn khoảng ${nearest.absDiff + 1} phút`
        : `muộn hơn khoảng ${nearest.absDiff + 1} phút`;
      const changedDesc = adj.day !== curDp
        ? `Trụ Ngày & Trụ Giờ sẽ đổi từ **${vnPillar(curDp)} – ${vnPillar(curHp)}** sang **${adj.day_vn} – ${adj.hour_vn}**`
        : `Trụ Giờ sẽ đổi từ **${vnPillar(curHp)}** sang **${adj.hour_vn}**`;

      warnings.push({
        kind: nearest.kind,
        boundary_clock: nearest.clock,
        boundary_label: nearest.label,
        delta_minutes: nearest.absDiff,
        current_pillar_vn: adj.day !== curDp ? `${vnPillar(curDp)} – ${vnPillar(curHp)}` : vnPillar(curHp),
        adjacent_pillar_vn: adj.day !== curDp ? `${adj.day_vn} – ${adj.hour_vn}` : adj.hour_vn,
        adjacent_four_pillars_vn: adj.full_vn,
        message: `Giờ tính Tứ Trụ (**${effStr}**) nằm ${sideTxt} — ${nearest.label}. Nếu giờ sinh thực tế ${shiftCond}, ${changedDesc} (Tứ Trụ kế cận: **${adj.full_vn}**). Bắt buộc Nghiệm Bàn sự kiện thực tế để khóa chuẩn giờ sinh!`
      });
    }
  }

  // 2) Ranh giới Tiết lệnh đổi tháng / đổi năm Lập Xuân (±24 giờ = 1440 phút)
  for (const [which, jie] of [['prev', chart.prev_jie], ['next', chart.next_jie]]) {
    if (!jie || !jie.date) continue;
    const jieMs = parseLocalDateTimeToUtcMs(jie.date);
    if (jieMs === null) continue;
    const diffMin = Math.round(Math.abs(effMs - jieMs) / 60000);
    if (diffMin <= 1440) {
      const probeMs = which === 'prev' ? (jieMs - 15 * 60 * 1000) : (jieMs + 15 * 60 * 1000);
      const [jy, jm, jd, jh, jmi] = utcMsToParts(probeMs);
      const adjInfo = paipan.GetInfo(genderNum, jy, jm, jd, jh, jmi, 0);
      const adj = pillarsFromInfo(paipan, adjInfo);
      if (adj && (adj.month !== curMp || adj.year !== curYp)) {
        const hrs = Math.floor(diffMin / 60);
        const mins = diffMin % 60;
        const spanTxt = hrs > 0 ? `${hrs} giờ ${mins} phút` : `${mins} phút`;
        const termVn = vnTerm(jie.name || '');
        const relTxt = which === 'prev' ? `sau giao tiết **${termVn}** (${jie.date})` : `trước giao tiết **${termVn}** (${jie.date})`;
        const curYm = adj.year !== curYp ? `${vnPillar(curYp)} – ${vnPillar(curMp)}` : vnPillar(curMp);
        const adjYm = adj.year !== curYp ? `${adj.year_vn} – ${adj.month_vn}` : adj.month_vn;
        const pillarScope = adj.year !== curYp ? 'Trụ Năm & Trụ Tháng' : 'Trụ Tháng';
        warnings.push({
          kind: 'solar_term_boundary',
          term: jie.name,
          term_vn: termVn,
          term_date: jie.date,
          delta_minutes: diffMin,
          current_pillar_vn: curYm,
          adjacent_pillar_vn: adjYm,
          message: `Thời điểm sinh (**${effStr}**) nằm sát tiết lệnh — chỉ cách **${spanTxt}** ${relTxt}. Phía bên kia mốc giao tiết, ${pillarScope} đổi giữa **${curYm}** ↔ **${adjYm}**. Cần kiểm chứng kỹ mốc giờ sinh & hạn vận đầu đời!`
        });
      }
    }
  }

  return warnings;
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
    if (tok === '--five-years') { args.fiveYears = true; continue; }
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
  node mangpai_paipan.js --date YYYY-MM-DD --time HH:MM --gender nam|nu --city "<nơi sinh>" [tùy chọn]
  node mangpai_paipan.js --pillars "Canh Ngọ, Nhâm Ngọ, Tân Hợi, Ất Mùi" --gender nam [--birth-year 1990]

Tùy chọn:
  --name <tên>           Tên mệnh chủ (không bắt buộc)
  --date <YYYY-MM-DD>    Ngày sinh (mặc định Dương lịch; thêm --lunar nếu là Âm lịch)
  --time <HH:MM>         Giờ sinh (00:00 - 23:59)
  --gender <nam|nu>      Giới tính (nam / nu / male / female)
  --city <địa danh>      Nơi sinh (hỗ trợ 63 tỉnh/thành, 34 tỉnh/thành sáp nhập 2025, tỉnh cũ trước 2008, thành phố/đảo & quốc tế)
  --lon <kinh độ>        Kinh độ thủ công (Đông dương, Tây âm; ưu tiên hơn --city)
  --tz <IANA timezone>   Múi giờ (VD: Asia/Ho_Chi_Minh, Asia/Shanghai)
  --no-tst               Tắt Chân Thái Dương Thời (dùng thẳng giờ đồng hồ)
  --lunar                Đầu vào là ngày Âm lịch
  --leap                 Tháng nhuận (dùng kèm --lunar)
  --pillars <4 trụ>      Nhập thẳng Tứ Trụ (hỗ trợ có dấu hoặc không dấu; tự phân biệt Tý/Tỵ theo Âm Dương Can)
  --birth-year <YYYY>    Năm sinh (khi dùng --pillars)
  --qiyun-year <số>      Số tuổi mụ khởi vận 1–10 (khi dùng --pillars)
  --year <YYYY>          Năm trọng điểm cần chạy State Replay / Stage Gate / Lưu Niên
  --years <YYYY-YYYY>    Xuất lộ trình đa năm (VD: --years 2026-2030) gồm tuổi Dương + tuổi mụ, Giao Vận, Stage Gate & State Replay
  --five-years           Xuất bảng lộ trình 5 năm liên tiếp (từ --year hoặc năm hiện tại)
  --liuyue               Xuất bảng 12 Lưu Nguyệt kèm ngày Dương lịch bắt đầu → kết thúc từng tiết lệnh
  --json                 Xuất nguyên dữ liệu JSON đầy đủ (gồm cả flow_months, five_years, boundary_warnings)`);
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
    if (data.birth_year) {
      lines.push(`- **Năm sinh hiệu lực (theo giờ thực tế)**: ${data.birth_year}`);
    }
    if (data.lunar && data.lunar.year) {
      const lunarGz = data.lunar.year_ganzhi || yearToGanzhi(data.lunar.year) || yp;
      const diffNote = lunarGz !== yp ? ` *(Trụ Năm Bát Tự tính theo Lập Xuân: **${vnPillar(yp)}**)*` : '';
      lines.push(`- **Âm lịch tương ứng**: Năm ${vnPillar(lunarGz)} (${data.lunar.year}), tháng ${data.lunar.is_leap ? 'nhuận ' : ''}${data.lunar.month}, ngày ${data.lunar.day}${diffNote}`);
    }
    if (data.zi_hour_variant && data.zi_hour_variant !== 'none') {
      const zv = (data.zi_hour_variant === 'late_zi' || data.zi_hour_variant === 'night')
        ? 'Vãn Tý (23:00–24:00, giữ Nhật trụ ngày hiện tại, nạp Thời Can theo quy tắc Vãn Tý)'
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

  if (Array.isArray(data.cli_warnings) && data.cli_warnings.length) {
    lines.push('');
    for (const w of data.cli_warnings) {
      lines.push(`> ⚠️ **Lưu ý đầu vào**: ${w}`);
    }
  }

  if (Array.isArray(data.boundary_warnings) && data.boundary_warnings.length) {
    lines.push('');
    lines.push(`### ⚠️ Cảnh Báo Ranh Giới Giờ Sinh / Tiết Lệnh (Bắt Buộc Nghiệm Bàn)`);
    for (const bw of data.boundary_warnings) {
      lines.push(`- ${bw.message}`);
    }
  }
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
    const factsById = (bj.facts?.nodes || []).reduce((acc, n) => { acc[n.id] = n; return acc; }, {});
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

    if (bj.qishi?.dominant) {
      const dom = bj.qishi.dominant;
      const elems = (dom.elements || []).map(vnElement).join(' – ');
      lines.push(`- **Khí Thế (Đảng Thế) nổi trội**: **${elems}** (Điểm trọng số: ${dom.score}, Khắc chế mục tiêu: ${vnElement(dom.targetElement)}, Độ tin cậy: ${dom.confidence})`);
    } else {
      lines.push(`- **Khí Thế**: Không có đảng thế thiên lệch áp đảo; ngũ hành tương đối phân tán`);
    }

    const validPaths = (bj.gong_paths || []).filter(g => ['effective', 'conditional', 'broken', 'countered'].includes(g.status)).slice(0, 8);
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

    // Timing / State Replay cho năm trọng điểm (--year) hoặc năm hiện tại
    const replayYear = bj.timing?.liunian?.year || bj.timing?.current_year || opts.targetYear;
    if (bj.timing?.available) {
      const birthYr = Number(data.birth_year || opts.birthYear || 0);
      const { dy: foundDy, ln: foundLn } = findDayunLiunianForYear(data, replayYear);
      const calAge = birthYr ? Number(replayYear) - birthYr : null;
      const virtAge = foundLn?.age
        ? Number(String(foundLn.age).replace(/\D/g, ''))
        : (birthYr ? Number(replayYear) - birthYr + 1 : null);
      const ageTxt = (calAge !== null && virtAge !== null)
        ? ` — **${calAge} tuổi / ${virtAge} tuổi mụ**`
        : (virtAge !== null ? ` — **${virtAge} tuổi mụ**` : '');

      lines.push('');
      lines.push(`### Tuế Vận & Tái Hiện Trạng Thái (State Replay — Năm ${replayYear})`);
      if (bj.timing.dayun) {
        const tdy = bj.timing.dayun;
        const activeStr = tdy.active_component === 'stem'
          ? `Can vận **${vnStem(tdy.active_value)}** (5 năm đầu)`
          : `Chi vận **${vnBranch(tdy.active_value)}** (5 năm sau)`;
        lines.push(`- **Đại vận đương lệnh**: **${vnPillar(tdy.pillar)}** (khởi từ ${tdy.start_year}, ${tdy.start_age} tuổi mụ) — Đang hành: ${activeStr}`);
      }
      if (foundLn?.is_transition_year && foundLn?.transition_event) {
        const prevIdx = (foundDy?.index || 1) - 2;
        const prevDy = prevIdx >= 0 ? data.da_yun?.[prevIdx] : null;
        lines.push(`- **Mốc Nạp Âm Giao Vận trong năm ${replayYear}**: **${formatHandoverEventVn(foundDy, foundLn, prevDy)}**`);
      }
      if (bj.timing.liunian) {
        const stTxt = trimMinute(bj.timing.liunian.start_event?.window_start || `${bj.timing.liunian.start_event?.date || ''} ${bj.timing.liunian.start_event?.time || ''}`);
        const enTxt = trimMinute(bj.timing.liunian.end_event?.window_start || `${bj.timing.liunian.end_event?.date || ''} ${bj.timing.liunian.end_event?.time || ''}`);
        const boundTxt = stTxt && enTxt ? `Từ **${stTxt}** (Lập Xuân ${replayYear}) → **${enTxt}** (Lập Xuân ${Number(replayYear) + 1})` : stTxt;
        lines.push(`- **Lưu niên ${replayYear}**: **${vnPillar(bj.timing.liunian.ganzhi)}**${ageTxt} — Ranh giới tiết lệnh: ${boundTxt}`);
      }
      if (bj.timing.stage_gate) {
        const sg = bj.timing.stage_gate;
        const sgLabel = STAGE_GATE_VN[sg.status] || sg.status;
        lines.push(`- **Cổng giai đoạn Đại vận (Stage Gate)**: **${sgLabel}**`);
      }
      if (bj.timing.state_replay?.available) {
        const sr = bj.timing.state_replay;
        const dyState = REPLAY_STATE_VN[sr.dayun?.state] || sr.dayun?.state || '—';
        const lnState = REPLAY_STATE_VN[sr.liunian?.state] || sr.liunian?.state || '—';
        const dyEngageTxt = bj.timing.stage_gate?.engaged ? 'Đã tiếp quản Chủ tuyến' : 'Chưa trực tiếp mở cổng đại sự';
        const lnEffectTxt = TIMING_EFFECT_VN[bj.timing.effect] || bj.timing.effect || '—';
        lines.push(`- **Tái hiện Chủ Công (State Replay)**: Đại vận: **${dyState}** (${dyEngageTxt}) | Lưu niên: **${lnState}** (${lnEffectTxt})`);
      }
      const keyTriggers = (bj.timing.triggers || [])
        .filter(t => t.layer === 'dayun' || t.layer === 'liunian')
        .slice(0, 6)
        .map(t => formatTriggerVn(t, factsById));
      if (keyTriggers.length) {
        lines.push(`- **Tín hiệu dẫn động trọng tâm (${replayYear})**: ${keyTriggers.join(' · ')}`);
      }
      if (foundLn?.shen_sha?.length) {
        lines.push(`- **Thần Sát Lưu Niên ${replayYear}**: ${foundLn.shen_sha.slice(0, 8).map(vnShenSha).join(', ')}`);
      }
    }

    // Lộ trình đa năm (--years YYYY-YYYY hoặc --five-years)
    if (Array.isArray(data.five_years) && data.five_years.length) {
      const firstYr = data.five_years[0].year;
      const lastYr = data.five_years[data.five_years.length - 1].year;
      lines.push('');
      lines.push(`### Lộ Trình Tuế Vận Đa Năm (${firstYr}–${lastYr})`);
      lines.push(`| Năm | Lưu Niên (Nạp Âm) | Tuổi Dương / Tuổi Mụ | Ranh Giới Lập Xuân (Bắt đầu → Kết thúc) | Đại Vận & Giai Đoạn Can/Chi (Kèm Giao Vận) | Stage Gate (Cổng Đại Vận) | State Replay (Đại Vận / Lưu Niên) |`);
      lines.push(`| :---: | :--- | :--- | :--- | :--- | :--- | :--- |`);
      for (const row of data.five_years) {
        const lnCol = `**${row.ganzhi_vn}**${row.nayin_vn ? ` (${row.nayin_vn})` : ''}`;
        const lxCol = row.lichun_start && row.lichun_end ? `${row.lichun_start} → ${row.lichun_end}` : '—';
        const replayCol = `ĐV: ${row.dayun_replay_vn}<br>LN: **${row.liunian_replay_vn}**${row.triggers_vn?.length ? `<br>*(${row.triggers_vn.join('; ')})*` : ''}`;
        lines.push(`| **${row.year}** | ${lnCol} | ${row.age_label} | ${lxCol} | ${row.dayun_phase_vn} | ${row.stage_gate_vn} | ${replayCol} |`);
      }
    }

    // Bảng 12 Lưu Nguyệt (--liuyue)
    if (Array.isArray(data.flow_months) && data.flow_months.length) {
      const fmYear = opts.targetYear;
      lines.push('');
      lines.push(`### Bảng 12 Lưu Nguyệt Theo Tiết Lệnh — Năm ${fmYear}`);
      lines.push(`| Tháng tiết lệnh | Can Chi (Nạp Âm) | Thập Thần (Can / Chi) | Tiết khởi đầu → Tiết kết thúc | Khoảng thời gian Dương lịch (Từ → Đến) |`);
      lines.push(`| :---: | :--- | :--- | :--- | :--- |`);
      for (let i = 0; i < data.flow_months.length; i++) {
        const m = data.flow_months[i];
        const pCol = `**${m.pillar_vn}**${m.nayin_vn ? ` (${m.nayin_vn})` : ''}`;
        const ssTxt = `${m.stem_shi_shen_vn} / ${m.branch_shi_shen_vn}`;
        const termSpan = `${m.start_term_vn} → ${m.end_term_vn}`;
        const timeSpan = `Từ ${m.start_solar} → ${m.end_solar}`;
        lines.push(`| Tháng ${i + 1} | ${pCol} | ${ssTxt} | ${termSpan} | ${timeSpan} |`);
      }
    }
  } else {
    lines.push(`- Cảnh báo: Động cơ phán bàn trả về lỗi (${translateEngineError(bj?.message || 'không rõ')}). Dữ liệu Tứ Trụ cơ bản vẫn chính xác.`);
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
    const cliWarnings = [];

    if (args.pillars) {
      let rawList = String(args.pillars).split(/[,;|/]+/).map(s => s.trim()).filter(Boolean);
      if (rawList.length === 1) {
        const wsTokens = String(args.pillars).trim().split(/\s+/).filter(Boolean);
        if (wsTokens.length === 8) {
          rawList = [
            `${wsTokens[0]} ${wsTokens[1]}`,
            `${wsTokens[2]} ${wsTokens[3]}`,
            `${wsTokens[4]} ${wsTokens[5]}`,
            `${wsTokens[6]} ${wsTokens[7]}`
          ];
        } else {
          rawList = wsTokens;
        }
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
          throw new Error(`Không tìm thấy tỉnh/thành "${args.city}" trong bảng tra. Hãy ghi rõ tỉnh/thành hoặc truyền trực tiếp --lon <kinh độ> --tz <múi giờ>.`);
        }
        if (found) {
          if (lon === null) lon = found.lon;
          if (!tz) tz = found.tz;
          cityLabel = `${found.name} (Kinh độ ${lon}°, Múi giờ ${tz})`;
        }
      }
      if (!tz) tz = 'Asia/Ho_Chi_Minh';
      if (!args.noTst && lon === null) {
        const warnMsg = `Chưa truyền --city hoặc --lon nên Chân Thái Dương Thời tạm tắt (đang tính theo giờ đồng hồ múi giờ ${tz}). Hãy truyền --city "<nơi sinh>" để hiệu chỉnh Chân Thái Dương Thời chuẩn xác, hoặc thêm --no-tst nếu cố ý dùng giờ đồng hồ.`;
        cliWarnings.push(warnMsg);
        console.error(`⚠️ Cảnh báo: ${warnMsg}`);
      }
      const useTst = !args.noTst && lon !== null;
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
      console.error(`Lỗi lập lá số: ${translateEngineError(res.message)}`);
      process.exit(2);
    }

    if (args.year !== undefined) {
      const yr = Number(args.year);
      if (!Number.isInteger(yr) || yr < 1600 || yr > 2200) {
        throw new Error(`Năm --year "${args.year}" không hợp lệ (cần số nguyên 1600–2200).`);
      }
      const engine = new BlindJudgmentEngine();
      res.data.blind_judgment = engine.analyze(res.data, { now: `${yr}-06-15T12:00:00Z` });
    }

    const targetYear = args.year !== undefined
      ? Number(args.year)
      : (res.data.blind_judgment?.timing?.current_year || new Date().getFullYear());

    if (cliWarnings.length) {
      res.data.cli_warnings = cliWarnings;
    }
    res.data.boundary_warnings = computeBoundaryWarnings(res.data, gender);

    if (args.years !== undefined || args.fiveYears) {
      const range = args.years !== undefined
        ? parseYearsRange(args.years, targetYear)
        : { startYear: targetYear, endYear: targetYear + 4 };
      res.data.five_years = buildMultiYearRoadmap(res.data, range.startYear, range.endYear);
    }

    if (args.liuyue) {
      const adapter = new LocalChartAdapter();
      const rawMonths = adapter.buildFlowMonths(targetYear, res.data.bazi.day_pillar.heavenly_stem);
      res.data.flow_months = enrichFlowMonths(rawMonths);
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
        targetYear,
        liuyue: Boolean(args.liuyue)
      }));
    }
  } catch (err) {
    console.error(`Lỗi: ${translateEngineError(err.message)}`);
    process.exit(1);
  }
}

main();
