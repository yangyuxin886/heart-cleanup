'use strict';

const sms = [
  { id: 'demo-01', sender: '1069****', content: '低息额度已到账，点击链接立即领取', tag: 'spam', at: '2026-11-28T21:14:00+08:00' },
  { id: 'demo-02', sender: '10690***', content: '恭喜您获得幸运大奖，请尽快填写领奖信息', tag: 'fraud', at: '2026-11-28T20:47:00+08:00' },
  { id: 'demo-03', sender: '955**', content: '您的积分即将清零，点击兑换精美礼品', tag: 'promo', at: '2026-11-28T19:52:00+08:00' },
  { id: 'demo-04', sender: '1068****', content: '居家刷单日结高薪，轻松完成即可返现', tag: 'spam', at: '2026-11-28T18:36:00+08:00' },
  { id: 'demo-05', sender: '1069****', content: '新会员注册即送体验金，马上来玩', tag: 'promo', at: '2026-11-28T17:21:00+08:00' },
  { id: 'demo-06', sender: '1065****', content: '您的快件因地址异常滞留，请点击核实', tag: 'fraud', at: '2026-11-28T16:08:00+08:00' },
  { id: 'demo-07', sender: '1069****', content: '客服提醒退款需先验证，请尽快处理', tag: 'fraud', at: '2026-11-28T15:44:00+08:00' },
  { id: 'demo-08', sender: '955**', content: '信用卡临时提额通道已开放，速来申请', tag: 'promo', at: '2026-11-28T14:30:00+08:00' },
  { id: 'demo-09', sender: '1065****', content: '无抵押极速放款，额度最高五十万', tag: 'spam', at: '2026-11-28T13:17:00+08:00' },
  { id: 'demo-10', sender: '953**', content: '收货后晒图返现，名额有限先到先得', tag: 'promo', at: '2026-11-28T12:05:00+08:00' },
  { id: 'demo-11', sender: '1069****', content: '首充双倍福利已到账，快来领取', tag: 'spam', at: '2026-11-28T11:42:00+08:00' },
  { id: 'demo-12', sender: '1068****', content: '猜中比分赢奖励，充值即送彩金', tag: 'promo', at: '2026-11-28T10:28:00+08:00' },
  { id: 'demo-13', sender: '1069****', content: '您涉嫌违规操作，请配合安全账户核查', tag: 'fraud', at: '2026-11-28T09:56:00+08:00' },
  { id: 'demo-14', sender: '1065****', content: '快递派送失败，请更新地址后重新安排', tag: 'spam', at: '2026-11-28T09:10:00+08:00' },
  { id: 'demo-15', sender: '955**', content: '会员积分即将过期，今日可兑话费券', tag: 'promo', at: '2026-11-27T22:39:00+08:00' },
  { id: 'demo-16', sender: '1069****', content: '刷单任务升级，完成三单即可获得佣金', tag: 'fraud', at: '2026-11-27T21:03:00+08:00' },
  { id: 'demo-17', sender: '1068****', content: '额度已批复，点击确认即可到账', tag: 'spam', at: '2026-11-27T19:48:00+08:00' },
  { id: 'demo-18', sender: '951**', content: '幸运用户专享礼包，点击领取现金奖励', tag: 'fraud', at: '2026-11-27T18:22:00+08:00' },
  { id: 'demo-19', sender: '1069****', content: '商品退款失败，请联系客服补充账户信息', tag: 'fraud', at: '2026-11-27T16:59:00+08:00' },
  { id: 'demo-20', sender: '955**', content: '周末限时优惠券已发放，满减力度升级', tag: 'promo', at: '2026-11-27T15:37:00+08:00' },
  { id: 'demo-21', sender: '1068****', content: '您的保单可升级，领取保障礼遇', tag: 'promo', at: '2026-11-27T13:12:00+08:00' },
  { id: 'demo-22', sender: '1065****', content: '精品课程限时体验，报名即送学习资料', tag: 'spam', at: '2026-11-27T11:40:00+08:00' },
  { id: 'demo-23', sender: '1069****', content: '同城交友推荐，开启你的缘分盲盒', tag: 'spam', at: '2026-11-27T10:18:00+08:00' },
  { id: 'demo-24', sender: '955**', content: '签到积分翻倍，兑换好礼今日截止', tag: 'promo', at: '2026-11-27T09:05:00+08:00' }
];

const TAG_LABELS = { spam: '可疑营销', promo: '促销', fraud: '高风险' };
const VALID_TAGS = new Set(['spam', 'promo', 'fraud']);
const MAX_IMPORT = 200;
const MAX_CONTENT = 200;
const PARTICLE_LIMIT = 200;
const AMBIENT_PARTICLES = 18;
const STATIC_SPARKLES = 8;
const MAX_TRANSIENT_PARTICLES = PARTICLE_LIMIT - AMBIENT_PARTICLES - STATIC_SPARKLES;
const HEART_BOUNDS = { xMin: -16, xMax: 16, yMin: -17, yMax: 11.62 };
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const prefersReducedMotion = () => reducedMotionQuery.matches;
const randomBetween = (min, max) => min + Math.random() * (max - min);

let idSequence = 0;
function makeId() {
  idSequence += 1;
  return `local-${Date.now().toString(36)}-${idSequence.toString(36)}`;
}

function cloneMessages(list) {
  return list.map((item) => ({ ...item }));
}

function limitText(value, maxLength) {
  const chars = Array.from(String(value == null ? '' : value));
  return chars.slice(0, maxLength).join('');
}

function cleanInputText(value) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
}

function clipBubbleText(value, maxLength = 12) {
  const chars = Array.from(String(value || '').trim());
  if (!chars.length) return '空短信';
  return chars.length > maxLength ? `${chars.slice(0, maxLength).join('')}…` : chars.join('');
}

function clipSender(value) {
  const sender = cleanInputText(value) || '未知发送方';
  const chars = Array.from(sender);
  if (chars.length <= 12) return sender;
  return `${chars.slice(0, 4).join('')}…${chars.slice(-6).join('')}`;
}

function formatClock(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return String(isoString || '时间未知');
  return new Intl.DateTimeFormat('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(date);
}

function formatExportTime(date) {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(date);
}

function inferTag(content, fallback = 'spam') {
  if (/退款|验证|安全账户|客服|中奖|核查|佣金/.test(content)) return 'fraud';
  if (/优惠|积分|会员|礼包|体验|折扣|券/.test(content)) return 'promo';
  return VALID_TAGS.has(fallback) ? fallback : 'spam';
}

const state = {
  messages: cloneMessages(sms),
  sessionSource: cloneMessages(sms),
  cleared: [],
  phase: 'idle',
  batchRunning: false,
  soundEnabled: false,
  runId: 0,
  crackingIds: new Set(),
  completeTimer: 0,
  fillTimer: 0,
  transientParticles: 0,
  lastFocused: null
};

const dom = {
  app: $('#app'),
  ambient: $('#ambient'),
  stage: $('#stage'),
  heart: $('#heart'),
  sparkleField: $('#sparkleField'),
  burstLayer: $('#burstLayer'),
  purifyFlash: $('#purifyFlash'),
  heartAura: $('#heartAura'),
  auraLine: $('#auraLine'),
  auraLineBlur: $('#auraLineBlur'),
  auraFillPath: $('#auraFillPath'),
  crackLayer: $('#crackLayer'),
  stageHint: $('#stageHint'),
  completeScreen: $('#completeScreen'),
  completeCount: $('#completeCount'),
  bottomDock: $('#bottomDock'),
  cleanAll: $('#cleanAll'),
  cleanAllLabel: $('#cleanAllLabel'),
  dockCaption: $('#dockCaption'),
  remainingCount: $('#remainingCount'),
  countBadge: $('#countBadge'),
  statusText: $('#statusText'),
  liveStatus: $('#liveStatus'),
  toastRegion: $('#toastRegion'),
  soundToggle: $('#soundToggle'),
  soundText: $('#soundText'),
  openImport: $('#openImport'),
  drawer: $('#importDrawer'),
  drawerScrim: $('#drawerScrim'),
  drawerClose: $('#drawerClose'),
  tabs: $$('.import-tab'),
  textInput: $('#textInput'),
  jsonInput: $('#jsonInput'),
  importTextBtn: $('#importTextBtn'),
  importJsonBtn: $('#importJsonBtn'),
  restoreSampleBtn: $('#restoreSampleBtn'),
  restartBtn: $('#restartBtn'),
  exportBtn: $('#exportBtn'),
  exportLabel: $('#exportLabel')
};

function mulberry32(seed) {
  return function random() {
    let value = (seed += 0x6d2b79f5);
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function heartPoint(t) {
  return {
    x: 16 * Math.pow(Math.sin(t), 3),
    y: 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
  };
}

function buildHeartAura() {
  const points = [];
  const steps = 180;
  for (let index = 0; index <= steps; index += 1) {
    const point = heartPoint((Math.PI * 2 * index) / steps);
    points.push(`${index === 0 ? 'M' : 'L'}${point.x.toFixed(2)} ${(-point.y).toFixed(2)}`);
  }
  const path = `${points.join(' ')} Z`;
  dom.auraLine.setAttribute('d', path);
  dom.auraLineBlur.setAttribute('d', path);
  dom.auraFillPath.setAttribute('d', path);
}

function buildAmbientParticles() {
  const random = mulberry32(20261129);
  const colors = ['#ffd4ee', '#d8c8ff', '#aef2ff', '#fff0c2'];
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < AMBIENT_PARTICLES; index += 1) {
    const star = document.createElement('span');
    const size = random() < 0.18 ? randomBetween(3, 4.5) : randomBetween(1.2, 2.8);
    const opacity = randomBetween(0.16, 0.52);
    const color = colors[Math.floor(random() * colors.length)];
    star.className = 'ambient-star';
    star.style.left = `${(random() * 100).toFixed(2)}%`;
    star.style.top = `${(random() * 100).toFixed(2)}%`;
    star.style.setProperty('--star-size', `${size.toFixed(1)}px`);
    star.style.setProperty('--star-color', color);
    star.style.setProperty('--star-glow', color);
    star.style.setProperty('--star-opacity', opacity.toFixed(2));
    star.style.setProperty('--star-opacity-max', Math.min(0.78, opacity + 0.24).toFixed(2));
    star.style.setProperty('--star-duration', `${randomBetween(8, 17).toFixed(1)}s`);
    star.style.setProperty('--star-delay', `${(-random() * 12).toFixed(1)}s`);
    star.style.setProperty('--drift-x', `${randomBetween(-22, 22).toFixed(0)}px`);
    star.style.setProperty('--drift-y', `${randomBetween(-42, -8).toFixed(0)}px`);
    fragment.append(star);
  }
  dom.ambient.append(fragment);
}

function buildStaticSparkles() {
  const random = mulberry32(90421);
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < STATIC_SPARKLES; index += 1) {
    const sparkle = document.createElement('span');
    sparkle.className = 'static-sparkle';
    sparkle.style.left = `${randomBetween(7, 93).toFixed(2)}%`;
    sparkle.style.top = `${randomBetween(8, 91).toFixed(2)}%`;
    sparkle.style.setProperty('--spark-size', `${randomBetween(1.5, 3.4).toFixed(1)}px`);
    sparkle.style.setProperty('--spark-duration', `${randomBetween(2.8, 5.8).toFixed(1)}s`);
    sparkle.style.setProperty('--spark-delay', `${(-random() * 5).toFixed(1)}s`);
    fragment.append(sparkle);
  }
  dom.sparkleField.append(fragment);
}

function layoutHeart() {
  const width = dom.stage.clientWidth;
  const height = dom.stage.clientHeight;
  if (!width || !height) return;

  const slots = $$('.bubble-slot', dom.heart);
  if (!slots.length) return;

  const messageCount = state.messages.length;
  let bubbleWidth = Math.min(64, Math.max(44, width * 0.177));
  if (messageCount > 48) bubbleWidth = Math.min(50, Math.max(34, width * 0.13));
  if (messageCount > 110) bubbleWidth = Math.min(42, Math.max(28, width * 0.1));
  const bubbleHeight = bubbleWidth * 0.625;
  dom.heart.style.setProperty('--bubble-w', `${bubbleWidth.toFixed(2)}px`);
  dom.heart.style.setProperty('--bubble-h', `${bubbleHeight.toFixed(2)}px`);

  const xSpan = HEART_BOUNDS.xMax - HEART_BOUNDS.xMin;
  const ySpan = HEART_BOUNDS.yMax - HEART_BOUNDS.yMin;
  const safeX = 7;
  const safeY = 12;
  const scale = Math.max(
    3.2,
    Math.min(
      (width - bubbleWidth - safeX * 2) / xSpan,
      (height - bubbleHeight - safeY * 2) / ySpan
    )
  );
  const centerX = width / 2;
  const centerY = height / 2 + ((HEART_BOUNDS.yMax + HEART_BOUNDS.yMin) / 2) * scale;

  slots.forEach((slot, index) => {
    const t = (Math.PI * 2 * index) / slots.length;
    const point = heartPoint(t);
    const dx = 48 * Math.pow(Math.sin(t), 2) * Math.cos(t);
    const dy =
      -13 * Math.sin(t) +
      10 * Math.sin(2 * t) +
      6 * Math.sin(3 * t) +
      4 * Math.sin(4 * t);
    let angle = (Math.atan2(-dy, dx) * 180) / Math.PI;
    if (!Number.isFinite(angle)) angle = 0;
    const tilt = Math.max(-18, Math.min(18, angle)) * 0.62;
    const left = centerX + point.x * scale;
    const top = centerY - point.y * scale;

    slot.style.left = `${left.toFixed(2)}px`;
    slot.style.top = `${top.toFixed(2)}px`;
    slot.style.setProperty('--tilt', `${tilt.toFixed(2)}deg`);
    slot.style.zIndex = String(100 + Math.round((point.y - HEART_BOUNDS.yMin) * 4));
  });
}

let layoutFrame = 0;
function scheduleHeartLayout() {
  cancelAnimationFrame(layoutFrame);
  layoutFrame = requestAnimationFrame(layoutHeart);
}

function renderHeart() {
  dom.heart.replaceChildren();
  state.crackingIds.clear();
  const count = state.messages.length;
  dom.heart.setAttribute('aria-label', `由 ${count} 条脱敏垃圾短信组成的心形`);

  if (!count) {
    dom.stageHint.textContent = '心形已空，准备迎接好消息';
    return;
  }

  const fragment = document.createDocumentFragment();
  state.messages.forEach((message, index) => {
    const slot = document.createElement('div');
    const button = document.createElement('button');
    const sender = document.createElement('span');
    const copy = document.createElement('span');
    const tag = VALID_TAGS.has(message.tag) ? message.tag : 'spam';

    slot.className = 'bubble-slot';
    slot.dataset.id = message.id;
    slot.style.setProperty('--float-duration', `${(3.8 + (index % 8) * 0.31).toFixed(2)}s`);
    slot.style.setProperty('--float-delay', `${(-(index % 11) * 0.37).toFixed(2)}s`);

    button.type = 'button';
    button.className = `bubble tag-${tag}`;
    button.dataset.id = message.id;
    button.title = `${message.sender} · ${message.content}`;
    button.setAttribute(
      'aria-label',
      `第 ${index + 1} 条，${TAG_LABELS[tag]}，发送号 ${message.sender}，${message.content}。点按单独净化。`
    );

    sender.className = 'bubble-sender';
    sender.textContent = clipSender(message.sender);
    sender.title = message.sender;
    copy.className = 'bubble-copy';
    copy.textContent = clipBubbleText(message.content);
    button.append(sender, copy);
    button.addEventListener('click', handleBubbleClick);
    slot.append(button);
    fragment.append(slot);
  });

  dom.heart.append(fragment);
  layoutHeart();
  scheduleHeartLayout();
  dom.stageHint.textContent = '轻点任意气泡，可单独净化';
}

function announce(message) {
  dom.liveStatus.textContent = message;
}

function updateCounter(options = {}) {
  const count = state.messages.length;
  dom.remainingCount.textContent = String(count);
  dom.countBadge.classList.toggle('is-zero', count === 0);
  dom.countBadge.setAttribute('aria-label', `待清理 ${count} 条`);
  if (options.announce !== false) {
    announce(count > 0 ? `剩余 ${count} 条待清理垃圾短信` : '已全部净化，剩余 0 条');
  }
}

function setBatchWorking(working) {
  dom.bottomDock.classList.toggle('is-working', working);
  dom.cleanAll.disabled = working;
  dom.openImport.disabled = working;
  dom.cleanAllLabel.textContent = working ? '正在净化…' : '净化这些垃圾短信';
  dom.dockCaption.textContent = working ? '裂纹正在蔓延，请稍候' : '让心形替你承受这些打扰';
  dom.statusText.textContent = working ? '净化中' : '心形呼吸中';
}

function setZeroStateText() {
  dom.statusText.textContent = '全部净化完成';
  dom.dockCaption.textContent = '心里干净啦';
}

function trackTransientParticle(element, lifetime) {
  state.transientParticles += 1;
  let released = false;
  const release = () => {
    if (released) return;
    released = true;
    if (element.isConnected) {
      state.transientParticles = Math.max(0, state.transientParticles - 1);
      element.remove();
    }
  };
  element.addEventListener('animationend', release, { once: true });
  window.setTimeout(release, lifetime + 260);
}

function particleBudget() {
  return Math.max(0, MAX_TRANSIENT_PARTICLES - state.transientParticles);
}

function spawnSparkBurst(count, origin) {
  if (prefersReducedMotion()) return;
  const width = dom.stage.clientWidth;
  const height = dom.stage.clientHeight;
  if (!width || !height) return;
  const originX = origin && Number.isFinite(origin.x) ? origin.x : width / 2;
  const originY = origin && Number.isFinite(origin.y) ? origin.y : height * 0.48;
  const palette = [
    ['#fff4be', 'rgba(255, 232, 149, 0.6)'],
    ['#ffc9e8', 'rgba(255, 159, 216, 0.58)'],
    ['#c7eaff', 'rgba(128, 223, 255, 0.55)'],
    ['#e6d4ff', 'rgba(194, 157, 255, 0.55)']
  ];
  const allowed = Math.min(count, particleBudget());

  for (let index = 0; index < allowed; index += 1) {
    const spark = document.createElement('span');
    const angle = Math.random() * Math.PI * 2;
    const radius = randomBetween(4, 46);
    const startX = originX + Math.cos(angle) * radius;
    const startY = originY + Math.sin(angle) * radius * 0.7;
    const distance = randomBetween(62, 178);
    const size = randomBetween(2.4, index % 4 === 0 ? 7 : 5);
    const color = palette[index % palette.length];
    const duration = randomBetween(620, 1020);
    spark.className = 'spark-burst';
    spark.style.left = `${startX.toFixed(1)}px`;
    spark.style.top = `${startY.toFixed(1)}px`;
    spark.style.setProperty('--burst-size', `${size.toFixed(1)}px`);
    spark.style.setProperty('--burst-color', color[0]);
    spark.style.setProperty('--burst-glow', color[1]);
    spark.style.setProperty('--burst-radius', index % 3 === 0 ? '2px' : '50%');
    spark.style.setProperty('--burst-dx', `${(Math.cos(angle) * distance).toFixed(1)}px`);
    spark.style.setProperty('--burst-dy', `${(Math.sin(angle) * distance - randomBetween(10, 50)).toFixed(1)}px`);
    spark.style.setProperty('--burst-duration', `${duration.toFixed(0)}ms`);
    dom.burstLayer.append(spark);
    trackTransientParticle(spark, duration);
  }
}

function triggerPurifyGlow() {
  dom.stage.classList.remove('is-purifying');
  void dom.stage.offsetWidth;
  dom.stage.classList.add('is-purifying');
  window.setTimeout(() => dom.stage.classList.remove('is-purifying'), 1120);
}

function shardClipPaths(count) {
  if (count <= 1) return ['polygon(0 0, 100% 0, 100% 100%, 0 100%)'];
  if (count === 2) {
    return [
      'polygon(0 0, 55% 0, 46% 48%, 52% 100%, 0 100%)',
      'polygon(55% 0, 100% 0, 100% 100%, 52% 100%, 46% 48%)'
    ];
  }
  return [
    'polygon(0 0, 68% 0, 55% 55%, 0 62%)',
    'polygon(68% 0, 100% 0, 100% 100%, 52% 100%, 55% 55%)',
    'polygon(0 62%, 55% 55%, 52% 100%, 0 100%)'
  ];
}

function fadeBubble(slot) {
  const button = $('.bubble', slot);
  if (button) button.classList.add('is-gone');
  window.setTimeout(() => slot.remove(), prefersReducedMotion() ? 190 : 170);
}

function shatterBubble(slot, message, maxShards = 3) {
  const button = $('.bubble', slot);
  if (!button) {
    slot.remove();
    return;
  }
  if (prefersReducedMotion()) {
    fadeBubble(slot);
    return;
  }

  const stageRect = dom.stage.getBoundingClientRect();
  const rect = slot.getBoundingClientRect();
  const available = particleBudget();
  if (!available) {
    fadeBubble(slot);
    return;
  }

  const shardCount = Math.min(maxShards, available);
  const clipPaths = shardClipPaths(shardCount);
  const left = rect.left - stageRect.left;
  const top = rect.top - stageRect.top;
  const centerX = left + rect.width / 2;
  const centerY = top + rect.height / 2;
  const horizontal = (centerX - stageRect.width / 2) / Math.max(1, stageRect.width / 2);
  const vertical = (centerY - stageRect.height / 2) / Math.max(1, stageRect.height / 2);

  for (let index = 0; index < shardCount; index += 1) {
    const fragment = document.createElement('div');
    const clone = button.cloneNode(true);
    const duration = randomBetween(650, 900);
    const impulse = randomBetween(72, 152);
    const dx = horizontal * impulse + randomBetween(-36, 36) + (index - 1) * 18;
    const dyLift = -randomBetween(28, 68) - (vertical < 0 ? 14 : 0);
    const dy = randomBetween(105, 205) + (vertical > 0 ? 36 : 0);
    const rotation = (index % 2 === 0 ? -1 : 1) * randomBetween(120, 310);

    fragment.className = 'fragment';
    fragment.style.left = `${left.toFixed(2)}px`;
    fragment.style.top = `${top.toFixed(2)}px`;
    fragment.style.width = `${rect.width.toFixed(2)}px`;
    fragment.style.height = `${rect.height.toFixed(2)}px`;
    fragment.style.clipPath = clipPaths[index];
    fragment.style.webkitClipPath = clipPaths[index];
    fragment.style.zIndex = String(40 + index);
    fragment.style.setProperty('--shard-duration', `${duration.toFixed(0)}ms`);
    fragment.style.setProperty('--dx-lift', `${(dx * 0.25).toFixed(1)}px`);
    fragment.style.setProperty('--dy-lift', `${dyLift.toFixed(1)}px`);
    fragment.style.setProperty('--dx', `${dx.toFixed(1)}px`);
    fragment.style.setProperty('--dy', `${dy.toFixed(1)}px`);
    fragment.style.setProperty('--rot-lift', `${(rotation * 0.13).toFixed(0)}deg`);
    fragment.style.setProperty('--rot', `${rotation.toFixed(0)}deg`);

    clone.classList.add('fragment-card');
    clone.classList.remove('is-cracking', 'is-gone');
    clone.disabled = true;
    clone.tabIndex = -1;
    clone.removeAttribute('data-id');
    clone.removeAttribute('title');
    clone.setAttribute('aria-hidden', 'true');
    fragment.append(clone);
    dom.burstLayer.append(fragment);
    trackTransientParticle(fragment, duration);
  }

  slot.remove();
}

function removeMessage(messageId, slot, options = {}) {
  const index = state.messages.findIndex((item) => item.id === messageId);
  if (index < 0) return false;
  const [message] = state.messages.splice(index, 1);
  state.cleared.push(message);
  updateCounter();
  dom.statusText.textContent = `已净化 ${state.cleared.length} 条`;

  if (slot && slot.isConnected) {
    shatterBubble(slot, message, options.maxShards || 3);
  }

  if (!state.messages.length) {
    setZeroStateText();
    if (!state.batchRunning) {
      scheduleComplete();
    }
  }
  return true;
}

function scheduleComplete() {
  window.clearTimeout(state.completeTimer);
  const runId = state.runId;
  const wait = prefersReducedMotion() ? 140 : 560;
  state.completeTimer = window.setTimeout(() => {
    if (runId === state.runId) showComplete();
  }, wait);
}

async function handleBubbleClick(event) {
  const button = event.currentTarget;
  const messageId = button.dataset.id;
  if (
    !messageId ||
    state.batchRunning ||
    state.phase === 'complete' ||
    state.crackingIds.has(messageId)
  ) {
    return;
  }

  const slot = button.closest('.bubble-slot');
  if (!slot) return;
  state.crackingIds.add(messageId);
  button.disabled = true;
  button.classList.add('is-cracking');
  audio.playTap();
  vibrate(8);

  const rect = slot.getBoundingClientRect();
  const stageRect = dom.stage.getBoundingClientRect();
  spawnSparkBurst(4, {
    x: rect.left - stageRect.left + rect.width / 2,
    y: rect.top - stageRect.top + rect.height / 2
  });

  const runId = state.runId;
  await delay(prefersReducedMotion() ? 24 : 130);
  if (runId !== state.runId) return;
  if (!slot.isConnected) {
    state.crackingIds.delete(messageId);
    return;
  }
  removeMessage(messageId, slot, { maxShards: 3 });
  state.crackingIds.delete(messageId);
}

async function cleanAll() {
  if (
    state.batchRunning ||
    state.phase === 'complete' ||
    state.messages.length === 0
  ) {
    if (!state.messages.length && state.phase !== 'complete') scheduleComplete();
    return;
  }

  state.batchRunning = true;
  state.phase = 'clearing';
  setBatchWorking(true);
  audio.playClearStart();
  vibrate([8, 28, 10]);

  const runId = state.runId;
  const reduced = prefersReducedMotion();
  dom.stage.classList.add('is-clearing');
  if (!reduced) {
    dom.stage.classList.add('is-cracking');
    dom.heart.classList.remove('is-quaking');
    void dom.heart.offsetWidth;
    dom.heart.classList.add('is-quaking');
    triggerPurifyGlow();
    spawnSparkBurst(16);
  }

  await delay(reduced ? 20 : 260);
  if (runId !== state.runId) return;

  if (state.crackingIds.size) {
    await delay(150);
    if (runId !== state.runId) return;
  }

  const ids = state.messages.map((message) => message.id);
  const maxShards = ids.length > 110 ? 1 : ids.length > 60 ? 2 : 3;
  const stagger = reduced ? 14 : Math.max(9, Math.min(26, 420 / Math.max(1, ids.length)));

  for (const messageId of ids) {
    if (runId !== state.runId) return;
    const slot = $$('.bubble-slot', dom.heart).find((item) => item.dataset.id === messageId);
    if (slot) removeMessage(messageId, slot, { maxShards });
    await delay(stagger);
  }

  if (runId !== state.runId) return;
  dom.heart.classList.remove('is-quaking');
  await delay(reduced ? 120 : 620);
  if (runId !== state.runId) return;
  dom.stage.classList.remove('is-clearing', 'is-cracking');
  showComplete();
}

function showComplete() {
  if (state.phase === 'complete') return;
  window.clearTimeout(state.completeTimer);
  state.phase = 'complete';
  state.batchRunning = false;
  setBatchWorking(false);
  dom.stage.classList.remove('is-clearing', 'is-cracking', 'is-purifying');
  dom.heart.classList.remove('is-quaking');
  dom.stage.classList.add('is-complete');
  dom.completeCount.textContent = String(state.cleared.length);
  dom.completeScreen.hidden = false;
  dom.bottomDock.hidden = true;
  dom.countBadge.classList.add('is-zero');
  dom.remainingCount.textContent = '0';
  dom.statusText.textContent = '全部净化完成';
  dom.stageHint.textContent = '心形已空，准备迎接好消息';
  announce(`已完成，已清理 ${state.cleared.length} 条垃圾短信`);
  audio.playComplete();
  vibrate([12, 36, 12, 36, 20]);
  requestAnimationFrame(() => spawnSparkBurst(14));
}

function restartApp() {
  state.runId += 1;
  window.clearTimeout(state.completeTimer);
  window.clearTimeout(state.fillTimer);
  state.phase = 'idle';
  state.batchRunning = false;
  state.crackingIds.clear();
  state.transientParticles = 0;
  dom.burstLayer.replaceChildren();
  dom.stage.classList.remove('is-clearing', 'is-cracking', 'is-purifying', 'is-complete');
  dom.heart.classList.remove('is-quaking');
  dom.completeScreen.hidden = true;
  dom.bottomDock.hidden = false;
  setBatchWorking(false);
  state.messages = cloneMessages(state.sessionSource);
  state.cleared = [];
  renderHeart();
  updateCounter({ announce: false });
  dom.statusText.textContent = '心形呼吸中';
  dom.dockCaption.textContent = '让心形替你承受这些打扰';
  announce(`已重新加载 ${state.messages.length} 条垃圾短信`);
  showToast(`已重新生成 ${state.messages.length} 个气泡`);
  audio.playTap();
  vibrate(6);
}

const audio = {
  context: null,
  ensure() {
    if (!state.soundEnabled) return null;
    try {
      if (!this.context) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        this.context = new AudioContextClass();
      }
      if (this.context.state === 'suspended') {
        this.context.resume().catch(() => {});
      }
      return this.context;
    } catch (error) {
      return null;
    }
  },
  tone(frequency, duration, options = {}) {
    const context = this.ensure();
    if (!context) return;
    const delaySeconds = options.delay || 0;
    const start = context.currentTime + delaySeconds;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = options.type || 'sine';
    oscillator.frequency.setValueAtTime(frequency, start);
    if (options.slideTo) {
      oscillator.frequency.exponentialRampToValueAtTime(
        options.slideTo,
        start + duration * 0.92
      );
    }
    const peak = options.gain == null ? 0.03 : options.gain;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  },
  playTap() {
    if (!state.soundEnabled) return;
    this.tone(520, 0.09, { gain: 0.018, type: 'sine', slideTo: 660 });
  },
  playClearStart() {
    if (!state.soundEnabled) return;
    this.tone(260, 0.28, { gain: 0.025, type: 'triangle', slideTo: 720 });
    this.tone(880, 0.24, { gain: 0.018, type: 'sine', delay: 0.1 });
    this.tone(1320, 0.2, { gain: 0.01, type: 'sine', delay: 0.2 });
  },
  playComplete() {
    if (!state.soundEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((frequency, index) => {
      this.tone(frequency, 0.42, {
        gain: index === notes.length - 1 ? 0.024 : 0.019,
        type: 'sine',
        delay: index * 0.085
      });
    });
  },
  playEnableChime() {
    this.tone(660, 0.14, { gain: 0.018, type: 'sine' });
    this.tone(990, 0.2, { gain: 0.014, type: 'sine', delay: 0.08 });
  }
};

function vibrate(pattern) {
  try {
    if (typeof navigator.vibrate === 'function') navigator.vibrate(pattern);
  } catch (error) {
    // 触觉反馈属于渐进增强，不支持时静默。
  }
}

let toastTimer = 0;
function showToast(message, options = {}) {
  window.clearTimeout(toastTimer);
  const toast = document.createElement('div');
  toast.className = `toast${options.warning ? ' is-warning' : ''}`;
  toast.textContent = message;
  dom.toastRegion.replaceChildren(toast);
  toastTimer = window.setTimeout(() => {
    toast.remove();
  }, options.duration || 2700);
}

function renderSoundState() {
  dom.soundToggle.setAttribute('aria-pressed', String(state.soundEnabled));
  dom.soundToggle.setAttribute('aria-label', state.soundEnabled ? '关闭音效' : '开启音效');
  dom.soundText.textContent = state.soundEnabled ? '音效开' : '音效关';
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  renderSoundState();
  vibrate(6);
  if (state.soundEnabled) {
    audio.playEnableChime();
    showToast('音效已开启');
    announce('音效已开启');
  } else {
    showToast('音效已关闭');
    announce('音效已关闭');
  }
}

function makeImportedMessage(sender, content, tag) {
  const normalizedContent = limitText(cleanInputText(content), MAX_CONTENT);
  if (!normalizedContent) return null;
  const normalizedSender = limitText(cleanInputText(sender), 40) || '手动导入';
  return {
    id: makeId(),
    sender: normalizedSender,
    content: normalizedContent,
    tag: VALID_TAGS.has(tag) ? tag : inferTag(normalizedContent),
    at: '手动导入'
  };
}

function parsePastedText(rawText) {
  const lines = String(rawText || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (!lines.length) {
    throw new Error('没有可导入的短信，请先粘贴文本。');
  }

  const selected = lines.slice(0, MAX_IMPORT);
  const items = [];
  for (const line of selected) {
    const separator = line.indexOf('|');
    const sender = separator >= 0 ? line.slice(0, separator).trim() : '';
    const content = separator >= 0 ? line.slice(separator + 1).trim() : line;
    const item = makeImportedMessage(sender, content, inferTag(content));
    if (item) items.push(item);
  }

  if (!items.length) {
    throw new Error('没有找到有效内容，请检查「发送号|内容」格式。');
  }
  return { items, truncated: lines.length > MAX_IMPORT };
}

function parseJsonText(rawText) {
  let parsed;
  try {
    parsed = JSON.parse(String(rawText || '').trim());
  } catch (error) {
    throw new Error('JSON 格式有误，请检查引号、逗号与括号。');
  }

  const list = Array.isArray(parsed)
    ? parsed
    : parsed && Array.isArray(parsed.sms)
      ? parsed.sms
      : null;
  if (!list) {
    throw new Error('请粘贴 sms 数组，或包含 sms 数组的对象。');
  }

  const selected = list.slice(0, MAX_IMPORT);
  const items = [];
  for (const entry of selected) {
    if (!entry || typeof entry !== 'object') continue;
    const content = limitText(cleanInputText(entry.content), MAX_CONTENT);
    if (!content) continue;
    const sender = limitText(cleanInputText(entry.sender), 40) || 'JSON 导入';
    const item = makeImportedMessage(sender, content, entry.tag);
    if (item) {
      if (entry.at && cleanInputText(entry.at)) {
        item.at = limitText(cleanInputText(entry.at), 80);
      }
      items.push(item);
    }
  }

  if (!items.length) {
    throw new Error('JSON 中没有包含 content 的有效短信。');
  }
  return { items, truncated: list.length > MAX_IMPORT };
}

function applyDataset(items, successMessage) {
  state.runId += 1;
  window.clearTimeout(state.completeTimer);
  window.clearTimeout(state.fillTimer);
  state.phase = 'idle';
  state.batchRunning = false;
  state.crackingIds.clear();
  state.transientParticles = 0;
  dom.burstLayer.replaceChildren();
  dom.stage.classList.remove('is-clearing', 'is-cracking', 'is-purifying', 'is-complete');
  dom.heart.classList.remove('is-quaking');
  dom.completeScreen.hidden = true;
  dom.bottomDock.hidden = false;
  setBatchWorking(false);
  state.sessionSource = cloneMessages(items);
  state.messages = cloneMessages(items);
  state.cleared = [];
  renderHeart();
  updateCounter({ announce: false });
  dom.statusText.textContent = '心形呼吸中';
  dom.dockCaption.textContent = '让心形替你承受这些打扰';
  announce(`已导入 ${state.messages.length} 条垃圾短信`);
  showToast(successMessage || `已导入 ${state.messages.length} 条短信`);
  audio.playTap();
  vibrate(6);
}

function openDrawer(tabName = 'paste') {
  if (state.batchRunning) {
    showToast('净化动画正在播放，请稍候再导入。', { warning: true });
    return;
  }
  state.lastFocused = document.activeElement;
  activateTab(tabName, false);
  dom.drawerScrim.hidden = false;
  dom.drawer.setAttribute('aria-hidden', 'false');
  dom.drawer.inert = false;
  document.body.classList.add('drawer-open');
  requestAnimationFrame(() => {
    dom.drawerScrim.classList.add('is-open');
    dom.drawer.classList.add('is-open');
  });
  window.setTimeout(() => {
    if (dom.drawer.classList.contains('is-open')) {
      dom.drawerClose.focus({ preventScroll: true });
    }
  }, 80);
}

function closeDrawer(options = {}) {
  dom.drawer.classList.remove('is-open');
  dom.drawerScrim.classList.remove('is-open');
  dom.drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('drawer-open');
  window.setTimeout(() => {
    if (!dom.drawer.classList.contains('is-open')) {
      dom.drawer.inert = true;
      dom.drawerScrim.hidden = true;
    }
  }, 310);
  if (options.restoreFocus !== false) {
    const target = state.lastFocused;
    if (target && typeof target.focus === 'function' && document.contains(target)) {
      target.focus({ preventScroll: true });
    } else {
      dom.openImport.focus({ preventScroll: true });
    }
  }
}

function activateTab(tabName, shouldFocus = false) {
  const selectedTab = dom.tabs.find((tab) => tab.dataset.tab === tabName) || dom.tabs[0];
  if (!selectedTab) return;
  dom.tabs.forEach((tab) => {
    const active = tab === selectedTab;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    if (panel) panel.hidden = !active;
  });
  if (shouldFocus) selectedTab.focus({ preventScroll: true });
}

function handleTabKeydown(event) {
  const currentIndex = dom.tabs.indexOf(event.currentTarget);
  if (currentIndex < 0) return;
  let nextIndex = currentIndex;
  if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % dom.tabs.length;
  if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + dom.tabs.length) % dom.tabs.length;
  if (event.key === 'Home') nextIndex = 0;
  if (event.key === 'End') nextIndex = dom.tabs.length - 1;
  if (nextIndex === currentIndex && !['Home', 'End'].includes(event.key)) return;
  if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
    event.preventDefault();
    activateTab(dom.tabs[nextIndex].dataset.tab, true);
  }
}

function trapDrawerFocus(event) {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeDrawer();
    return;
  }
  if (event.key !== 'Tab') return;
  const focusable = $$('button:not([disabled]), textarea:not([disabled]), [href]', dom.drawer)
    .filter((element) => element.getClientRects().length > 0);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function importFromText() {
  try {
    const result = parsePastedText(dom.textInput.value);
    applyDataset(
      result.items,
      result.truncated
        ? `已导入前 ${result.items.length} 条，超出 200 条的部分已忽略`
        : `已导入 ${result.items.length} 条短信`
    );
    closeDrawer();
  } catch (error) {
    showToast(error.message || '文本解析失败。', { warning: true });
    dom.textInput.focus({ preventScroll: true });
  }
}

function importFromJson() {
  try {
    const result = parseJsonText(dom.jsonInput.value);
    applyDataset(
      result.items,
      result.truncated
        ? `已导入前 ${result.items.length} 条，超出 200 条的部分已忽略`
        : `已导入 ${result.items.length} 条 JSON 短信`
    );
    closeDrawer();
  } catch (error) {
    showToast(error.message || 'JSON 解析失败。', { warning: true });
    dom.jsonInput.focus({ preventScroll: true });
  }
}

function restoreSampleData() {
  applyDataset(cloneMessages(sms), `已恢复 ${sms.length} 条脱敏示例`);
  closeDrawer();
}

function buildExportText() {
  const groups = new Map();
  for (const item of state.cleared) {
    const sender = cleanInputText(item.sender) || '未知发送方';
    if (!groups.has(sender)) groups.set(sender, []);
    groups.get(sender).push(item);
  }
  const sortedGroups = Array.from(groups.entries()).sort((a, b) => b[1].length - a[1].length);
  const lines = [
    '心碎净化 · 待删清单',
    `生成时间：${formatExportTime(new Date())}`,
    `共 ${state.cleared.length} 条 · 按发送号分组`,
    '',
    '请自行前往短信 App 手动删除以下短信。本页未读取、未修改、未删除系统短信。',
    ''
  ];

  sortedGroups.forEach(([sender, items]) => {
    lines.push(`【${sender}】 ${items.length} 条`);
    items.forEach((item, index) => {
      const at = item.at ? formatClock(item.at) : '时间未知';
      lines.push(`${index + 1}. ${at} | ${item.content}`);
    });
    lines.push('');
  });

  lines.push('免责声明：本页仅做演示，不会读取或删除您的短信。');
  return lines.join('\n');
}

async function copyPlainText(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      // 文件协议或权限受限时继续尝试兼容方案。
    }
  }

  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', 'readonly');
  area.style.position = 'fixed';
  area.style.top = '0';
  area.style.left = '-9999px';
  area.style.width = '1px';
  area.style.height = '1px';
  area.style.opacity = '0';
  document.body.append(area);
  area.focus();
  area.select();
  area.setSelectionRange(0, area.value.length);
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch (error) {
    copied = false;
  }
  area.remove();
  return copied;
}

async function exportPendingList() {
  if (!state.cleared.length) {
    showToast('暂时没有可导出的待删清单。', { warning: true });
    return;
  }
  const text = buildExportText();
  const originalLabel = dom.exportLabel.textContent;
  dom.exportBtn.disabled = true;
  dom.exportLabel.textContent = '正在复制…';
  const copied = await copyPlainText(text);
  dom.exportBtn.disabled = false;
  dom.exportLabel.textContent = originalLabel;
  if (copied) {
    showToast('待删清单已复制，去短信 App 手动删除吧');
    announce('待删清单已复制到剪贴板');
    vibrate(8);
  } else {
    showToast('自动复制失败，请允许剪贴板权限后重试。', { warning: true });
    announce('复制失败，请检查剪贴板权限');
  }
}

function bindEvents() {
  dom.cleanAll.addEventListener('click', cleanAll);
  dom.restartBtn.addEventListener('click', restartApp);
  dom.exportBtn.addEventListener('click', exportPendingList);
  dom.soundToggle.addEventListener('click', toggleSound);
  dom.openImport.addEventListener('click', () => openDrawer('paste'));
  dom.drawerClose.addEventListener('click', () => closeDrawer());
  dom.drawerScrim.addEventListener('click', () => closeDrawer());
  dom.importTextBtn.addEventListener('click', importFromText);
  dom.importJsonBtn.addEventListener('click', importFromJson);
  dom.restoreSampleBtn.addEventListener('click', restoreSampleData);
  dom.tabs.forEach((tab) => {
    tab.addEventListener('click', () => activateTab(tab.dataset.tab, false));
    tab.addEventListener('keydown', handleTabKeydown);
  });
  dom.drawer.addEventListener('keydown', trapDrawerFocus);

  window.addEventListener('resize', scheduleHeartLayout, { passive: true });
  window.addEventListener('orientationchange', () => {
    window.setTimeout(scheduleHeartLayout, 120);
  });
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(scheduleHeartLayout);
    observer.observe(dom.stage);
  }
}

function init() {
  buildHeartAura();
  buildAmbientParticles();
  buildStaticSparkles();
  renderSoundState();
  dom.drawer.inert = true;
  bindEvents();
  renderHeart();
  updateCounter({ announce: false });
  announce(`待清理 ${state.messages.length} 条垃圾短信`);
}

init();
