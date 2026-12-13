const swfc = 'https://www.kpf.com/project/shanghai-world-financial-center'
const bund = 'https://sghexport.shobserver.com/html/toutiao/2021/03/28/393647.html'
const bridge = 'https://www.shobserver.com/sgh/detail?id=1166599'
const album = [
  [
    'riverhomes', '浦东', '浦东滨江住区',
    '顺着江岸向南看。近处有内凹的楼梯间和成列的阳台，后排能看到折角、浅色石墙和深色玻璃。切到蓝调，比较住宅与写字楼的亮灯方式。',
    'https://finance.sina.com.cn/jjxw/2024-04-23/doc-inasvrzu9391026.shtml',
  ],
  [
    'eastair', '陆家嘴', '浦东群峰',
    '从证券大厦上空向西看。两侧楼群分别采用竖梃、横向带窗、青绿玻璃与暖色石材。楼身从裙房向上收分，有的中段退台，有的沿着弧面一直向上。',
    'https://wenhui.whb.cn/zhuzhan/xinwen/20201202/382588.html',
  ],
  [
    'oldtown', '黄浦', '老城厢望浦东',
    '从黄浦老城向浦东看。前景的红瓦街坊、树冠与轮廓较低的商铺隔江衬出陆家嘴的写字楼。老城低层按街区风貌概括。',
    'https://k.sina.com.cn/article_2155198155_8075b6cb0190106ag.html',
  ],
  [
    'northbank', '苏州河口', '北外滩新旧街区',
    '从外白渡桥看向白玉兰广场。上海大厦后方错落着不同年代的楼群，深色玻璃塔楼之间点缀砖红外墙、错层阳台与浅色石框。',
    'https://wenhui.whb.cn/zhuzhan/jqp/20201229/385945.html',
  ],
  [
    'lanes', '黄浦', '外滩后街',
    '拉近看外滩背后的低层街坊。浅色檐口下是拱窗与窗间柱，转角处露出深色玻璃，老虎窗和天井夹在连排红瓦之间。',
    'https://www.adstyle.com.cn/design_art/20230930/news_104g3931d9ac335d.html',
  ],
  [
    'residences', '浦东', '浦东街坊',
    '看相邻楼栋如何处理楼梯间和阳台。外墙有的用浅色横带连起窗户，有的让竖向深窗贯穿整栋楼。夜间各套住房独立亮灯。',
    'https://english.pudong.gov.cn/chinashftz/2025-08/26/c_1123574.htm',
  ],
  [
    'gate',
    '陆家嘴',
    '环球金融中心',
    '沿两道弧形幕墙往上看，倒梯形开口里多了下层玻璃观光廊。远处东方明珠的上球落在两道长廊之间。',
    'https://thetowerinfo.com/zh/visit-shanghai-world-financial-center/',
  ],
  [
    'blade',
    '陆家嘴',
    '环球双弧',
    '正方形的塔身被两道弧面切开，弧面向上逐层展开，直至楼顶收成一道窄脊。侧面的双排通风槽随楼层向内缩短。',
    swfc,
  ],
  [
    'terrace',
    '陆家嘴',
    '云中长廊',
    '看近处的金属分格、悬空廊底和下层采光顶。两层观光廊之间保留通透的风洞，夜间沿层边亮起蓝光。',
    'https://www.swfc-shanghai.com/up_pdf/1318565882_17134.pdf',
  ],
  [
    'pudong',
    '陆家嘴',
    '中央绿地楼群',
    '从绿地上方向西北望，弧形深蓝玻璃、交银双塔的斜切面、上海银行的竖向石材框架与暖色金字塔顶依次展开。',
    'https://www.bangonglouchuzu.com/lujiazui/90.html',
  ],
  [
    'exchange',
    '陆家嘴',
    '证券大厦',
    '银色交叉桁架连接两座塔楼。向下看，弧形裙房后方的中庭有一层透光顶棚。',
    'https://www.smartshanghai.com/venue/627/Shanghai_Stock_Exchange_Club_shanghai',
  ],
  [
    'finance',
    '陆家嘴',
    '金融城北翼',
    '从北侧回望金融城，注意前排圆形塔冠的玻璃与钢肋，后排高楼的立面开间、框架和设备层也各不相同。',
    'https://www.bankcomm.cn/BankCommSite/html/report/qiye/09/page5.html',
  ],
  [
    'customs',
    '外滩',
    '海关与原汇丰银行',
    '海关钟塔逐层收进，旁边是原汇丰银行大楼的鼓座和穹顶。两座建筑的石材色调、窗间柱与檐口分别处理。',
    'https://sghexport.shobserver.com/html/toutiao/2022/03/11/681185.html',
  ],
  [
    'chime',
    '外滩',
    '海关钟面',
    '四面大钟都有独立的罗马数字、分刻、放射形玻璃纹和金属指针。为便于比对，模型中的时刻固定在 10:08。',
    'https://www.shobserver.cn/wx/detail.do?id=69995',
  ],
  [
    'peace',
    '外滩',
    '和平饭店与中国银行',
    '铜绿色金字塔顶下是和平饭店北楼。相邻的中国银行大楼以石材竖带、回纹、挑檐和微翘的屋角区分。',
    'https://www.shanghai.gov.cn/nw5827/20200905/0001-5827_632318.html',
  ],
  [
    'heritage',
    '外滩',
    '万国建筑群',
    '从江上同时观察十余座历史建筑的高度、色彩和屋顶。切到蓝调，近处的暖色檐线与后方的办公楼窗光分开。',
    bund,
  ],
  [
    'bridge',
    '苏州河口',
    '外白渡桥',
    '两组钢桁架跨过河面。桥头红屋顶的是俄罗斯领事馆，后方棕色的上海大厦按层退台。',
    bridge,
  ],
  [
    'steel',
    '苏州河口',
    '走上外白渡桥',
    '从桥面往北看，纵向弦杆、交叉腹杆和头顶横撑在透视里逐段重叠。',
    bridge,
  ],
  [
    'confluence',
    '苏州河口',
    '黄浦公园',
    '上海市人民英雄纪念塔立在两水交汇处。圆形平台、桥梁和北岸沿街建筑组成三层景深。',
    'https://shhongse.fudan.edu.cn/info/1097/2086.htm',
  ],
  [
    'magnolia',
    '北外滩',
    '白玉兰广场',
    '从江上望向白玉兰广场，主楼的玻璃立面和塔冠沿平面曲线转折，较低的 W 酒店以弧形外墙收边。',
    'https://www.som.com/projects/sinar-mas-centre-formerly-white-magnolia-plaza/',
  ],
  [
    'north',
    '北外滩',
    'W 酒店望浦东',
    '从模拟的酒店楼顶机位隔江看陆家嘴。可以对照环球金融中心的剪影，以及四座主塔前方新增的层次和颜色。',
    'https://www.marriott.com/en-us/hotels/shawh-w-shanghai-the-bund/photos/',
  ],
]
const $ = (id) => document.getElementById(id)
if (location.protocol === 'file:')
  document.querySelector('.brand').href = 'https://leeweir.github.io/lujiazui/'
const num = (i) => String(i + 1).padStart(2, '0')
const hash = () => location.hash.slice(1).match(/^(?:(night|anime)-)?([a-z]+)$/)
let index = 0,
  style = 'day',
  generation = 0
// Both images share one crop. The split stays fixed in viewport coordinates.
const pan = $('pan')
let scale = 1, dx = 0, dy = 0, drag
let highResolution = 0
// Swap the two sides together. A slow or unavailable UHD asset must never
// blank the comparison, steal a more recent selection or move the wipe.
async function detail() {
  const images = $('images')
  if (scale === 1 || index >= 6 || images.children.length !== 2 || highResolution === generation) return
  const stamp = highResolution = generation
  const pair = Array.from(images.children, source => {
    const img = new Image()
    img.alt = source.alt
    img.src = source.src.replace('/photos/', '/uhd/')
    return img
  })
  try {
    await Promise.all(pair.map(img => img.decode()))
    if (stamp !== generation) return
    images.replaceChildren(...pair)
    $('zoom').title = '4K 局部 · ' + $('zoom').getAttribute('aria-label')
  } catch {
    if (stamp === generation) highResolution = 0
  }
}
const bound = (n) => Math.max(1 - scale, Math.min(0, n))
function crop() {
  dx = bound(dx)
  dy = bound(dy)
  const css = $('images').style
  css.setProperty('--pose', 'translate(' + dx * 100 + '%, ' + dy * 100 + '%) scale(' + scale + ')')
  css.setProperty('--inset', (100 - (Number($('wipe').value) - 100 * dx) / scale) + '%')
}
function zoom(next) {
  drag = null
  dx = .5 - (.5 - dx) * next / scale
  dy = .5 - (.5 - dy) * next / scale
  scale = next
  pan.hidden = scale === 1
  $('zoom').textContent = scale + '×'
  $('zoom').toggleAttribute('data-active', scale > 1)
  const action = ['放大至两倍','放大至三倍','恢复全景'][scale - 1]
  $('zoom').setAttribute('aria-label', action)
  $('zoom').title = action
  $('tip').textContent = scale === 1 ? '拖动竖线对照两版' : '拖动画面平移，拖动白线对照'
  crop()
  detail()
}
$('zoom').onclick = () => zoom(scale % 3 + 1)
function overLine(x, box) {
  const percent = +$('wipe').value
  return percent > 0 && percent < 100 && Math.abs(x - box.left - box.width * percent / 100) < 24
}
pan.onpointerdown = e => {
  if (!e.isPrimary || e.button !== 0) return
  const box = pan.getBoundingClientRect()
  drag = { id:e.pointerId, split:overLine(e.clientX, box), x:e.clientX, y:e.clientY, dx, dy }
  pan.setPointerCapture(e.pointerId)
}
pan.onpointermove = e => {
  const box = pan.getBoundingClientRect()
  pan.classList.toggle('split', drag ? drag.split : overLine(e.clientX, box))
  if (drag?.id !== e.pointerId) return
  if (drag.split) {
    wipe(Math.max(0, Math.min(100, Math.round(100 * (e.clientX - box.left) / box.width))))
  } else {
    dx = drag.dx + (e.clientX - drag.x) / box.width
    dy = drag.dy + (e.clientY - drag.y) / box.height
    crop()
  }
}
pan.onlostpointercapture = e => {
  if (drag?.id === e.pointerId) drag = null
}
pan.onkeydown = e => {
  const step = {ArrowLeft:[.1,0],ArrowRight:[-.1,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key]
  if (!step) return
  e.preventDefault()
  e.stopPropagation()
  dx += step[0]
  dy += step[1]
  crop()
}
function wipe(n) {
  $('wipe').value = n
  crop()
  $('wipe').setAttribute('aria-valuetext', '原版 ' + n + '%，精修 ' + (100 - n) + '%')
  document.documentElement.style.setProperty('--frac', n + '%')
  $('line').hidden = n === 0 || n === 100
  document.querySelector('.old').hidden = n < 22
  document.querySelector('.new').hidden = n > 78
  for (const el of document.querySelectorAll('[data-wipe]'))
    el.setAttribute('aria-pressed', Number(el.dataset.wipe) === (n === 0 || n === 100 ? n : 50))
}
function choose(i, mode = style) {
  const id = album[(i + album.length) % album.length][0]
  location.hash = (mode === 'day' ? '' : mode + '-') + id
}
function expand() {
  const active = document.body.classList.toggle('focus')
  $('expand').setAttribute('aria-label', active ? '缩小对照图' : '放大对照图')
  $('expand').setAttribute('aria-pressed', String(active))
  if (active) $('wipe').focus({ preventScroll: true })
}
for (const [i, [id, , name]] of album.entries()) {
  const entry = document.createElement('button')
  entry.dataset.key = id
  entry.innerHTML =
    '<img src="photos/' + id + '.webp?v=blocks1" alt=""><span><small>' + num(i) + '</small>' + name + '</span>'
  entry.onclick = () => choose(i)
  $('list').append(entry)
}
async function show() {
  const match = hash()
  if (album[index][0] !== match?.[2]) zoom(1)
  index = Math.max(
    0,
    album.findIndex(([id]) => id === match?.[2]),
  )
  style = match?.[1] || 'day'
  const stamp = ++generation
  $('zoom').title = $('zoom').getAttribute('aria-label')
  const [key, region, name, note, ref] = album[index]
  document.querySelector('.old').textContent = index < 6 ? '上版模型' : '原模型'
  $('region').textContent = region
  $('num').textContent = num(index)
  $('name').textContent = name
  $('note').textContent = note
  $('ref').href = ref
  const base = location.protocol === 'file:' ? 'https://leeweir.github.io/lujiazui/' : '../'
  $('tour').href = base + '#' + (style === 'day' ? '' : style + '-') + key
  for (const b of document.querySelectorAll('[data-mode]'))
    b.setAttribute('aria-pressed', b.dataset.mode === style)
  const list = $('list')
  for (const [i, el] of Array.from(list.children).entries()) el.setAttribute('aria-current', i === index)
  const item = list.children[index]
  if (
    item.offsetTop < list.scrollTop ||
    item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight
  )
    list.scrollTop = item.offsetTop - 10
  if (
    item.offsetLeft < list.scrollLeft ||
    item.offsetLeft + item.offsetWidth > list.scrollLeft + list.clientWidth
  )
    list.scrollLeft = item.offsetLeft
  $('status').hidden = false
  $('status').textContent = '正在载入'
  $('images').replaceChildren()
  const imgs = ['after', 'before'].map((side) => {
    const img = new Image()
    img.src = 'photos/' + side + '-' + key + '-' + style + '.webp?v=blocks1'
    img.alt = name + ' · ' + (side === 'after' ? '精修版' : '原版')
    return img
  })
  try {
    await Promise.all(imgs.map((i) => i.decode()))
    if (stamp !== generation) return
    $('images').replaceChildren(...imgs)
    $('status').hidden = true
    detail()
  } catch {
    if (stamp === generation) $('status').textContent = '图像暂时无法载入，请刷新重试'
  }
}
$('wipe').oninput = (e) => wipe(+e.target.value)
$('prev').onclick = () => choose(index - 1)
$('next').onclick = () => choose(index + 1)
$('expand').onclick = expand
for (const el of document.querySelectorAll('[data-mode]')) el.onclick = () => choose(index, el.dataset.mode)
for (const el of document.querySelectorAll('[data-wipe]')) el.onclick = () => wipe(+el.dataset.wipe)
window.onkeydown = (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('focus')) expand()
  if (e.target === $('wipe') || e.altKey || e.metaKey || e.ctrlKey) return
  if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault()
    choose(index + (e.key === 'ArrowLeft' ? -1 : 1))
  }
}
window.onhashchange = show
wipe(42)
show()
