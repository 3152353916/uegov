# 星际联邦 · 官方网站（同人设定站）

> UNITED FEDERATION OF PLANETS — 跨越 1,081 个宇宙的文明联合体
> 星历 10680.1205 ｜ 公元 10680 年 12 月 5 日

以《星际迷航》系列为原型、叠加原创「一千零八十一个宇宙」世界观的静态官网。无外部依赖、无 CDN。

**在线地址**：<https://3152353916.github.io/uegov/> （GitHub Pages）

首页宣传片已压缩为 720p（约 16.7 MB），随站内资源提供。

---

## 一、页面

| 文件 | 页面 | 内容 |
| --- | --- | --- |
| `index.html` | 联邦首页 | 旗帜主视觉、星历时钟、联邦纪元、联邦之声、星尘与星寂、合作势力、舰级预览、影像档案、**城市宣传片**、**图片轮播**、宪章序言 |
| `federation.html` | 联邦概况 | 历史时间线、治理结构、1,081 个宇宙、核心人物、光明神殿与「互」、联络方式 |
| `starfleet.html` | 星际舰队 | 使命、组织、舰队规模、12 型代表舰级、雅典娜号、学院入口 |
| `ships.html` | 星舰图鉴 | **79 型舰级**完整档案，实时搜索（中文名 / 英文名 / 任务类型），点击打开参数弹窗 |
| `academy.html` | 星际舰队学院 | 学院理念、四条轨道、雅典娜号、校园轮播、招生流程 |
| `charter.html` | 联邦宪章 | 序言、11 条正文、签署栏、档案说明 |
| `temporal.html` | 时空管理局 | 星寂、时间线稳定度仪表、三条铁律、时空舰队 |
| `warp.html` | 曲速推进系统 | 技术文档全文（5.0–5.10，约 1.9 万字），带目录 |

全站响应式：桌面（≥1120px）、平板（768–1119px）、手机（≤640px）；移动端使用全屏导航。支持 `prefers-reduced-motion`，禁用 JavaScript 时正文仍可阅读。

---

## 二、79 型舰级

包含用户列出的 73 型（Constitution、Miranda、Saber、Oberth、Cheyenne、Akira、Olympic、Nova、Nebula、Excelsior、Ambassador、Galaxy、Defiant、Intrepid、Prometheus、Sovereign、Luna、Vesta、Odyssey、Chimera、Avenger、Ranger、Gagarin、Eclipse、Arbiter、Europa、Jupiter、Walker、Andromeda、Narendra、Klein、Lafayette、Einstein、Edison、Freedom、Hestia、Hermes、Hephaestus、Solanae、Montgomery、Omega、Helios、Cardenas、Atlas、Blizzard、Yamato、Verity、Palatine、Esquiline、Brigid、Crossfield、Merian、Inquiry、Sagan、Duderstadt、Echelon、Okinawa、Proxima、Pollux、Alameda、Warden、Newton、Kelvin、Constitution Kelvin、Armstrong、Mayflower、Angelou、Courage、Eisenberg、Mars、Saturn、Intrepid 32C、Crossfield 32C），并保留此前已加入的宇宙级、银河无畏级、詹姆斯敦级、约克城级、柯克级与雅典娜号。

页面**不再按世纪分类或筛选**，改为实时搜索 + 全量展示；每型舰级都有独立档案（注册号、全长、乘员、任务类型、设定来源、已知舰船）。

> **关于舰级图片**：原计划从星际迷航资料站抓取官方剧照，但本机网络无法连接 Memory Alpha / STO Wiki 等图源（连接超时或被阻断），因此为全部 79 型舰级绘制了统一风格的技术示意图，并把你提供的真实星舰、城市、舰桥、战场图片用于首页轮播、学院页和视频封面。若你后续提供各舰级的真实图片，按 `assets/img/ships/{slug}.jpg` 放入并告诉我，我可以批量替换。

---

## 三、新增的影像与视频

| 资源 | 用途 |
| --- | --- |
| `assets/video/federation-city.mp4` | 首页「辉煌城市」宣传片（约 80 秒，720p H.264/AAC，约 16.7 MB，`preload="none"`，点击播放） |
| `assets/img/academy-hq.jpg` | 星际舰队学院总部 / 城市天际线（学院页头、学院轮播、视频封面） |
| `assets/img/carousel-fleet.jpg` | 地球轨道舰队（首页轮播、星舰图鉴页头、影像档案 003） |
| `assets/img/carousel-ship.jpg` | 联邦星舰 NCC-1849（首页轮播） |
| `assets/img/carousel-ship2.jpg` | 四曲速舱星舰（曲速推进系统页头） |
| `assets/img/carousel-bridge.jpg` | 舰桥内部（首页与学院轮播） |
| `assets/img/carousel-mayfly.jpg` | 五月花号 NCC-2364-F（首页轮播） |
| `assets/img/carousel-ring.jpg` | 环形星舰（首页与学院轮播） |
| `assets/img/carousel-battle.jpg` | 舰队交战（首页轮播） |

首页与学院页的轮播支持自动播放、左右箭头、圆点、触摸滑动和键盘方向键。

---

## 四、替换图片

图片都按固定文件名引用，**覆盖同名文件即可**：

| 文件名 | 建议尺寸 | 位置 |
| --- | --- | --- |
| `federation-flag.jpg` | 1800×943 | 首页主视觉、联邦概况页头 |
| `federation-seal.jpg` | 640×640 | 徽记、宪章页、CTA |
| `federation-mark.png` | 512×512 | 页头 / 页脚 logo、站点图标 |
| `starfleet-logo.jpg` | 900×900 | 星际舰队页头 |
| `academy-hq.jpg` | 1800×1012 | 学院页头、学院轮播、视频封面 |
| `carousel-*.jpg` | 1600×900 | 首页 / 学院轮播 |
| `gallery-1…6.jpg` | 1600×1000 | 首页影像档案、要闻配图 |
| `warp-cta.jpg` | 1800×900 | 行动区背景 |
| `ships/{slug}.svg` | 800×480 | 各舰级卡片与弹窗 |

79 型舰级的 `slug` 见 `_src/ships_data.py`；把同名 `.svg` 换成 `.jpg` 时，需要同步修改 `_src/build.py` 里的图片路径（或让我来处理）。

人物「星尘」「星寂」目前使用矢量徽章，如需换成立绘，替换 `.person__portrait` 内部内容并加 `img` 样式即可。

---

## 五、修改与重新生成

- 页面正文：`_src/pages/*.html`
- 公共页头、页脚、导航：`_src/partials/layout.html`
- 舰级数据（名称、任务、注册号、参数、来源）：`_src/ships_data.py`
- 舰级示意图生成器：`_src/shipart.py`
- 曲速文档解析：`_src/warp_doc.py`（原文在 `_src/warp.txt`）
- 样式：`uegov/assets/css/style.css`
- 交互：`uegov/assets/js/app.js`

修改后重新生成（在 `uegov` 的上一级目录执行）：

```powershell
C:\Users\TEXAS\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe _src\build.py
```

---

## 六、设定说明

- **正史参考**：宪章序言（2161，旧金山）；宪法级、米兰达级、精进级、银河级、元首级、无畏级、探险者级、宇宙级等参数；星际舰队学院与《星际迷航：星际舰队学院》中的雅典娜号、纳赫拉·阿克舰长。
- **衍生作品**：奥德赛级、约克城级、柯克级、复仇者级等参考《星际迷航 Online》；詹姆斯敦级参考爱好者扩展设定；维斯塔级来自小说设定。
- **本站原创**：1,081 个宇宙、时空管理局及数十亿艘时空舰、星尘与星寂、欧洛巴士与光明神殿、均衡意志「互」（现标注为管辖约 200 个宇宙）、星历 10680 年、宪章第八至十条、舰队统计与大部分未知舰级参数。
- 雅典娜号注册号在剧集中未公开，站内 `NCC-82001` 为暂定值；未知舰级的技术参数显示为「联邦档案未收录」。

参考来源：

- [Charter of the United Federation of Planets — Memory Alpha](https://memory-alpha.fandom.com/wiki/Charter_of_the_United_Federation_of_Planets)
- [Yorktown Science Star Cruiser — Star Trek Online Wiki](https://sto.fandom.com/wiki/Yorktown_Science_Star_Cruiser)
- [The Kirk Class Takes Command — Arc Games](https://www.arcgames.com/en/corp-news/detail/11505283-the-kirk-class-takes-command)
- [The Jamestown Class — Endeavour Studios](https://www.endeavourgaming.com/blog/the-jamestown-class/)
- [Star Trek: Starfleet Academy — USS Athena](https://screenrant.com/star-trek-starfleet-academy-ship-jonathan-frakes-explain/)

---

## 七、说明与免责

- 纯 HTML5 + CSS + 原生 JavaScript，无构建依赖；所有图片、视频、字体（系统字体）均为本地资源。
- 首页视频约 17 MB（720p），首次点击播放时才会加载；如仍觉缓慢，可进一步压缩到 480p 或改用国内视频平台。
- 本站为非商业同人作品。**STAR TREK** 及相关名称、设定版权归 Paramount / CBS 所有；1,081 个宇宙、时空管理局、星尘、星寂、欧洛巴士、光明神殿与「互」等均为同人原创设定，与官方无关。
- 页面中的邮箱地址（`@uegov.world`）为虚构示例。
