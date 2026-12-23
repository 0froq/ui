# ui 决策

Layer A 文档结构与分组，B 组件补全，C 状态与公开边界，D 文档表面，E 组件表面规则。

## A1  文档分组收成六组
status: settled
evidence: docs/app/utils/components.ts 的 SECTIONS 改前是 foundation/chrome/control/pattern 四组，i18n 只有 form/prose 两个标签，构建产物侧边栏直接显示原始 id；改后 15 个概念全部覆盖、兜底组为空，构建产物侧边栏与目录页渲染 Form/Overlay/Navigation/Display/Feedback/Utilities，中文页是表单/浮层/导航/展示/反馈/工具
decision: 六组 form/overlay/navigation/display/feedback/utilities，组 id 与 i18n key 一一对应，三语标签

## A2  select 与 date 是否从 form 拆出独立组
status: settled
edges: needs->A1, raised-by->A1
evidence: Chakra 单列 Collections（Combobox/Listbox/Select/TreeView）和 Date and Time；MUI 把 Select 放 Inputs；Reka 把 Select 放 Form、日期单列 Dates；我们 select 目录 4 个组件、date 目录 2 个
decision: 拆。select 与 date 各自成组，两个组都给后续组件留位置

## A3  目录名是否与分组名对齐
status: settled
edges: blocks->A2
evidence: 目录名即 URL（/components/select/select），docs/app/utils/component-files.ts 用目录名生成 concept 与路由；改名要连带 .md stem、.md 里的 usedBy、站内链接一起动
decision: 目录名不动，组名沿用目录名，URL 保持 /components/<concept>/<name>

## A4  select 组里补哪些组件
status: settled
edges: blocks->A2, raised-by->A2
evidence: 我们 select 现有 4 个（Combobox/Pick/ScrollSelect/Select）；Chakra 的 Collections 是 Combobox/Command/Listbox/Select/TreeView；Reka 的 Form 里有 Autocomplete/Combobox/TagGroup/TagsInput/PinInput；Base UI 有 Autocomplete/Combobox
decision: 按 Listbox、Command、TagsInput、TreeView 的顺序补

## A5  date 组里补哪些组件
status: settled
edges: blocks->A2, raised-by->A2
evidence: 我们 date 现有 2 个（Calendar/DatePicker）；Reka 的 Dates 有 12 个（Calendar/DateField/DatePicker/DateRangeField/DateRangePicker/RangeCalendar/TimeField/TimeRangeField/MonthPicker/MonthRangePicker/YearPicker/YearRangePicker）；Chakra 是 Date Input/Date Picker/Calendar
decision: 按 RangeCalendar 加 DateRangePicker、TimeField、MonthPicker 与 YearPicker 的顺序补

## A6  单概念组是否省略概念层
status: settled
edges: blocks->A2, raised-by->A2
evidence: 拆完 8 个组里 select/date/overlay/feedback/utilities 五组各只有一个概念，侧边栏会读成 Select → select → Select/Combobox/Pick/ScrollSelect；docs/app/utils/components.ts 的 componentSections() 现在固定输出 section → concept → item 三层
decision: 单概念组省略概念层，组标题直接挂组件

## B1  第一档缺口先补哪几个
status: settled
edges: needs->A1
evidence: 六个库的侧边栏对比：布局原语、AspectRatio、Typography、ScrollArea、Menubar、NavigationMenu、Toolbar 几乎人人都有，我们 60 个导出里一个都没有；InputOTP、Rating、Stepper、TreeView、Splitter、Command、Carousel、Chart 多数库有
decision: 先补布局原语与 Typography，之后按 ScrollArea、InputOTP、Rating、Stepper 排队

## B2  布局原语用什么形态交付
status: settled
edges: blocks->B1
evidence: 现有组件都是 class 加 CSS，例如 .ui-field 自己写 grid/gap/max-width；docs 站自己写了 24 处 display:grid 或 flex
decision: 做成组件，gap 收任意 CSS 长度、默认 0，先出 Stack、Grid、AspectRatio

## B3  Typography 是否进库
status: settled
edges: blocks->B1, supersedes->B4
evidence: 库里只有 --ui-font-display/text/meta 三个 token，没有 Text/Heading；docs 站自己写 l-page-title 等排版，46 处 font-size
decision: 按 Nuxt Content 的 HTML 标签 prose 清单实现：Prose 容器管块间节奏，元素组件自带排版，命名对齐 ProseA/ProseBlockquote/ProseCode/ProseEm/ProseH1-H6/ProseHr/ProseImg/ProseKbd/ProseLi/ProseOl/ProseP/ProsePre/ProseStrong/ProseTable/ProseTbody/ProseTd/ProseTh/ProseThead/ProseTr/ProseUl；Nuxt UI 的 ProseCallout/Card/Tabs 这类组合件不进这一批

## C1  reviewed 状态怎么推进
status: settled
evidence: 100 个 .md 是 ai-draft（50 个组件乘 2 种语言），reviewed 只有 3 个组件（Menu/Pick/Select），stable 6 个（button 家族、CodeBlock、Toggle）
decision: 维护者手动 review，只有他点名之后才把 designStatus 改成 reviewed

## C2  内部实现组件的公开边界
status: settled
evidence: 4 个内部组件（FloatingWindow/MenuItems/DialogFrame/ContextMenuState）已进 index.ts 导出，8 个 .md 标了 internal: true，构建产物页面显示 Internal 徽章和 usedBy 那句话
decision: 实现抽象的组件也公开导出，.md 用 internal 加 usedBy 标记，页面只做提示不做隔离

## D1  概念页与侧边栏用原始 id 当标题
status: settled
edges: needs->A1
evidence: 构建产物侧边栏的概念项是 button/checkbox/date/field/select 等原始 id，中文和日文页面同样；i18n 里没有 components.concepts 键
decision: 概念 id 保持英文并继续当 URL，导航与标题显示本地化标签，新增 components.concepts 键

## B4  通用 Text 与 Heading 是否还做
status: dropped
evidence: Prose 只覆盖内容区的标签排版，页面级标题与导语现在由 docs 站手写（PageHead.vue 的 l-page-title、l-lede）；Chakra 的 Typography 里有独立的 Heading 与 Text，MUI 用一个 Typography 组件，Radix 与 Base UI 都不提供

## P1  组件设计从外观切入
status: settled
evidence: 维护者要求先看外观，数据结构与兼容问题在过程中由他提出；现有 reviewed 语言（十二个 token、四档字号、状态阶梯、转角标记）只描述外观，不描述 API
decision: 每个组件先给外观（组件加 demo 摆到站上），维护者看过再定 API 与数据结构，.md 里的 props 先按最小写、之后随他的要求改

### 外观审查批次

共享表面决定批次，顺序按「谁被谁继承」排。

| 批次 | 成员 | 为什么这一批 |
| --- | --- | --- |
| 0 基准复核 | Button、IconButton、ToggleButton、ToggleIconButton、Toggle、Menu、Select、Pick、CodeBlock | 已经 reviewed/stable，是其余组件的判断标准，先确认还作数 |
| 1 字段表面 | TextInput、TextArea、NumberInput、FileUpload、FormField、Slider，加 Select 触发、Combobox 输入、DatePicker 触发与原生形态 | 十件穿同一个字段表面，改一处全动 |
| 2 列表窗口与行 | FloatingWindow、MenuItems、Menu、ContextMenu、Select 列表、Combobox 列表、Pick、ScrollSelect | 一个窗口两档、一套行语言，胶囊与 6% 底色共用 |
| 3 动作框 | Button、IconButton、ToggleButton、ToggleIconButton | 虚线框、当前色、转角标记，四个共用一套 |
| 4 选择标记 | Checkbox、RadioGroup、Choice、Toggle、WordSwap | 方框、圆框、词的线和圈，都在表达「选中」 |
| 5 模态外壳 | DialogFrame、Dialog、AlertDialog、Drawer | 一个外壳四个用法，标题、关闭、页脚共用 |
| 6 浮层面板 | Tooltip、HoverCard、Popover、DatePicker 面板 | 都要接到 FloatingWindow 的 panel 档，现在那档没人用 |
| 7 正文排版 | Prose 加 25 个元素组件 | 一套排版，26 个一起看才看得出节奏 |
| 8 导航 | Sidebar、Navigation、Breadcrumb、Tabs、Pagination | 都在同一行里表达位置与层级 |
| 9 展示 | Table、Card、Badge、Avatar、Separator、Paper、CodeBlock | 静态内容，共用细线与 2px 圆角 |
| 10 反馈 | Alert、Toast、ToastRegion、Banner、EmptyState、Progress、Skeleton、Spinner | 状态与占位，共用一个声音 |
| 11 日期 | Calendar、DatePicker 面板之外的部分 | 月视图与翻页箭头自成一体 |
| 12 工具 | UiDevtools | 开发期组件，最后看 |

## P2  外观审查按共享表面分批
status: settled
evidence: 85 个导出里，十一个组件穿同一个字段表面、九个共用列表窗口与行、四个共用动作框、七个共用选择标记、四个共用一个模态外壳；逐个审会重复同一套判断，分批审改一处就能一起验
decision: 按共享表面分十二批审，批次 0 先复核已经 reviewed/stable 的九个基准件，之后 field 表面、列表窗口与行、动作框、选择标记、模态外壳、浮层面板、正文排版、导航、展示、反馈、日期、工具；批次内仍一个一个过，改动落在批次共用规则上

## E1  动作框的表面语言
status: settled
edges: needs->P2
evidence: Button 原本是 1px dashed currentColor，IconButton、ToggleButton、ToggleIconButton 和 FileUpload 的选择按钮都是同一句；EmptyState 用虚线画拖放区，Pick 与 Toggle 用虚线下划线表示可点文字
decision: 实线细描边表示可点的框，虚线只留给占位与可编辑文字。四个按钮和 FileUpload 的选择按钮改实线，EmptyState、Pick、Toggle 不动。Button 已改，其余三个按钮在各自那一站改

## E2  组件的尺寸单位
status: settled
edges: needs->E1
evidence: Button 原来是 2px 8px，14px 下是 0.29em/0.71em，32px 下变成 0.125em/0.31em；rem 跟根字号走不跟组件字号走；Button 原本已经用 em 写 gap 与 success 的 clip-path
decision: 内距、间隙、角标用 em 并落在 0.25em 网格（Button 为 0.25em 0.75em，角标 0.25em）；描边、圆角、按下位移仍用 px；行高在组件内写死

## E3  圆角形状用超椭圆
status: settled
edges: needs->E1
evidence: corner-shape 在 Chrome/Edge 139+ 与 Firefox 162 可用，Safari 至今不支持只有 TP；--ui-radius 三档是 1px/2px/10px，10px 档才看得出差别；tokens.css 已有 .ui 与 .ui * 的全局规则先例
decision: 默认超椭圆，在 tokens.css 对 .ui 与 .ui * 声明 corner-shape: squircle，组件不单独声明；Safari 退回 border-radius 的圆弧，维护者认为这个不一致可以接受

## E4  结构差异用 flavor 而不是 boolean
status: settled
edges: needs->P1
evidence: IconButton 用 frame: boolean 表示有无框，ToggleIconButton 同样；boolean 只能表达两档，第三档就要再加一个 prop，而且无法约束各档必须共用 token
decision: 改用字符串 flavor，取值 `framed` 与 `bare`，每个 flavor 的样式都从同一批 token 生成，不新增颜色或字号字面值；在 IconButton 那一站落地

## E5  调用方覆盖组件外观
status: settled
evidence: 库里所有真组件都是单根，Vue 自动把 class 与 style 合到根元素；组件样式没有一处 !important，内联 style 直接赢；scoped 选择器是 .ui-button[data-v-x]，特异性 0,2,0，普通类名 0,1,0 盖不过
decision: 不做 styleOverwrite prop，文档写明用内联 style 覆盖，类名覆盖要调用方自己提特异性

## E6  Button 的 type prop
status: settled
evidence: 原生 button 在 form 内默认 submit，Button 还要跑 action；实测没有任何调用方传过 type
decision: 保留 type prop，默认 button

## E7  Button 的 resetAfter prop
status: settled
evidence: useAction 第二参数默认 900，Button 只是转发；CodeBlock 的同名 prop 是剪贴板反馈时长 1600，属于另一件事
decision: 删 Button 的 resetAfter，IconButton 下一个删，CodeBlock 保留

## E8  浅色模式小字的对比度
status: settled
edges: needs->P2
evidence: 实测 light muted/bg 3.39:1、accent 3.57:1、danger 3.98:1、success 3.33:1、info 3.36:1、caution 1.73:1，深色模式全部 5.8 以上；muted 用在真正的阅读文字上（首页 lede 16-19px、blockquote、表格头、11px 标签），accent 的一百多处里绝大多数是 focus 描边、填充与下划线，只有八处当文字色
decision: 按用途分两类。当文字的一律压到 AA：muted #85837c→#6f6d66（4.63）、danger #cb4d50→#b8403f（4.88）、success #38964d→#2a7a3c（4.75）、info #009392→#007a79（4.62）。accent 与 caution 是图形色：浅色下分别是 3.57 和 1.73，只在 ≥24px 或 ≥18.66px 粗体时允许当文字，小字换 fg 或 danger。caution 试过压到 #7a6600（5.03），维护者认为丢了黄色的意思，退回 #dbb800，黄色在浅米底上物理上做不到 4.5:1。深色模式全部不动，caution 深色 9.76 可以直接当文字

## E9  ToggleIconButton 按下态的 caution 字色
status: settled
edges: needs->E8
evidence: ToggleIconButton.vue 的按下态字色只在 frame=false 时走 tone，带框的本来就用 fg；caution 当字色在浅色下是 1.73:1；bare 按下时既无描边也无底色，tone 全靠字色，所以「字色一律用 fg」会把 tone 完全抹掉；四种改法已在 /review/tokens 里并排看过
decision: 新增 `--ui-caution-text`，浅色 #8f7a00（3.79:1，低于 4.5 但过 3:1 的大字门槛，维护者看过 11px 到 24px 的字样后选定，有意保留它的黄），深色沿用 #dbb800；组件把 surface 用的 `--toggle-icon-tone` 和字形用的 `--toggle-icon-tone-text` 分开，只有 caution 两档不同；契约从 19 涨到 20，这是唯一一个为文字单开的颜色 token，不照此给其他色再开


## E10  图标按钮的尺寸与覆盖
status: settled
edges: needs->E2
evidence: IconButton 原来是 36px 框配 20px 图标，ToggleIconButton 的图标由调用方给 1em，两个图标按钮的图标占比本来就不一致；组件 CSS 里的固定 px 会盖掉 svg 上的 width 属性，调用方改不了图标大小
decision: 框 2.5em（14px 下 35px），图标 1.25em，两者都在 0.25em 网格上；图标尺寸走私有变量 `--ui-icon-button-glyph-size` 与 `--ui-toggle-icon-button-glyph-size`，默认 1.25em，调用方用内联 style 覆盖；在按钮上设 font-size 可以等比缩放框和图标

## E11  bare 按钮的悬停反馈
status: settled
edges: needs->E1
evidence: bare 变体在任何状态都没有框和底色，悬停时只有图标从 muted 变 fg，反馈过弱
decision: bare 的 hover 与 focus-visible 加一层淡底，两个图标按钮一致；先用 `--ui-faint`，维护者认为太重，改成 6% 的 `--ui-fg` 混合（已收进 `--ui-wash`，见 E12）

## E12  悬停淡底色收进 token
status: settled
edges: needs->E11
evidence: `color-mix(in srgb, var(--ui-fg) 6%, transparent)` 在组件里出现 11 次（菜单行、选项行、高亮行、骨架、侧栏、开发面板、两个 bare 图标按钮），全是同一个语义：铺在背景上的一层淡墨；调一次要改 11 处
decision: 新增 `--ui-wash`，值就是那个 6% 混合，11 处全部改成读它；4% 与 9% 两档暂留字面值，轮到各自批次时再决定要不要也收

## E13  按下态的 tone 落在文字上
status: settled
edges: needs->E11
evidence: 带框的 ToggleButton 与 ToggleIconButton 原来只用 10% 的 tone 淡底表达按下态，边框又从浅线跳成实黑，两者都不是色调；六个 tone 并排看几乎分不出来；维护者要求把 tone 放到文字上
decision: 按下时文字取 tone 色，表面再叠 10% 的 tone 淡底；caution 的文字走 `--ui-caution-text`。浅色下 accent 3.57:1、caution 3.79:1 低于 4.5，深色下六个全部 6.3 以上；容忍这两档，因为按下态另有边框与 aria-pressed 承担信息

## E14  文字里嵌图标的垂直对齐
status: settled
edges: needs->E2
evidence: WordSwap 用 `vertical-align: bottom`，内容与文字同高时等于基线对齐，所以文字互换看不出问题；里面换成 1em 的图标时，盒高只有 1em 而行高是 1.4em，图标被压到行盒底部。先试过改成 `middle`，但 `middle` 对齐的是基线加半个 x-height，Geist 上会把整个盒下移约 1.2px 并撑高行盒，文字反而沉下去
decision: 回到 `vertical-align: bottom`，改成让每个格子都是`min-height: 1lh`的 flex 容器并居中，文字格子高度不变所以文字原位，图标格子从 1em 抬到 1lh 并被居中，两种内容在同一个行盒里就对齐了

## E15  hover 的描边不再一步跳到 fg
status: settled
edges: needs->E1
evidence: 四个按钮的 hover 都是把描边从 `--ui-line` 直接换到 `currentColor`（即 `--ui-fg`），从 12% 灰跳到近黑，维护者觉得太扎眼；而 focus 与 pressed 也需要一个更强的一档
decision: 描边阶梯改成 静止 `--ui-line`、hover `--ui-muted`、focus `--ui-fg`、展开或选中 `--ui-fg` 或该组件的 tone 色；hover 不再改描边到 fg；切换按钮的 hover 规则排除 `.is-on`，避免悬停盖掉按下态的 tone，改由按下态的 hover 把淡底从 10% 加深到 18% 作为反馈（bare 按下仍用 `--ui-wash`）

## E16  分段控件：改名、换底层、留按钮皮
status: settled
edges: needs->E1
evidence: ToggleGroup 原来是「一个带细线框的容器 + 2px 内距 + 选中项一条 2px accent 下划线 + `--ui-faint` 底色 + 6px 12px 内距 + 写死 14px」；和四个按钮的表面完全不是一套；更严重的是它渲染 `role="group"` 加 `aria-pressed`，对着「N 选 1」念出「一组开关」，名字、ARIA、目录归类三处都错；维护者指出 toggle 是开关，单选不是 toggle
decision: 改名 `SegmentedControl`，从 `toggle/` 挪到 `radio/`，底层从 reka 的 ToggleGroupRoot 换成 RadioGroupRoot，渲染 `role="radiogroup"` 与 `aria-checked`；去掉 `type="multiple"`，多选交给 Pick 与 Checkbox；皮保留按钮表面（`1px solid --ui-line`、`0.25em 0.75em`、`--ui-radius`、行高 1.4，选中 `--ui-fg` 描边加 `--ui-wash`，hover `--ui-muted`，选中项 hover 加到 10%），删掉 accent 下划线与写死字号

## E17  行内可交互文字的虚线例外
status: settled
edges: needs->E1
evidence: E1 规定虚线只表示占位与可编辑文字，而 `Toggle` 与 `Pick` 的 quiet 动作都把 hover 做成虚线转实线，等于拿线型当状态信号，和四个按钮刚删掉的做法冲突；但这两处是行内文字，没有框可以加粗、没有底色可以加深，只变颜色时 hover 几乎看不出来
decision: 开例外，且只开在行内无框的场景：hover 时虚线转实线并同时加深到 `--ui-fg`；带框控件的静止态不允许虚线，hover 也不允许用线型变化

## E18  组合框回到 Select 的值线，多选靠计数说明
status: settled
edges: needs->E6,needs->E16
evidence: Combobox 原来自己画一个 `1px solid --ui-line` 的框、`10px 12px` 内距、写死 14px、右侧两个 36px 方块按钮，和
Select 的一条下划线不是一套；多选还在字段下面另起一排带边框的 chip，同一个值说了两遍
decision: 字段改成和 Select 触发面同一条值线（无框、无圆角、15px、`--ui-line` → hover `--ui-line-strong` → focus `--
ui-accent`），清除叉与 chevron 落在这条线上且不再各占一个方块；去掉字段下方的 chip 行，多选时字段内以逗号分隔显示已选
标签，标签行右侧用 11px 等宽计数说明这一项可以多选

## E19  数字字段用细折角代替原生 spinner
status: settled
edges: needs->E2
evidence: 原生 spinner 在 focus 时才出现、样式不受控，和字段的细线语言不搭；但直接去掉它又看不出这是数字字段、可步进
decision: 隐藏原生 spinner，在字段末尾画两个 1px 细折角（和按钮的转角标记同一套画法），静止 `--ui-line-strong`、hover
`--ui-muted`、focus `--ui-fg`、到界 `--ui-line`；折角不进 Tab 顺序，键盘路径仍是原生上下方向键；新增 `disabled` 同时锁
住输入框与折角

## E20  字段共用一条值线，可输入字段的 placeholder 必须是动作
status: settled
edges: needs->E18
evidence: Combobox 与 Select 的触发面现在完全相同（同高度、同内距、同 chevron），代价是空态下鼠标用户分不出哪个能打字；唯一还剩下的区别是 placeholder 的措辞，写错了两者就撞脸
decision: 把所有字段的值线写成一条规则（无框、无圆角、15px、`--ui-line` → `--ui-line-strong` → `--ui-accent`，多行文本才用整框），并把「可输入字段的 placeholder 必须是祈使动作，不能是陈述」写成硬性要求，落在 `AGENTS.md` 的字段表面一节和两份 Combobox 文档里；不为区分再加第二套外观

## E21  日期字段两种形态合并进 DatePicker，删掉 DateInput
status: settled
edges: needs->E20
evidence: 库里原本 DateInput 是原生 `<input type="date">`，DatePicker 是日历弹层，两件回答同一个问题却各有一套表面和文档；维护者要求像 Select 那样用一个组件的 `native` 表达两种实现
decision: `DatePicker` 加 `native`，为 true 时在同一值线上渲染平台 `type="date"` 字段（min/max/name/form/disabled/readonly 变成平台属性，原生约束校验可用），为 false 时走日历弹层；删掉 `DateInput` 及其 demo 与四份文档，交叉引用与路线图改指 `DatePicker`；`DatePicker` 触发器同步换成字段值线（无框、15px、line→line-strong→accent，空态 placeholder 用 muted）

## E22  文件字段一个框：空态虚线、有文件收成实线
status: settled
edges: needs->E1,needs->E2
evidence: 原来原生 `::file-selector-button` 画了一个虚线按钮，下面又有一条下划线，两处在同时说「入口在这里」；选完文件后控件只回一句浏览器给的「No file chosen」，看不出文件是什么
decision: 改成一个大框：空时虚线（库里虚线表示拖放与占位），里面是 `chooseText` 动作和可选 `hint`；有文件后收成实线，每项一行——扩展名徽章（`core/files.ts` 的 `fileKind`，PDF/IMG/SHEET/CODE/ZIP/AUDIO/VIDEO/DATA/TEXT，未知短扩展名原样显示，更长的读作 FILE）、文件名、`fileSize` 给出的大小，右上角一个移除叉；原生 input 以零不透明度覆盖整框，点击、拖放、键盘都落在真正的控件上；新增必需属性 `chooseText`、`clearLabel` 和可选 `hint`、`multiple`

## E23  滑轨加填充段与数值读数
status: settled
edges: needs->E1
evidence: 原来只有一条 1px 灰线和 3×14px 的 accent 胶囊，看不出已走了多少，也读不到当前值；维护者要求「加一些交互细节和设计感」
decision: 滑块左侧那一段改成 `--ui-line-strong`（WebKit 用内联 `--ui-slider-filled` 百分比画渐变，Firefox 用 `::-moz-range-progress`），右侧留 `--ui-line`；胶囊悬停长到 18px、拖动中 22px，过渡 `var(--ui-dur)`；标签行右端加 11px 等宽数值读数，`aria-hidden`，因为原生 range 自己播报；禁用时胶囊转 `--ui-muted` 并整件降到 0.55

## E24  传送到 popper 面板的样式必须是定位元素，且不能写在 scoped 里
status: settled
edges: needs->E6
evidence: DatePicker 的箭头会转、面板却看不见。面板确实挂载了（日历 320×355，位置正确），但 computed z-index 是 `auto`，被文档站 `.l-shell`（`position: relative; z-index: 1`）盖住。两层原因：reka 的 PopperContent 把内容元素 `getComputedStyle(el).zIndex` 抄到外层 wrapper 上，静止元素算出来是 `auto`；而那层内容 div 是 reka 自己的模板画的，不带本组件的 scope 标记，所以写在 `<style scoped>` 里的 `position` 和 `z-index` 根本落不到它身上。用了 `as-child` 的 Select、Combobox、Menu 不受影响，浮动样式直接落在 `.ui-window` 上
decision: 不经 `as-child` 的 popper 内容类（`.ui-popover-content`、`.ui-tooltip-content`、`.ui-hover-card-content`、`.ui-date-picker-content`）的表面规则写在非 scoped 的 `<style>` 里，并显式带 `position: relative` 和 `z-index: 1001`，让 computed 值回到 1001 被抄到 wrapper 上；新加这类面板时同样要写

## E25  三个单选标记收成 Choice 的三种 flavor
status: settled
edges: needs->E16
evidence: Choice、ChoiceCircle、SegmentedControl 都是「从一排里选一个」，底层都是单选，标记分别是滑动横线、手绘椭圆、按钮框；维护者要求前两个合成一个并在 prop 上区分，第三个调一下样式也能收进来
decision: 收到 `Choice`，用 `flavor`：`rule`（默认，滑动的 accent 线）、`circle`（手绘圈）、`framed`（按钮表面，含横排与竖排）；删掉 `ChoiceCircle` 与 `SegmentedControl` 及其文档和导出；`name` 用隐藏 input 提交值，但它不是原生 radio，必填校验仍归 `RadioGroup`；`dir` 与 `loop` 没有带过来，方向键始终循环

## E26  Choice 只留线和圈，纵向时线挪到词的起始侧
status: settled
edges: needs->E25
evidence: 按钮框那一档和线和圈不是一个声音，维护者要求去掉 alignment，只留圈和下划线；纵向排列时下划线应该变成左划线；线和圈现在一个用 accent 一个用 `--ui-fg`，颜色不统一
decision: `Choice` 去掉 `framed`，只留 `rule` 与 `circle`；`orientation="vertical"` 时线从词的下方移到起始侧，滑动改为沿高度拉伸；新增 `color`，线和圈都读它，默认 `--ui-accent`

## E27  圈切换时旧圈淡出
status: settled
edges: needs->E26
evidence: 只有一颗 svg，改选时 `drawn` 加一触发重挂载，旧圈在同一帧消失，新圈重画，看起来是替换而不是移动；维护者要的是像选中的笔画一样退去，不是透明度渐隐
decision: 保留一颗正在画的圈，再加一颗停在上一个词位置的旧圈；改选时把旧位置抄进 `leaveBox`，旧圈用 `ui-choice-undraw` 0.8s 把 `stroke-dashoffset` 从 0 推到 1（基态 `stroke-dashoffset: 1`，减少动效时不出动画），新圈照旧用 `ui-choice-draw` 重画

## E28  AlertDialog 用 DialogFrame，遮罩与触发器样式收到一处
status: settled
edges: needs->E6
evidence: AlertDialog 自抄了一整套壳（content/title/description/body/footer/overlay/trigger）样式，造成：遮罩没有渐入（动画规则在 Dialog 的 scoped 里，AlertDialog 的遮罩带的是另一个 scope id）、壳改一次要改两处、标题尾距单独覆盖；维护者要求先用 DialogFrame 做掉再看效果
decision: `AlertDialog` 把 `AlertDialogContent` 设为 `as-child` 包住 `DialogFrame`，`render-close="false"`，按钮放 `#footer`，标题/说明交给 frame；`DialogFrame` 的 `closeLabel` 改为可选、`body` 改 `v-if="$slots.default"`、标题尾距只在渲染关闭叉时加 `ui-dialog-has-close`；遮罩与 `ui-overlay-trigger` 的规则挪到 `DialogFrame.vue` 的非 scoped `<style>`，Dialog 的 scoped 副本删除，两边遮罩都跑 `ui-dialog-dim-in/out`；`Drawer` 非 handle 分支把误传的 `:dismissible` 改成 `:render-close`，删掉 handle 上注释掉的死边框；确认按钮颜色暂留 accent，待维护者定

## E29  AlertDialog 确认按钮默认 danger，可设 tone="neutral"
status: settled
edges: needs->E28
evidence: 确认按钮原来用 `--ui-accent`（橙）。语义上橙是 accent 焦点/选中标记，读起来像 warning；而且 accent 浅色 3.57:1，14px 文字本来就过不了 AA。`--ui-danger` 4.88:1 且语义就是破坏性动作
decision: `AlertDialog` 加 `tone?: 'neutral' | 'danger'`，默认 `danger`；危险确认用 `--ui-danger` 描边加文字，hover 保持 danger，键盘 focus-visible 退回 `--ui-fg` 保证焦点可见，禁用回到普通按钮；`tone="neutral"` 完全不覆盖，走 `Button` 默认样式；demo 增加「Publish this draft?」这个非破坏性确认展示 neutral

## E30  带框动作控件悬停铺 `--ui-wash`
status: settled
edges: needs->E15
evidence: 四个带框按钮（Button、IconButton、ToggleButton、ToggleIconButton）悬停原来只把描边升到 `--ui-muted`、文字升到 `--ui-fg`，不铺底；而按下或选中的开关和无框的 `bare` 图标都有 `--ui-wash` 淡底。维护者在对比页（三种方案并排）比过后选了 Option A
decision: 四个带框按钮的悬停态（未按下、未禁用、非 success/error/pending）都加 `background: var(--ui-wash)`；按下或选中的 tone 淡底不变，按下态悬停仍加深到 18%；`Button` 与 `IconButton` 的 transition 加 `background-color`；AGENTS 的悬停段落补上这条规则；`bare` 保持原来只有 `--ui-wash` 的做法

## E31  模态遮罩两套主题都比 `--ui-bg` 暗
status: settled
edges: needs->E28
evidence: `.ui-dialog-overlay` 原来用 `color-mix(in srgb, var(--ui-bg) 75%, transparent)`，浅色下把页面洗向纸色显得变亮，深色下罩子和地面同色；面板也是 `--ui-bg` 且 `box-shadow: none`，边界只剩 1px 细线。维护者认为两套主题都该压暗，让面板成为唯一没被压过的表面
decision: 新增 `--ui-scrim` token，值 `light-dark(rgb(26 25 23 / 45%), rgb(0 0 0 / 65%))`；契约从 22 个变 23 个，`src/core/contract.ts`、`AGENTS.md` 变量表、`docs/content/*/docs/2.tokens.md` 同步并补上此前漏列的 `--ui-line-strong`；`.ui-dialog-overlay` 改读 `var(--ui-scrim)`；Dialog、AlertDialog、Drawer 共用这一处规则；语言文档记下遮罩规则

## E32  模态遮罩默认模糊，backdrop="dim" 可关掉
status: settled
edges: needs->E31
evidence: 遮罩原来只压暗；维护者问要加 prop 控制模糊还是直接全部模糊。在现有 `--ui-scrim` 上叠 `blur(8px)` 后两套主题下页面都变柔和，面板本身不糊（overlay 在 content 之下）。给 Dialog、AlertDialog、Drawer 加 `backdrop?: 'blur' | 'dim'`，默认 `blur`，既默认全模糊又留开关
decision: `.ui-dialog-overlay` 加 `backdrop-filter: blur(8px)`（带 `-webkit-` 前缀），`.is-dim` 置 `none`；`prefers-reduced-transparency: reduce` 下去掉模糊；Dialog、AlertDialog、Drawer 各加 `backdrop` prop 默认 `blur` 并绑定 `is-blur`/`is-dim` 类，Drawer 经 dialogProps 透传给 Dialog；Dialog demo 加一个 `backdrop="dim"` 的例子；文档和 AGENTS 记录

## E33  模态外壳边框改用 `--ui-line-strong`
status: settled
edges: needs->E32
evidence: 模态面板现在坐在压暗模糊的遮罩上，`.ui-dialog-content` 的 1px `--ui-line`（浅色 12%、深色 10%）几乎看不出边；面板 `box-shadow: none`，边界只能靠这条线。维护者认为需要稍微显眼一点的边框。同页实测 24% 与 45%（现有 `--ui-line-strong`）两档，45% 在深浅两色下都能立起边框，且不需要新增 token
decision: `.ui-dialog-content` 边框改读 `--ui-line-strong`；Drawer 左/底侧的内缘覆盖也改 `--ui-line-strong`（贴视口的三边仍为 0）；DialogFrame.md/zh、语言页 Elevation、AGENTS 遮罩段同步；页脚细线等内部线不变，仍是 `--ui-line`；不新增 token

## E34  浅色遮罩降到 35%，别让模态边框和遮罩同色
status: settled
edges: needs->E33
evidence: E33 把模态边框改成 `--ui-line-strong`（45% fg），但浅色 `--ui-scrim` 也是 45% 墨色，两者在纸色上混出的颜色完全相同（#92908c）。打开时遮罩从 0 淡入，边框先比没压暗的页面深、清楚可见，等遮罩停稳后和它同色，看起来像黑边框闪一下然后消失；深色下遮罩是 65% 黑、边框是 45% 亮墨，不冲突。实测把浅色遮罩降到 35% 后边框一直比遮罩深
decision: `--ui-scrim` 浅色值从 `rgb(26 25 23 / 45%)` 降到 `rgb(26 25 23 / 35%)`，深色保持 `rgb(0 0 0 / 65%)`；边框仍是 `--ui-line-strong` 不变；AGENTS 的遮罩段记下这个约束（浅色遮罩墨色要低于 45%）

## E35  模态关闭叉从 7px 放大到 14px
status: settled
edges: needs->E33
evidence: 关闭叉是 7px 的 1px 细线交叉，装在 28px 的点击区里，只占四分之一；维护者觉得偏小，想更大一些。同页试了 10px 和 14px，10px 几乎看不出差别，14px 正好是点击区的一半，明显但不挤。Alert、Banner、Toast、FileUpload 也各自复制了同一套 7px 叉，但 Alert 的点击区只有 20px，14px 会顶满，所以这次只动模态外壳
decision: `DialogFrame` 的 `.ui-overlay-cross` 从 7px 改到 14px，点击区仍是 28px、距边仍是 14px；DialogFrame.md/zh 的 7px 描述同步；Alert、Banner、Toast、FileUpload 的叉保持 7px，等各自审查时再定

## E36  其余关闭叉也收到 14px，点击区统一 28px
status: settled
edges: needs->E35
evidence: 维护者要求关闭叉保持一致。Alert、Banner、Toast、FileUpload 各自复制了同一套 7px 叉，点击区分别是 20px、28px、24px 和随内容伸缩；14px 的叉放进 20px 的 Alert 会顶满
decision: 四个叉都改成 14px，和 `DialogFrame` 同一把；Alert 点击区 20px、Toast 24px 都收到 28px，Banner 本来就是 28px，FileUpload 的清除按钮改成 28px 方块并把有文件时的尾距从 2.4em 加到 3em，给叉留出位置

## E37  浮层面板共用一档内边距
status: settled
edges: needs->E24
evidence: Tooltip、HoverCard、Popover、DatePicker 面板的皮一样（`--ui-bg`、1px `--ui-line` ring。`--ui-radius`、14px 正文），内距却分别是 6px 10px、16px、24px、12px，各写在自己的非 scoped 样式里。`FloatingWindow` 的 `panel` 档已经是这层皮，但把内距留给了组件，所以会散。维护者要求这里一致

decision: 四个面板改走 `as-child` 的 `FloatingWindow kind="panel"`；`panel` 内距写死为 `1em`（14px 字号下是 14px，落在 0.25em 网格上）；宽度和滚动仍由各组件的 class 决定；Popover 用 `--ui-panel-inline-end: calc(1em + 28px + 0.5em)` 给角落关闭叉让位，其余面板不覆盖

## E38  面板关闭叉跟模态用同一把
status: settled
edges: needs->E36, needs->E37
evidence: E36 之后 Popover 的关闭叉仍是 7px，点区已经是 28px。DatePicker 面板的关闭是一行文字，不是这把叉。字段上的清除叉（DatePicker 触发器、Combobox）仍是 7px，它们跟 5px 的折角并排在值线里，不是关闭按钮。维护者要求先把关闭控件同步

decision: Popover 的叉改成 14px，点区仍是 28px、距边仍是 14px；DatePicker 的文字关闭改成同一把叉，`closeLabel` 只做无障碍名称，叉放在日历下方而不是右上角，避开月份切换；字段清除叉保持 7px，不进这把关闭叉

## E39  浮层面板上下内距收到 0.5em
status: settled
edges: needs->E37
evidence: E37 把四边都写成 `1em`（14px 字号下 14px）。这一档没有对齐已审过的组件，是取四个面板原内距（6 / 12 / 16 / 24px）的中间值。维护者看 HoverCard 时认为上下偏大。一行字上下各空出将近一行。Tooltip 原来上下是 6px
decision: `panel` 的 `padding-block` 改成 `0.5em`（14px 字号下 7px，落在 0.25em 网格上，接近 Tooltip 原来的 6px），左右仍是 `1em`；Popover 的尾侧让位不变

## E40  DatePicker 浮窗改成日历本身
status: settled
edges: needs->E38, needs->E39
evidence: 维护者要求整个 DatePicker 浮窗重做。原来是 22rem 的文字面板里放一个最宽 20rem、日子最小 36px 的日历，再在底下挂一个关闭叉。日子悬停用 `--ui-faint`（规范禁止拿它当悬停底），选中是 `--ui-faint` 加 14px 的 `--ui-accent` 文字（accent 不允许当这个尺寸的文字）。周标是 11px 大写字距，和字段标签同一套
decision: 浮窗收缩到日历，均匀内距 `0.75em`，不再用文字面板的 `0.5em`/`1em`；日子和月份切换是 `2em` 圆，间距 `0.25em`；悬停 `--ui-wash`；今天是 1px `--ui-accent` 内环；选中是 `--ui-fg` 实底、`--ui-bg` 文字；拿掉面板里的关闭叉，选中、Escape 或点外面关闭；`closeLabel` 仍接收，不改调用方签名

## E41  值线上的折角绕自己的重心转
status: settled
edges: needs->E20
evidence: DatePicker 触发器上的 chevron 是 5px 盒子加右下两条边，`rotate(45deg)` 到 `rotate(225deg)` 绕的是盒子中心，墨却在右下角。展开时图形上下跳。它又在触发器的内容盒里居中，值线 padding 是上 6px 下 3px，所以比旁边按控制中线居中的清除叉低 1.5px。清除叉的线用 `top: 50%`，1px 笔画在中线下面。Select 把 `translateY(-50%)` 和旋转写在同一个 transform 里，展开时平移会跟着翻转

decision: DatePicker、Combobox、Select 的 chevron 改成两条 5px 线在 8px 盒子的中心相交，展开只把盒子转 180°，位移用 `top` 和 `margin`，不进 transform；DatePicker 的 chevron 改成相对触发器边框居中，跟清除叉同一条中线；两个清除叉的线改到 `top: calc(50% - 0.5px)`，笔画的中心落在盒子中心上

## E42  折角按外接盒居中，不按交点居中
status: settled
edges: needs->E41
evidence: E41 让两条臂从盒子中心画出去。臂的中心确实在中线上，但折角是一个向下的 V，它的外接盒中心在中线以下，看起来整只图标偏低，展开后的尖也偏高。维护者看收起和展开两态都认为仍不合理
decision: 盒子改成折角自己的外接盒，8px 宽、5px 高，两条 4.5px 的臂从顶边两端画到下边中点；居中这个盒子就是居中这只图标；展开仍把盒子转 180°，所以两态的外接盒重合

## E43  折角的尖要留在盒子里
status: settled
edges: needs->E42
evidence: 5px 高的盒子正好到两条臂的交点。1px 的笔画跨过这条边，交点处的墨被盒子裁掉，尖没了
decision: 盒子加到 6px 高，多出来的 1px 只装跨过底边的那一截笔画，居中改用 `margin-top: -3px`；臂的画法不变

## E44  折角改成一条折线
status: settled
edges: needs->E43
evidence: E42 用两条 4.5px 的条画臂。8px 宽、45° 下每条只覆盖 3.18px，两条加起来 6.36px，中间空着。E43 加高度治不了这个缝，尖仍然是断的
decision: DatePicker、Combobox、Select 的 chevron 改成一条 `M1.06.85 4 3.79 6.94.85` 的 1px 折线，尖是路径的交点；墨落在 8×5 盒子的中间，展开仍把盒子转 180°

## E45  值线上的叉和勾放大一档
status: settled
edges: needs->E44
evidence: 维护者认可折角的形状后，问叉和勾要不要更大。叉的盒子是 7px，点区也只有 7px；勾的盒子是 8×5，实际的墨大约 6×3，还乘了 0.6 透明度。旁边的字是 15px，值线大约 32px 高。14px 是角落关闭叉的尺寸，放在值线上会和字一样抢；10px 大约是字高的三分之二
decision: 清除叉的盒子收到 10px，勾按同一比例收到 11×7，路径改成 `M1.5 1.5 5.5 5.5 9.5 1.5`，透明度仍是 0.6；清除按钮 `align-self: stretch`，点区跟值线一样高；DatePicker 尾距 20px 收到 23px，Select 尾距 28px 收到 31px，给更大的勾留出原来的空隙；DatePicker、Combobox、Select 一起改

## E47  正文排版收成一条阶梯
status: settled
edges: needs->B3, needs->E2, needs->E8
evidence: 维护者要求先改再看。H6 用 `--ui-faint`，这是实心小面，11px 小字过不了对比度。`ProseCode` 圆角写了 3px，不在契约的三档里，内距 `0.1em 0.35em` 也不在 0.25em 网格上。H1 和 H2 用 `clamp` 跟视口，窄栏在宽屏上仍是 40px 和 32px。H4 是 15px，比 16px 正文还小。H5 和 H6 没有写行高，放进 Prose 就继承 1.7。块间距 `2.4`、`1.8`、`1.6`、`1.4`、`1.2`、`0.6`、`0.3` 都不在 0.25em 网格上。表格每格上边有线，表头上方多一条，最后一行下面没有。引用里的段落仍留着下边距

decision: 标题写死为 H1 36px、H2 28px、H3 20px、H4 16px，前两级 display、后两级正文，H4 与正文同大、靠字重 500 分开；H5 用 `--ui-fg`、H6 用 `--ui-muted`，都是 11px 大写 meta，行高写死 1.4；块间距收到 0.25em 网格（标题上边距 2.5 / 2 / 1.75 / 1.5em，下边距统一 0.5em，引用、图、代码、表格 1.5em，列表项 0.25em，缩进 1.25em）；列表和引用吃掉第一个和最后一个子块的外侧边距；表格线改到每行下方；`ProseCode` 圆角改读 `--ui-radius`，内距改成 `0.25em 0.5em`；`ProseStrong` 仍是 500，库里没有更重的字重

## E48  六级标题用同一套衬线
status: settled
edges: needs->E47
evidence: 维护者认为标题字体割裂，要求全部统一。E47 把 H1、H2 留在 display，H3、H4 回到正文，H5、H6 用 meta 并且强制大写。Instrument Serif 只收录了字重 400，H3、H4 的 500 会由浏览器合成粗体。审查页把 `/favicon.svg` 放进 `ProseImg`，这张图没有宽高，32 的 viewBox 被拉到整栏，米色底和页面同色，只剩一颗大红圆

decision: H1 到 H6 全部用 `--ui-font-display`、字重 400，字号不动（36 / 28 / 20 / 16 / 11 / 11）；H5 仍是 `--ui-fg`，H6 仍是 `--ui-muted`，去掉大写和字距；审查页的图换成自带 640×240 尺寸的占位块

## E49  标题不得小于正文
status: settled
edges: needs->E48
evidence: 维护者看到 H5 和 H6 是 11px，正文是 16px，标题比它引出的段落还小。H4 也是 16px，如果只把后两级抬到 16，三级就叠在一起

decision: 字号改成 H1 36、H2 28、H3 24、H4 20、H5 18、H6 16，每一级都比上一级小，没有一级小于 16px 正文；H6 和正文同大，靠 display 衬线分开；H5 仍是 `--ui-fg`，H6 仍是 `--ui-muted`

## E50  六级标题都比正文大
status: settled
edges: needs->E49
evidence: E49 把 H6 放在 16px，和正文同大。维护者要六级都比正文大。只抬 H6 会和 18px 的 H5 重叠

decision: 字号改成 H1 40、H2 32、H3 28、H4 24、H5 20、H6 18，每一级都比上一级小，最小的 H6 也比 16px 正文大一级；字体、字重、颜色不变

## E46  DatePicker 打开时把焦点送进日历
status: settled
edges: needs->E40
evidence: `focusCalendar` 声明后没有引用，`vue-tsc --noUnusedLocals` 报 TS6133。接面板改成 `as-child` 时，`PopoverContent` 上的 `@open-auto-focus="focusCalendar"` 被一起删了。文档仍写打开时焦点进入标了 `data-focused` 的那一天
decision: 把 `@open-auto-focus` 接回 `PopoverContent`，打开时取消默认焦点并在下一帧调用日历的 `focus`

## E51  标题同色，并用 mark 标出级数
status: settled
edges: needs->E50
evidence: 维护者要求六级标题不要浅色，颜色保持一致，并给标题加一个 prop，在前面显示 `#n`。H6 之前用 `--ui-muted`，H5 单独写了 `--ui-fg`

decision: 去掉 H5 和 H6 的字色，六级都继承正文墨；每级加 `mark`，默认 false，为 true 时在标题前显示 `#1` 到 `#6`，标注用 `--ui-muted`、不进无障碍名称；审查页打开这个标注

## E52  级数标注挂在栏外
status: settled
edges: needs->E51
evidence: E51 把标注放进标题的行内，标题文字被往右挤，离开了正文的左对齐线。维护者要标注在左侧超出这条线

decision: 标注改成绝对定位，挂在标题起始侧外面，距标题 `0.5em`；标题文字不再移动，仍和正文左对齐

## E53  级数标注小于标题
status: settled
edges: needs->E52
evidence: 标注挂在标题里，字号跟着标题走。H1 的 `#1` 是 40px，和标题一样大。维护者认为标注不该和标题正文一样大

decision: 标注改成 11px `--ui-font-meta`，六级一样大；外层盒子仍按标题的第一行高居中，里面的字不再吃标题的 `em`

## E55  引用用衬线
status: settled
edges: needs->E47
evidence: 维护者问引用改成 serif 是否合理。引用是另一段话，不是结构。正文是 `--ui-font-text`，标题已经全是 `--ui-font-display`。细线和弱化色已经让引用退后，换字体让它读成另一段声音

decision: `ProseBlockquote` 改用 `--ui-font-display`，细线、弱化色和边距不变

## E56  源码块用 lig 的纸色色盘着色
status: settled
edges: needs->E47
evidence: 维护者要代码高亮，颜色直接用 lig 的色盘。lig 自己的高亮是 `PaletteParsedCode`，它吃一份已经解析好的语法树，颜色来自 lig 的 token，点词还能打开检查器。这个库没有解析器，也没有那套色。lig 的文档代码块用的是这个库的 `CodeBlock`，着色仍由 Nuxt Content 提供。`--ui-*` 契约里没有语法色的位置

decision: 把 highlight.js 11.11.1 的 core 和九个语法放进 `src/vendor/highlight`，不进依赖；`highlight` 把源码切成 `CodeSpan`，颜色取 lig light-paper 和 dark-paper 的解析值，写成 `light-dark()`；`ProsePre` 加 `code` 和 `language`，有源码就着色，没有就照旧渲染插槽；`CodeBlock` 的 `spans` 不动，调用方仍可以传自己的色

## E54  按键要看得出是键帽
status: settled
edges: needs->E47
evidence: `ProseKbd` 是 `--ui-faint` 底加一条 `--ui-line`。这条线在浅色下只有 12%，贴在实心底上几乎看不见，所以它读成一块灰底，不是键。内距 `1px 5px` 也不在 0.25em 网格上。维护者说看不出来是键

decision: 边改成 `--ui-line-strong`，再用 `box-shadow: 0 1px 0` 在底边加 1px，做出键帽的正面，不用柔和投影；内距 `0.25em 0.5em`，字号 `0.75em`，行高写死为 1

## E58  导航的当前项用一条会滑的线
status: settled
edges: needs->E2
evidence: 维护者认为 Navigation 太平，三个靠字色分出来的链接用普通的 a 也能做。Choice 的 rule 是一条线，先拉过间隔再落到下一个词上。Tabs 另有一条贯穿列表的底线

decision: 当前链接下面加一条 2px 的 accent 线，距词 0.25em，滑动跟 Choice 的 rule 用同一套拉伸，640ms；整行下面不画轨道，所以它还是一排链接，不是 tabs；减少动效时直接落下

## E59  Tabs 的下划线跟 Choice 一样滑
status: settled
edges: needs->E58
evidence: 维护者要 Tabs 的下划线像 Choice 那样滑动。原来每个标签自己画 2px 底边，选中时变成 accent，线不会移动

decision: 去掉每个标签自己的 2px 边，改成列表上的一条共享线；横排时贴着列表底边走，竖排时贴着尾侧边走；滑动用和 Choice 相同的拉伸，640ms；笔画仍是 2px，不跟 Choice 的 1px；减少动效时直接落下

## E60  分页的当前页只留框
status: settled
evidence: 维护者认为外框和底边下划线是重复的当前标记。悬停已经在用框：描边升到 `--ui-muted`，铺 `--ui-wash`

decision: 去掉 accent 底边。当前页只留 `--ui-fg` 描边和 `--ui-wash`

## E61  收起分支的当前子项离开时要有高度过渡
status: settled
evidence: peek 用 `v-if` 挂在 currentChild 上。选中离开这个分支时节点被直接拆掉，`grid-template-rows` 的过渡没有机会跑。维护者要这一行按高度收起，不是瞬间消失

decision: 子项还在时保留这一行；选中离开时先收起高度，320ms 后再拆掉。收起的这一帧去掉 aria-current，选中框跟着新的一项走，不留在正在消失的行上。减少动效时立刻拆掉

## E57  prose 这一节只是一小部分
status: settled
edges: needs->B3
evidence: 维护者要在 prose 这一节写明，现在只放了很小一部分 prose 类组件，后续还会增加。概念页 `/components/prose` 只列每个组件的 demo，没有自己的介绍。`Prose` 是这一节的容器，它的页是读者进入这一节时读到的第一份说明

decision: 在 `Prose.md` 和 `Prose.zh.md` 写明这一节只有标题、段落、列表、引用、代码、表格和几个行内标记，后续还会增加；不新开概念页介绍，也不改任何组件的 designStatus

## E62  去掉 Navigation 组件
status: settled
edges: needs->E58
evidence: 维护者认为 Navigation 没必要存在。它是一排链接加一条当前线，调用方用 a 就能做。库里的调用只有文档站顶栏和 `docs/examples/ConsumerAdapters.vue`。`useNavigation` 仍被 Sidebar 用来区分普通点击和带修饰键的点击

decision: 删掉 `Navigation` 组件、demo 和两份说明，并从包入口去掉导出。`useNavigation`、`NavigationItem`、`NavigationLinkProps` 留下。文档站顶栏和示例改成自己的链接。E58 的滑动线不随这个组件留下，只留在 Tabs

## E63  Tabs 的线贴近条目
status: settled
edges: needs->E59
evidence: 维护者认为条目和线之间太远。横排下内距是 0.75em 再加 2px 笔画，竖排尾侧是 1.25em 再加 2px。Choice 的线距词大约 3px 到 6px

decision: 横排下内距收到 0.25em 加 2px，竖排尾侧收到 0.5em 加 2px。上内距和起始侧内距不动。线仍贴着轨道走

## E64  分页当前页的框要移过去
status: settled
edges: needs->E60
evidence: 框和 wash 写在当前控件上。换页时一个控件丢掉这些样式，另一个加上，读成闪一下。`--ui-dur` 是 0.35s

decision: 框和 wash 改成列表上的一块，换页时用 `--ui-dur` 移到新的页码上，宽高跟着变。控件自己只改字色。减少动效时直接落下。自定义 control 仍要带上传入的 class，这块才找得到当前页

## E65  禁用的标签要比未选中更暗
status: settled
edges: needs->E63
evidence: 维护者指出 Tabs 的禁用和 Choice、Select 以前的问题一样。截图里 Archive 是禁用，Details 是未选中，两者都是 `--ui-muted`，不悬停看不出 Archive 不能选。Choice 的未选中词已经是 muted，禁用再降到 0.4。Combobox 和 Pick 的禁用项是 0.5

decision: Tabs 的禁用标签保持 muted，透明度降到 0.4，跟 Choice 的禁用词一样。不另开一个更灰的颜色

## E66  分页窗口里的页码要滑过去
status: settled
edges: needs->E64
evidence: 维护者举例，当前是 5，窗口是 1 … 4 5 6 … 10，点 6 变成 1 … 5 6 7 … 10。中间三个数字是整组替换，不是滑动。其他跨度也一样。E64 的框如果按视觉位置（含滑动中的 transform）去跟，会和页码反向走

decision: 留下的页码用 FLIP 滑到新位置，新页码从前进方向滑入，离开的页码滑出，时长 `--ui-dur`。往回翻时方向相反。只挪一页时框停在布局位置上，数字从框里滑过。框按 offset 布局定位，不吃滑动中的 transform。减少动效时不滑

## E67  离开的页码从自己的格子滑出
status: settled
edges: needs->E66
evidence: 维护者录了一段。从 7 点到 6、7 点到 8 时，离开的数字不从原格滑出，而是闪到 Previous 左边再消失。`ui-page-leave-active` 把 `li` 改成 absolute。父级是 flex，absolute 子项的 auto 边距会落在行的起点，不是它刚才占的那一格

decision: 离开前把 `left`、`top`、宽高钉在当前格子上，再改 absolute。滑出仍是一格加上 `0.5em` 间隙，方向不变

## E68  离开的页码要滑过省略号
status: settled
edges: needs->E67
evidence: 钉住格子之后，从 7 点到 6 或 8，离开的数字只滑一格，正好停在省略号上大约 0.35s 才消失。窗口是 省略号、三格、省略号，一格的位移过不了省略号

decision: 进出都滑三格加间隙，从窗口外进来、滑出窗口外。离开时同时淡出。留下的页码仍只滑一格，因为它们还在窗口里

## E69  滑出的页码在碰到省略号之前被裁掉
status: settled
edges: needs->E68
evidence: 滑三格之后，离开的数字在穿过省略号的那一段里仍然看得见。省略号在滑动带外面。带本身没有裁切，数字画在带外的那一格上

decision: 当前页和两侧的页码单独成一条带，`overflow: hidden`。首页、末页和省略号留在带外。离开的页码只滑一格并淡出，滑出带的部分被裁掉，不会画到省略号上

## E70  分页整行的格数不变
status: settled
edges: needs->E69
evidence: 维护者说 Next 会往一边缩或者延伸，问别的库是不是也这样，还是整条宽度固定。MUI 的 Pagination 维护者在 material-ui#24749 写明，靠近两端时多显示真实页码、不缩成省略号，就是为了让宽度稳定，这是有意的。42 UI 也写明格数不随当前页变，省略号只藏住一页时改显示那一页。我们原来的窗口在第 1 页是 `1 2 … 12` 四格，到中间变成 `1 … 4 5 6 … 12` 七格，Next 跟着整行变宽

decision: 窗口改成 MUI 那套。首页和末页留下，中间保留 siblingCount。长列表每一页都是同样的格数（默认七格），靠近两端时用真实页码填满，不把行缩短。页数少到放得下时全部显示。Previous 和 Next 的位置不随换页变

## E71  没换页的数字不要重画
status: settled
edges: needs->E70
evidence: 维护者从 1 点到 2，3 闪了一下，数字还是 3。这两页的窗口都是 `1 2 3 4 5 … 12`。滑动带按当前页加减 siblingCount 切，第 1 页带的是 1 2，第 2 页带的是 1 2 3。3 从带外被拆进带里，节点重建，所以闪

decision: 滑动带改成两个省略号之间的那一段。靠近端点时这一段是一串真实页码，换页后还在的页码留在原地，不进出带。没有省略号时整行都在带里

## E72  Tabs 的选中线和轨道一样粗
status: settled
edges: needs->E63
evidence: 维护者看过分页之后，指出 Tabs 的选中线比整条轨道粗。轨道是 1px `--ui-line`，选中线是 2px accent，选中段因此凸出来

decision: 选中线改成 1px，和轨道一样粗。横排下内距从 `0.25em + 2px` 改成 `0.25em + 1px`，竖排尾侧从 `0.5em + 2px` 改成 `0.5em + 1px`，字和线的空隙不变。1px 是描边，仍用 px

## E73  Tabs 的选中改成会滑的 wash
status: settled
edges: needs->E72
evidence: 维护者看过五个方案后倾向第 4 个，并要求这块底也滑动。第 4 个没有轨道、没有下划线，选中标签铺 `--ui-wash`，内距 `0.5em 0.75em`，圆角 `--ui-radius`。原来的滑动线是 Choice 那套拉伸，640ms

decision: 去掉轨道和 accent 线。选中标记改成一块 `--ui-wash`，盖住选中标签，换页时用原来的拉伸滑到下一个标签。竖排同样。悬停仍只改字色，不另铺 wash，免得和选中底叠在一起。减少动效时直接落下

## E74  首页和末页不进滑动带
status: settled
edges: needs->E71
evidence: 维护者录了从第 5 页切到第 4 页。第 5 页是 `1 … 4 5 6 … 12`，页码 1 在带外。第 4 页是 `1 2 3 4 5 … 12`，前面的省略号没了，带从行首开始切，页码 1 被算进带里，节点拆掉重画。2 和 3 还没进来，前面空了一截

decision: 只要这一行还有省略号，首页和末页就留在带外。省略号消失时，它们不换父节点，也就不重画

## E75  离开的页码钉在换页前的格子上
status: settled
edges: needs->E74
evidence: 维护者说 4 和 5 之间框会延迟消退，8 和 9 之间、10 和 11 出现时动画是好的。从 4 到 5，滑动带从 `2 3 4 5` 变成 `4 5 6`，2 和 3 一起离开。离开钩子跑的时候，行已经重排，`offsetLeft` 读到的是新格子。页码 3 同时带上 FLIP 的 move 和 leave，两个 transform 抢同一属性，2 和 3 叠在一起淡出。从 8 到 9 只离开一个页码，而且它在带的边上，位置没被挤走，所以看起来是好的

decision: 换页前记下带里每个格子的位置。离开时钉在记下的位置上，不读重排后的 offset。FLIP 不再把离开的页码当成移动中的页码

## E76  离开的页码先离开文档流
status: settled
edges: needs->E75
evidence: 维护者说 4 和 5 之间框会延迟消退，8 和 9 之间、10 和 11 出现时动画是好的。实测从 4 到 5，页码 2 和 3 同时带 `ui-page-move` 和离开类，先被推到右边再淡出。从 8 到 9，页码 7 只有离开类，停在原格上淡出。离开钩子跑的时候，页码还是 flex 项，`left` 不起作用。前面的省略号出现时，还在流里的页码被挤开，FLIP 再给它一个移动

decision: 离开一开始就把页码改成 absolute，并钉在换页前相对整行的位置上。FLIP 测量时它已经不在流里，位置没变，就不会再给它移动。两端用同一套离开

## E77  离开的页码不参与移动
status: settled
edges: needs->E76
evidence: 钉住之后，从 4 到 5 时页码 2 和 3 仍同时带 `ui-page-move`。FLIP 在离开钩子之后才测量，并且用的是屏幕上的位置。钉住的页码如果和换页前差了几像素，就会被当成移动中的页码，移动的 transform 盖过离开的 transform

decision: 离开钩子在下一帧去掉 `ui-page-move` 和它写上的 transform。离开只走自己的淡出和滑出

## E78  起始省略号挪动带子之后再校正滑动
status: settled
edges: needs->E77
evidence: 维护者说 4 和 5 之间框会延迟消退，8 和 9 之间、10 和 11 出现时动画是好的。从 4 到 5，起始省略号插在滑动带前面，父级先补上这个省略号，带子右移一格，页码 4 从 204 到 246。TransitionGroup 在这之后才记录旧位置，于是把 246 当成起点，新位置是 162，位移算成 84px。页码先跳到右边，再滑回框里，框就显得晚一步。末端省略号在带后面，记录旧位置时带子还没被它挪动，所以 8 和 9 是对的

decision: 换页前记下的格子位置仍留着。TransitionGroup 做完自己的移动之后，按这些位置重放滑动，不采用它在带子被挪动之后记下的位移。离开的页码去掉这次移动，只走自己的滑出。两端用同一套起点

## E79  分页先不加跳页输入框
status: settled
edges: needs->E78
evidence: 维护者问 Pagination 要不要用一个 prop 控制是否显示输入框，用来前往某一页。Pagination 是一个 nav，说明里写明不取数、不接路由。输入框是字段，有自己的标签、空值和越界。jumper 这种开关也不是 flavor

decision: 先不加。页数多、目标页不在窗口里时，调用方在旁边放自己的字段，和 Pagination 绑同一个页码。跳页时由调用方先夹到 1..pages 再写入。以后若很多地方都要同一种跳页，再单独做，或给 Pagination 一个 slot。不用 boolean 把输入框做进分页

## E80  导航这一批外观可以定
status: settled
edges: needs->E79
evidence: 维护者看过分页两端的滑动之后，说现在一致了，并说这一批都可以定了。C1 规定只有维护者点名之后才把 designStatus 改成 reviewed

decision: 批次 8 的外观审查结束。Sidebar、Breadcrumb、Tabs、Pagination 的 designStatus 仍是 ai-draft。下一批是展示

## E81  去掉 GridTable
status: settled
edges: needs->E80
evidence: 维护者在展示审查页上建议删掉 GridTable。lig 首页的下载矩阵仍在用它。维护者说 lig 那边不变，到时候把 GridTable 留作 lig 自己的项目组件

decision: 从库里删掉 GridTable 的组件、demo、两份说明和导出。lig 的 `vendor/ui` 先不动

## E82  Card 去掉内部分隔线
status: settled
edges: needs->E81
evidence: 维护者看不出卡片的特征，并问两条内线是什么逻辑。header 底下一条，body 后面跟着 footer 时再一条。外框是 1px `--ui-line`，底色和页面一样

decision: 去掉这两条内线。外框、圆角和内距不动。先不做另一层表面或投影

## E83  Avatar 用 shape 选圆形或矩形
status: settled
edges: needs->E82
evidence: 维护者要求 Avatar 用 props 支持圆形和矩形。原来写死 40px 圆

decision: 加 `shape`，`circle` 或 `rect`，默认 `circle`。矩形圆角读 `--ui-radius`。加载中的 Skeleton 跟同一个形状

## E84  Paper 的 demo 不再放手写
status: settled
edges: needs->E83
evidence: 维护者以为 Paper 是手写组件，并说审查页上的手写和 lig 首页差很多。Paper 只画纸纹。demo 里的字是把 `layoutText` 的笔画直接连成 SVG，没有笔。lig 首页的手写是笔在写 tagline

decision: Paper 的 demo 只留纸纹和一句正文，去掉那段手写。手写不并进 Paper

## E85  Avatar 的边框画在外框上
status: settled
edges: needs->E83
evidence: 维护者指出矩形 Avatar 的边框有问题。边框写在里面的 body 上，body 的 `border-radius: inherit` 拿到的是 Skeleton 内容层的 0，不是外框的圆角。外框再 `overflow: hidden` 裁切，圆角处的边框被切掉

decision: 1px `--ui-line` 边框改画在 Avatar 外框上。外框 `border-box`，仍是 40px。里面不再描边

## E86  Card 做成停在页面上的面板
status: settled
edges: needs->E82
evidence: 维护者问卡片是不是该是一个独立拟物，并让这边自己探索实现。去掉内线之后，卡片仍是页面上的一块细线框，底色和页面一样。`--ui-radius` 是 2px，和按钮同一档。`--ui-radius-lg` 是 10px，还没有组件在用。`--ui-faint` 是小面，`--ui-wash` 是悬停。键帽用 1px 底边做出厚度，不用柔和投影

decision: Card 改成面板。圆角 `--ui-radius-lg`，边框 `--ui-line-strong`，底色 `--ui-bg`，底边下加 1px `--ui-line-strong`。不用 faint 铺底，不用 wash，不加柔和投影。内线仍然不画

## E87  Card 的底边加厚，悬停时再抬起
status: settled
edges: needs->E86
evidence: 维护者看过 1px 底边后，要求再厚一点，并加上 hover。Card 不是按钮，悬停不铺 wash，也不改字色

decision: 静止时底边厚度改成 2px。悬停时面板上移 1px，厚度加到 3px，时长 `--ui-dur`。减少动效时仍加厚，但不位移

## E88  Card 悬停时整张升起
status: settled
edges: needs->E87
evidence: 维护者说 hover 不好。上移 1px 的同时底边从 2px 加到 3px，底边的下沿停在原处，看起来是底座不动、卡片自己离开底座

decision: 悬停时底边仍是 2px，整张卡片连同底边一起上移 2px。减少动效时不位移

## E89  Card 收短内距
status: settled
edges: needs->E88
evidence: 维护者说卡片的尺寸比例似乎有点长。审查页上卡片宽 448px、高 179.5px。header、body、footer 各自上下 16px，三段叠起来，内容之间空出 32px。正文一行 27px，按钮 22.5px。宽度由审查页的 28rem 框住，组件自己不设宽度。收短内距之后高变成 139.5px，宽仍是 448px，横条更明显

decision: 内距改到卡片上，1em 1.25em，三段之间 0.75em。不再给每一段单独加 16px 20px。审查页的卡片框从 28rem 收到 22rem，英文那句仍是一行。组件自己仍不设宽度。圆角、底边、整张升起不动。维护者随后说这几项都通过。Card 的 designStatus 仍是 ai-draft

## E90  Table 单元格补上内距
status: settled
edges: needs->E89
evidence: 维护者在展示审查页的 Table 上批注，要求单元格加点 padding，并再造一个更密的 table demo 看效果。原来的内距是 `10px 16px 10px 0`，左边是 0，第一列贴着表格左缘。demo 只有两行两列

decision: 单元格内距改成 `0.75em 1em`。caption 左右同样留 1em，和第一列文字对齐。demo 在原来的两列表下面加一张八行四列的 Source files

## E91  Table demo 加一张超出父容器的密表
status: settled
edges: needs->E90
evidence: 维护者要一张更密、宽度超出父容器的表，看渲染逻辑。Table 的外壳是 `overflow-x: auto`，表是 `width: 100%`，单元格默认可换行。审查页当时宽 496px。先加的 Build index 在换行后最小宽 698px，外壳能横滑，但日期在连字符处折成三行，行高 85px。单元格改成不换行之后，表宽 825px，行高 43px，外壳 `scrollWidth` 825，页面本身仍是 496px，没有被撑开

decision: demo 再加一张十二行七列的 Build index。这张表的单元格不换行，用来看横滑。组件默认仍允许换行

## E92  Table 还能横滑的一侧渐隐
status: settled
edges: needs->E91
evidence: 维护者说左右还有可滚动区域时，应该用渐隐指示。Table 没有自己的底色。ScrollSelect 用遮罩而不是铺一层颜色，内容淡进背后的表面

decision: 还能往左或往右滚时，那一侧用 24px 遮罩渐隐。滚到头的一侧不渐隐。没有溢出时两侧都不渐隐。焦点框画在外层，避免被遮罩裁掉

## E93  Table 的渐隐淡入
status: settled
edges: needs->E92
evidence: 维护者说从最左侧往右一开始滑动，渐隐立刻出现，最左侧一行马上被遮住。问出现时能不能 transition。原来的遮罩在加上 class 的那一帧就从 0 变成 24px

decision: 两侧渐隐宽度各自从 0 过渡到 24px，时长 `--ui-dur`。消失时同样收回。减少动效时直接切换

## E94  Table 的标题不跟着横滑
status: settled
edges: needs->E93
evidence: 维护者说标题不应该跟随左右滚动。caption 写在 `<table>` 里，表比滚动区宽时，标题和列一起被卷走

decision: 标题移到滚动区外面，仍用 caption 这段文字。表格和滚动区用 `aria-labelledby` 指向它。列标题仍跟着横滑。维护者看过之后说这几项都可以通过。Table 的 designStatus 仍是 ai-draft

## E95  展示这一批外观可以定
status: settled
edges: needs->E94
evidence: 维护者看过剩下的 Badge、Avatar、Separator、Paper、CodeBlock，说都可以通过。此前 Table 和 Card 也已通过。C1 规定只有维护者点名之后才把 designStatus 改成 reviewed。CodeBlock 本来就是 stable

decision: 批次 9 的外观审查结束。维护者点名之后，Table、Card、Badge、Avatar、Separator、Paper 的 designStatus 改成 reviewed。CodeBlock 仍是 stable。下一批是反馈

## E96  Toast 的皮和定位，以及 Progress、Spinner
status: settled
edges: needs->E95
evidence: 维护者看反馈审查页，Toast 和 ToastRegion 的通知排到页面最下面，而且没有样式。量过之后，viewport 被送到 body，`position` 是 static，toast 没有边框和底色。Reka 的根节点没有带上这两个组件的 scope id，scoped 规则对不上。body 也不在 `.ui` 里，token 读不到。维护者同时说 Progress 的动画可以更有设计感，Spinner 看着奇怪。原来的不确定进度是一条渐变在扫。Spinner 是 16px 圆环，1.5px 边，只有顶边是 accent

decision: viewport 加上 `ui`。viewport 和 toast 的样式改成非 scoped。不确定的 Progress 改成一段 accent 在轨道上走过。Spinner 改成 1px 细环，上面一段圆头 accent 弧

## E97  Progress 的等待动画要循环
status: settled
edges: needs->E96
evidence: 维护者说 Progress 那个不循环不连续。量过之后，动画挂在原生 `progress` 上，`playState` 是 running，但 `currentTime` 一直是 0，`background-position` 停在 `-28%`。标记没有进入轨道

decision: 不确定进度仍用原生 `progress` 做无障碍。走过的标记改成旁边的元素，用 `transform` 从轨道左侧外走到右侧外，`linear` 循环。两端都在轨道外，接回去时看不见跳

## E98  Alert 改成细线框，左侧 1px accent
status: settled
edges: needs->E97
evidence: 维护者说这种 Alert 需要重新设计。原来是 3px accent 左边，底色是 3% 的 fg。第一轮细线框好看，但看不出需要注意。第二轮第一个是细线框，左侧改成 1px accent。维护者说用这个

decision: Alert 去掉 3px 左边和 3% 底色。四边都是 1px，左侧用 `--ui-accent`，其余用 `--ui-line`

## E99  Toast 的左边也改成 1px
status: settled
edges: needs->E98
evidence: 维护者看过 Alert 之后说 toast 一起改。Toast 原来和 Alert 一样是 3px accent 左边

decision: Toast 四边都是 1px，左侧用 `--ui-accent`，其余用 `--ui-line`。底色仍是 `--ui-bg`，因为它浮在页面上

## E100  反馈这一批外观可以定
status: settled
edges: needs->E99
evidence: 维护者看过 Alert 和 Toast 的细线之后说可以，没问题，并说这一页基本都同意。C1 规定只有维护者点名之后才把 designStatus 改成 reviewed

decision: 批次 10 的外观审查结束。Alert、Toast、ToastRegion、Banner、EmptyState、Progress、Skeleton、Spinner 的 designStatus 仍是 ai-draft。下一批是日期

## E101  日期范围另做两个组件
status: settled
edges: needs->E100
evidence: 维护者说 DatePicker 应该支持范围选择。现在的 Calendar 和 DatePicker 只选一天。A5 已经定过，范围另做 RangeCalendar 和 DateRangePicker。维护者随后说现在的两个外观没问题，并要求把 range 做出来，在日期审查页一起看。范围做出来之后，维护者要求同一行共用一块底色，并指出 16 在框里偏右。改完之后维护者说现在是正了

decision: 新增 RangeCalendar 和 DateRangePicker。model 是 `{ start, end }`，日期仍是 `YYYY-MM-DD`。两端用选中日的实心圆。同一行里连续的范围共用一条 `--ui-wash`，换行处断开。DateRangePicker 在两端都选好之前不关闭。没有原生形态

## E102  日期这一批标成 reviewed
status: settled
edges: needs->E101
evidence: 维护者看过日期审查页，确认范围底色和数字位置之后说 reviewed。C1 规定维护者点名之后才改 designStatus

decision: Calendar、DatePicker、RangeCalendar、DateRangePicker 的 designStatus 改成 reviewed。下一批是工具

## E103  日期数字的光学居中先去掉
status: settled
edges: needs->E102
evidence: 日期数字曾按 Geist 等宽数字的墨迹挪过。维护者把审查页临时换成 Arial，看到 20 仍偏左，并说按字体量墨迹的工作量太大，属于很后期的精修。维护者说这几个都可以 reviewed

decision: Calendar 和 RangeCalendar 去掉按 Geist 写死的数字偏移。日期数字回到按字宽居中。换字体不会再被这张表挪错。Calendar、DatePicker、RangeCalendar、DateRangePicker 的 designStatus 仍是 reviewed

## E104  工具这一批标成 reviewed
status: settled
edges: needs->E103
evidence: 维护者看过工具审查页，说这个没有问题，并说直接 reviewed。C1 规定维护者点名之后才改 designStatus。这一批只有 UiDevtools

decision: UiDevtools 的 designStatus 改成 reviewed。外观没有改。十二批外观审查到此结束
