<script setup lang="ts">
import type { ChoiceOption, DateRangeValue, MenuItem, SidebarGroup, TableColumn } from '@froq/ui'
import {
  ContextMenuContent,
  ContextMenuRoot,
  ContextMenuTrigger,
  DialogRoot,
  DropdownMenuContent,
  DropdownMenuRoot,
  DropdownMenuTrigger,
} from 'reka-ui'
import {
  Accordion,
  Alert,
  AlertDialog,
  Avatar,
  Badge,
  Banner,
  Breadcrumb,
  Button,
  Calendar,
  Card,
  Checkbox,
  Choice,
  CodeBlock,
  Collapsible,
  Combobox,
  ContextMenu,
  ContextMenuState,
  DatePicker,
  DateRangePicker,
  Dialog,
  DialogFrame,
  Drawer,
  EmptyState,
  FileUpload,
  FloatingWindow,
  FormField,
  HoverCard,
  IconButton,
  Menu,
  MenuItems,
  NumberInput,
  Pagination,
  Paper,
  Pick,
  Popover,
  Progress,
  Prose,
  ProseA,
  ProseBlockquote,
  ProseCode,
  ProseEm,
  ProseH1,
  ProseH2,
  ProseH3,
  ProseH4,
  ProseH5,
  ProseH6,
  ProseHr,
  ProseImg,
  ProseKbd,
  ProseLi,
  ProseOl,
  ProseP,
  ProsePre,
  ProseStrong,
  ProseTable,
  ProseTbody,
  ProseTd,
  ProseTh,
  ProseThead,
  ProseTr,
  ProseUl,
  RadioGroup,
  RangeCalendar,
  ScrollSelect,
  Select,
  Separator,
  Sidebar,
  Skeleton,
  Slider,
  Spinner,
  Table,
  Tabs,
  TextArea,
  TextInput,
  Toast,
  ToastRegion,
  Toggle,
  ToggleButton,
  ToggleIconButton,
  Tooltip,
  WordSwap,
} from '@froq/ui'
import BookmarkLinear from '@iconify-vue/solar/bookmark-linear'

defineProps<{
  to: (path: string) => string
}>()

const tones: ChoiceOption[] = [
  { value: 'quiet', label: 'Quiet' },
  { value: 'plain', label: 'Plain' },
  { value: 'loud', label: 'Loud' },
]
const menuItems: MenuItem[] = [
  { value: 'rename', label: 'Rename' },
  { value: 'archive', label: 'Archive' },
]
const sidebarGroups: SidebarGroup[] = [
  {
    items: [
      { value: 'docs', label: 'Docs', href: '#docs' },
      { value: 'api', label: 'API', href: '#api' },
    ],
  },
]
const tableRows = [
  { id: 'one', name: 'tokens.css' },
  { id: 'two', name: 'Table.vue' },
]
const tableColumns: TableColumn<(typeof tableRows)[number]>[] = [{ key: 'name', label: 'File' }]

const tone = ref('plain')
const circled = ref('plain')
const radio = ref('plain')
const select = ref('plain')
const scroll = ref('plain')
const combo = ref('plain')
const picked = ref<string[]>(['plain'])
const checked = ref(true)
const on = ref(false)
const pressed = ref(false)
const iconPressed = ref(false)
const text = ref('')
const notes = ref('')
const count = ref(2)
const slide = ref(40)
const day = ref('2026-09-16')
const pickedDay = ref('')
const range = ref<DateRangeValue>({ start: '2026-09-12', end: '2026-09-18' })
const pickedRange = ref<DateRangeValue>({ start: '', end: '' })
const page = ref(3)
const tab = ref('one')
const side = ref('docs')
const openPanel = ref<string[]>(['one'])
const folded = ref(false)
const dialog = ref(false)
const drawer = ref(false)
const confirm = ref(false)
const menu = ref(false)
const menuItemsOpen = ref(false)
const toast = ref(false)
const regionToast = ref(false)
const swap = ref(false)
const files = ref('none')
const chosen = ref('')

const tabs: ChoiceOption[] = [
  { value: 'one', label: 'One' },
  { value: 'two', label: 'Two' },
]
const panels: ChoiceOption[] = [
  { value: 'one', label: 'Details' },
  { value: 'two', label: 'Notes' },
]
</script>

<template>
  <div class="home-demo-grid">
    <HomeDemo
      name="Button"
      :to="to('/components/button/button')"
    >
      <Button>Save</Button>
      <Button disabled> Disabled </Button>
    </HomeDemo>

    <HomeDemo
      name="IconButton"
      :to="to('/components/button/icon-button')"
    >
      <IconButton label="Bookmark">
        <template #icon>
          <BookmarkLinear />
        </template>
      </IconButton>
      <IconButton
        label="Bookmark"
        flavor="bare"
      >
        <template #icon>
          <BookmarkLinear />
        </template>
      </IconButton>
    </HomeDemo>

    <HomeDemo
      name="ToggleButton"
      :to="to('/components/button/toggle-button')"
    >
      <ToggleButton
        v-model="pressed"
        off-text="Pin"
        on-text="Pinned"
      />
      <template #value>{{ pressed ? 'pinned' : 'free' }}</template>
    </HomeDemo>

    <HomeDemo
      name="ToggleIconButton"
      :to="to('/components/button/toggle-icon-button')"
    >
      <ToggleIconButton
        v-model="iconPressed"
        label="Bookmark"
      >
        <template #icon>
          <BookmarkLinear />
        </template>
      </ToggleIconButton>
      <template #value>{{ iconPressed ? 'on' : 'off' }}</template>
    </HomeDemo>

    <HomeDemo
      name="Checkbox"
      :to="to('/components/checkbox/checkbox')"
    >
      <Checkbox
        v-model="checked"
        label="Keep the margin"
      />
      <template #value>{{ checked ? 'kept' : 'dropped' }}</template>
    </HomeDemo>

    <HomeDemo
      name="TextInput"
      :to="to('/components/field/text-input')"
    >
      <TextInput
        v-model="text"
        label="Name"
        placeholder="Type a name"
      />
      <template #value>{{ text || 'empty' }}</template>
    </HomeDemo>

    <HomeDemo
      name="TextArea"
      :to="to('/components/field/text-area')"
    >
      <TextArea
        v-model="notes"
        label="Notes"
        :rows="2"
      />
      <template #value>{{ notes || 'empty' }}</template>
    </HomeDemo>

    <HomeDemo
      name="NumberInput"
      :to="to('/components/field/number-input')"
    >
      <NumberInput
        v-model="count"
        label="Count"
      />
      <template #value>{{ count ?? 'empty' }}</template>
    </HomeDemo>

    <HomeDemo
      name="Slider"
      :to="to('/components/field/slider')"
    >
      <Slider
        v-model="slide"
        label="Volume"
      />
      <template #value>{{ slide }}</template>
    </HomeDemo>

    <HomeDemo
      name="FormField"
      :to="to('/components/field/form-field')"
    >
      <FormField
        label="Email"
        description="Used for the receipt."
      >
        <template #default="{ controlProps }">
          <input
            v-bind="controlProps"
            class="home-demo-input"
            placeholder="Type an email"
          />
        </template>
      </FormField>
    </HomeDemo>

    <HomeDemo
      name="FileUpload"
      :to="to('/components/field/file-upload')"
    >
      <FileUpload
        label="Attachment"
        choose-text="Choose a file"
        clear-label="Remove file"
        @change="files = $event[0]?.name ?? 'none'"
      />
      <template #value>{{ files }}</template>
    </HomeDemo>

    <HomeDemo
      name="Choice"
      :to="to('/components/radio/choice')"
    >
      <Choice
        v-model="tone"
        label="Tone"
        :options="tones"
      />
      <Choice
        v-model="circled"
        flavor="circle"
        label="Tone"
        :options="tones"
      />
      <template #value>{{ tone }} / {{ circled }}</template>
    </HomeDemo>

    <HomeDemo
      name="RadioGroup"
      :to="to('/components/radio/radio-group')"
    >
      <RadioGroup
        v-model="radio"
        label="Tone"
        :options="tones"
      />
      <template #value>{{ radio }}</template>
    </HomeDemo>

    <HomeDemo
      name="Toggle"
      :to="to('/components/toggle/toggle')"
    >
      <p class="home-demo-line">
        Sound
        <Toggle
          v-model="on"
          label="Sound"
          off-label="quiet"
          on-label="aloud"
        />
      </p>
      <template #value>{{ on ? 'aloud' : 'quiet' }}</template>
    </HomeDemo>

    <HomeDemo
      name="WordSwap"
      :to="to('/components/toggle/word-swap')"
    >
      <Button @click="swap = !swap">
        <WordSwap
          :on="swap"
          off-label="Show"
          on-label="Hide"
        />
      </Button>
      <template #value>{{ swap ? 'Hide' : 'Show' }}</template>
    </HomeDemo>

    <HomeDemo
      name="Select"
      :to="to('/components/select/select')"
    >
      <Select
        v-model="select"
        label="Tone"
        :options="tones"
      />
      <template #value>{{ select }}</template>
    </HomeDemo>

    <HomeDemo
      name="Combobox"
      :to="to('/components/select/combobox')"
    >
      <Combobox
        v-model="combo"
        label="Tone"
        placeholder="Type to filter"
        toggle-label="Show tones"
        clear-label="Clear tone"
        empty-label="No tone"
        :options="tones"
      />
      <template #value>{{ combo || 'empty' }}</template>
    </HomeDemo>

    <HomeDemo
      name="Pick"
      :to="to('/components/select/pick')"
    >
      <Pick
        v-model="picked"
        label="Tone"
        :options="tones"
      />
      <template #value>{{ picked.join(', ') || 'none' }}</template>
    </HomeDemo>

    <HomeDemo
      name="ScrollSelect"
      :to="to('/components/select/scroll-select')"
    >
      <ScrollSelect
        v-model="scroll"
        label="Tone"
        :options="tones"
      />
      <template #value>{{ scroll }}</template>
    </HomeDemo>

    <HomeDemo
      name="Calendar"
      :to="to('/components/date/calendar')"
    >
      <Calendar
        v-model="day"
        label="Day"
        locale="en-US"
        initial-date="2026-09-01"
        prev-label="Previous month"
        next-label="Next month"
        today="2026-09-16"
      />
      <template #value>{{ day || 'empty' }}</template>
    </HomeDemo>

    <HomeDemo
      name="DatePicker"
      :to="to('/components/date/date-picker')"
    >
      <DatePicker
        v-model="pickedDay"
        label="Date"
        locale="en-US"
        initial-date="2026-09-01"
        placeholder="Choose a date"
        prev-label="Previous month"
        next-label="Next month"
        clear-label="Clear date"
        close-label="Close calendar"
        today="2026-09-16"
      />
      <template #value>{{ pickedDay || 'empty' }}</template>
    </HomeDemo>

    <HomeDemo
      name="RangeCalendar"
      :to="to('/components/date/range-calendar')"
    >
      <RangeCalendar
        v-model="range"
        label="Range"
        locale="en-US"
        initial-date="2026-09-01"
        prev-label="Previous month"
        next-label="Next month"
        today="2026-09-16"
      />
      <template #value>{{ range.start || 'empty' }} – {{ range.end || 'empty' }}</template>
    </HomeDemo>

    <HomeDemo
      name="DateRangePicker"
      :to="to('/components/date/date-range-picker')"
    >
      <DateRangePicker
        v-model="pickedRange"
        label="Range"
        locale="en-US"
        initial-date="2026-09-01"
        placeholder="Choose a range"
        prev-label="Previous month"
        next-label="Next month"
        clear-label="Clear range"
        today="2026-09-16"
      />
      <template #value
        >{{ pickedRange.start || 'empty' }} – {{ pickedRange.end || 'empty' }}</template
      >
    </HomeDemo>

    <HomeDemo
      name="Dialog"
      :to="to('/components/overlay/dialog')"
    >
      <Dialog
        v-model="dialog"
        title="Rename"
        trigger-label="Open dialog"
        close-label="Close dialog"
      >
        <p>The name stays in this demo.</p>
      </Dialog>
      <template #value>{{ dialog ? 'open' : 'closed' }}</template>
    </HomeDemo>

    <HomeDemo
      name="Drawer"
      :to="to('/components/overlay/drawer')"
    >
      <Drawer
        v-model="drawer"
        title="Details"
        trigger-label="Open drawer"
        close-label="Close drawer"
      >
        <p>A side panel.</p>
      </Drawer>
      <template #value>{{ drawer ? 'open' : 'closed' }}</template>
    </HomeDemo>

    <HomeDemo
      name="AlertDialog"
      :to="to('/components/overlay/alert-dialog')"
    >
      <AlertDialog
        v-model="confirm"
        title="Delete draft"
        description="This demo does not delete anything."
        trigger-label="Delete"
        cancel-label="Cancel"
        confirm-label="Delete"
        tone="danger"
      />
      <template #value>{{ confirm ? 'open' : 'closed' }}</template>
    </HomeDemo>

    <HomeDemo
      name="Popover"
      :to="to('/components/overlay/popover')"
    >
      <Popover
        label="Note"
        close-label="Close note"
        trigger-label="Open note"
      >
        <p>A short note.</p>
      </Popover>
    </HomeDemo>

    <HomeDemo
      name="Tooltip"
      :to="to('/components/overlay/tooltip')"
    >
      <Tooltip text="Saved just now">
        <Button>Hover</Button>
      </Tooltip>
    </HomeDemo>

    <HomeDemo
      name="HoverCard"
      :to="to('/components/overlay/hover-card')"
    >
      <HoverCard
        label="Ada"
        href="#ada"
      >
        Writes notes.
      </HoverCard>
    </HomeDemo>

    <HomeDemo
      name="Menu"
      :to="to('/components/overlay/menu')"
    >
      <Menu
        v-model="menu"
        label="Actions"
        :items="menuItems"
        @select="chosen = $event.label"
      />
      <template #value>{{ chosen || 'none' }}</template>
    </HomeDemo>

    <HomeDemo
      name="MenuItems"
      :to="to('/components/overlay/menu-items')"
    >
      <DropdownMenuRoot v-model:open="menuItemsOpen">
        <DropdownMenuTrigger as-child>
          <Button>Open rows</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          as-child
          :side-offset="4"
        >
          <FloatingWindow kind="list">
            <MenuItems :items="menuItems" />
          </FloatingWindow>
        </DropdownMenuContent>
      </DropdownMenuRoot>
    </HomeDemo>

    <HomeDemo
      name="ContextMenu"
      :to="to('/components/overlay/context-menu')"
    >
      <ContextMenu
        label="Actions"
        :items="menuItems"
      >
        <p class="home-demo-target">Right-click here</p>
      </ContextMenu>
    </HomeDemo>

    <HomeDemo
      name="ContextMenuState"
      :to="to('/components/overlay/context-menu-state')"
    >
      <ContextMenuRoot>
        <ContextMenuState
          v-slot="{ prepare }"
          :disabled="false"
        >
          <ContextMenuTrigger
            as="div"
            class="home-demo-target"
            @contextmenu.capture="prepare"
            @pointerdown.capture="prepare"
          >
            Right-click here
          </ContextMenuTrigger>
          <ContextMenuContent as-child>
            <FloatingWindow kind="list">
              <MenuItems
                kind="context"
                :items="menuItems"
              />
            </FloatingWindow>
          </ContextMenuContent>
        </ContextMenuState>
      </ContextMenuRoot>
    </HomeDemo>

    <HomeDemo
      name="DialogFrame"
      :to="to('/components/overlay/dialog-frame')"
    >
      <DialogRoot>
        <DialogFrame
          title="Frame"
          close-label="Close"
          :render-close="false"
          :style="{
            position: 'static',
            transform: 'none',
            width: '100%',
            maxHeight: 'none',
            zIndex: '0',
          }"
        >
          Panel chrome.
        </DialogFrame>
      </DialogRoot>
    </HomeDemo>

    <HomeDemo
      name="FloatingWindow"
      :to="to('/components/overlay/floating-window')"
    >
      <FloatingWindow kind="panel">A floating panel.</FloatingWindow>
    </HomeDemo>

    <HomeDemo
      name="Collapsible"
      :to="to('/components/disclosure/collapsible')"
    >
      <Collapsible
        v-model="folded"
        label="Details"
      >
        Hidden until opened.
      </Collapsible>
      <template #value>{{ folded ? 'open' : 'closed' }}</template>
    </HomeDemo>

    <HomeDemo
      name="Accordion"
      :to="to('/components/disclosure/accordion')"
    >
      <Accordion
        v-model="openPanel"
        :items="panels"
      >
        <template #default="{ item }">{{ item.label }} stay in the panel.</template>
      </Accordion>
      <template #value>{{ openPanel.join(', ') || 'none' }}</template>
    </HomeDemo>

    <HomeDemo
      name="Tabs"
      :to="to('/components/navigation/tabs')"
    >
      <Tabs
        v-model="tab"
        label="Views"
        :items="tabs"
      >
        <template #default="{ item }">{{ item.label }}</template>
      </Tabs>
      <template #value>{{ tab }}</template>
    </HomeDemo>

    <HomeDemo
      name="Breadcrumb"
      :to="to('/components/navigation/breadcrumb')"
    >
      <Breadcrumb
        label="Path"
        :items="[
          { value: 'docs', label: 'Docs', href: '#docs' },
          { value: 'tokens', label: 'Tokens' },
        ]"
      />
    </HomeDemo>

    <HomeDemo
      name="Pagination"
      :to="to('/components/navigation/pagination')"
    >
      <Pagination
        v-model="page"
        label="Pages"
        :pages="5"
        previous-label="Previous"
        next-label="Next"
        :page-label="n => `Page ${n}`"
      />
      <template #value>{{ page }}</template>
    </HomeDemo>

    <HomeDemo
      name="Sidebar"
      :to="to('/components/navigation/sidebar')"
    >
      <Sidebar
        v-model="side"
        :groups="sidebarGroups"
      />
      <template #value>{{ side }}</template>
    </HomeDemo>

    <HomeDemo
      name="Badge"
      :to="to('/components/display/badge')"
    >
      <Badge>Draft</Badge>
      <Badge tone="accent">Reviewed</Badge>
    </HomeDemo>

    <HomeDemo
      name="Avatar"
      :to="to('/components/display/avatar')"
    >
      <Avatar
        label="Ada"
        fallback="A"
      />
    </HomeDemo>

    <HomeDemo
      name="Card"
      :to="to('/components/display/card')"
    >
      <Card>
        <template #header>Notes</template>
        A short card.
      </Card>
    </HomeDemo>

    <HomeDemo
      name="Separator"
      :to="to('/components/display/separator')"
    >
      <p class="home-demo-line">Above</p>
      <Separator />
      <p class="home-demo-line">Below</p>
    </HomeDemo>

    <HomeDemo
      name="Table"
      :to="to('/components/display/table')"
    >
      <Table
        caption="Files"
        :rows="tableRows"
        :columns="tableColumns"
        :row-key="row => row.id"
      />
    </HomeDemo>

    <HomeDemo
      name="CodeBlock"
      :to="to('/components/code/code-block')"
    >
      <CodeBlock
        code="import { Button } from '@froq/ui'"
        copy-label="Copy"
      />
    </HomeDemo>

    <HomeDemo
      name="Paper"
      :to="to('/components/paper/paper')"
    >
      <Paper class="home-demo-paper">Grain</Paper>
    </HomeDemo>

    <HomeDemo
      name="Alert"
      :to="to('/components/feedback/alert')"
    >
      <Alert title="Draft saved">The note is still local.</Alert>
    </HomeDemo>

    <HomeDemo
      name="Banner"
      :to="to('/components/feedback/banner')"
    >
      <Banner label="Notice">Work in progress.</Banner>
    </HomeDemo>

    <HomeDemo
      name="EmptyState"
      :to="to('/components/feedback/empty-state')"
    >
      <EmptyState
        title="No files"
        description="Drop one here."
      />
    </HomeDemo>

    <HomeDemo
      name="Progress"
      :to="to('/components/feedback/progress')"
    >
      <Progress
        label="Upload"
        :value="40"
      />
      <Progress label="Waiting" />
      <template #value>40</template>
    </HomeDemo>

    <HomeDemo
      name="Spinner"
      :to="to('/components/feedback/spinner')"
    >
      <Spinner label="Loading" />
    </HomeDemo>

    <HomeDemo
      name="Skeleton"
      :to="to('/components/feedback/skeleton')"
    >
      <Skeleton
        width="8rem"
        height="0.75rem"
      />
      <Skeleton shape="circle" />
    </HomeDemo>

    <HomeDemo
      name="Toast"
      :to="to('/components/feedback/toast')"
    >
      <ToastRegion
        label="Notice"
        viewport-label="Notices"
      >
        <Button @click="toast = true">Show</Button>
        <Toast
          v-model="toast"
          title="Saved"
          close-label="Dismiss"
        />
      </ToastRegion>
      <template #value>{{ toast ? 'open' : 'closed' }}</template>
    </HomeDemo>

    <HomeDemo
      name="ToastRegion"
      :to="to('/components/feedback/toast-region')"
    >
      <ToastRegion
        label="Region"
        viewport-label="Region notices"
        position="bottom-start"
      >
        <Button @click="regionToast = true">Show</Button>
        <Toast
          v-model="regionToast"
          title="From the region"
          close-label="Dismiss"
        />
      </ToastRegion>
    </HomeDemo>

    <HomeDemo
      name="UiDevtools"
      :to="to('/components/devtools/ui-devtools')"
    >
      <p class="home-demo-line">The page already mounts it.</p>
    </HomeDemo>

    <HomeDemo
      name="Prose"
      :to="to('/components/prose/prose')"
    >
      <Prose>
        <ProseP>
          A line with <ProseA href="#note">a link</ProseA>, <ProseEm>emphasis</ProseEm>,
          <ProseStrong>weight</ProseStrong>, <ProseCode>code</ProseCode>, and
          <ProseKbd>Esc</ProseKbd>.
        </ProseP>
        <ProseBlockquote>A quoted line.</ProseBlockquote>
      </Prose>
    </HomeDemo>

    <HomeDemo
      name="ProseP"
      :to="to('/components/prose/prose-p')"
    >
      <Prose><ProseP>A paragraph.</ProseP></Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseA"
      :to="to('/components/prose/prose-a')"
    >
      <Prose
        ><ProseP><ProseA href="#note">A link</ProseA></ProseP></Prose
      >
    </HomeDemo>
    <HomeDemo
      name="ProseEm"
      :to="to('/components/prose/prose-em')"
    >
      <Prose
        ><ProseP><ProseEm>Emphasis</ProseEm></ProseP></Prose
      >
    </HomeDemo>
    <HomeDemo
      name="ProseStrong"
      :to="to('/components/prose/prose-strong')"
    >
      <Prose
        ><ProseP><ProseStrong>Weight</ProseStrong></ProseP></Prose
      >
    </HomeDemo>
    <HomeDemo
      name="ProseCode"
      :to="to('/components/prose/prose-code')"
    >
      <Prose
        ><ProseP><ProseCode>code</ProseCode></ProseP></Prose
      >
    </HomeDemo>
    <HomeDemo
      name="ProseKbd"
      :to="to('/components/prose/prose-kbd')"
    >
      <Prose
        ><ProseP><ProseKbd>Esc</ProseKbd></ProseP></Prose
      >
    </HomeDemo>
    <HomeDemo
      name="ProseH1"
      :to="to('/components/prose/prose-h1')"
    >
      <Prose><ProseH1>Heading</ProseH1></Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseH2"
      :to="to('/components/prose/prose-h2')"
    >
      <Prose><ProseH2>Heading</ProseH2></Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseH3"
      :to="to('/components/prose/prose-h3')"
    >
      <Prose><ProseH3>Heading</ProseH3></Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseH4"
      :to="to('/components/prose/prose-h4')"
    >
      <Prose><ProseH4>Heading</ProseH4></Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseH5"
      :to="to('/components/prose/prose-h5')"
    >
      <Prose><ProseH5>Heading</ProseH5></Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseH6"
      :to="to('/components/prose/prose-h6')"
    >
      <Prose><ProseH6>Heading</ProseH6></Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseBlockquote"
      :to="to('/components/prose/prose-blockquote')"
    >
      <Prose><ProseBlockquote>A quoted line.</ProseBlockquote></Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseHr"
      :to="to('/components/prose/prose-hr')"
    >
      <Prose><ProseHr /></Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseUl"
      :to="to('/components/prose/prose-ul')"
    >
      <Prose>
        <ProseUl>
          <ProseLi>One</ProseLi>
          <ProseLi>Two</ProseLi>
        </ProseUl>
      </Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseOl"
      :to="to('/components/prose/prose-ol')"
    >
      <Prose>
        <ProseOl>
          <ProseLi>One</ProseLi>
          <ProseLi>Two</ProseLi>
        </ProseOl>
      </Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseLi"
      :to="to('/components/prose/prose-li')"
    >
      <Prose>
        <ProseUl><ProseLi>An item</ProseLi></ProseUl>
      </Prose>
    </HomeDemo>
    <HomeDemo
      name="ProsePre"
      :to="to('/components/prose/prose-pre')"
    >
      <Prose>
        <ProsePre
          code="const n = 1"
          language="ts"
        />
      </Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseImg"
      :to="to('/components/prose/prose-img')"
    >
      <Prose>
        <ProseImg
          src="/froq-signature.png"
          alt="froQ"
        />
      </Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseTable"
      :to="to('/components/prose/prose-table')"
    >
      <Prose>
        <ProseTable>
          <ProseThead>
            <ProseTr><ProseTh>Name</ProseTh></ProseTr>
          </ProseThead>
          <ProseTbody>
            <ProseTr><ProseTd>tokens.css</ProseTd></ProseTr>
          </ProseTbody>
        </ProseTable>
      </Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseThead"
      :to="to('/components/prose/prose-thead')"
    >
      <Prose>
        <ProseTable>
          <ProseThead
            ><ProseTr><ProseTh>Name</ProseTh></ProseTr></ProseThead
          >
        </ProseTable>
      </Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseTbody"
      :to="to('/components/prose/prose-tbody')"
    >
      <Prose>
        <ProseTable>
          <ProseTbody
            ><ProseTr><ProseTd>tokens.css</ProseTd></ProseTr></ProseTbody
          >
        </ProseTable>
      </Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseTr"
      :to="to('/components/prose/prose-tr')"
    >
      <Prose>
        <ProseTable>
          <ProseTbody
            ><ProseTr><ProseTd>One row</ProseTd></ProseTr></ProseTbody
          >
        </ProseTable>
      </Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseTh"
      :to="to('/components/prose/prose-th')"
    >
      <Prose>
        <ProseTable>
          <ProseThead
            ><ProseTr><ProseTh>Name</ProseTh></ProseTr></ProseThead
          >
        </ProseTable>
      </Prose>
    </HomeDemo>
    <HomeDemo
      name="ProseTd"
      :to="to('/components/prose/prose-td')"
    >
      <Prose>
        <ProseTable>
          <ProseTbody
            ><ProseTr><ProseTd>tokens.css</ProseTd></ProseTr></ProseTbody
          >
        </ProseTable>
      </Prose>
    </HomeDemo>
  </div>
</template>

<style scoped>
.home-demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(16rem, 22rem));
  gap: 16px;
  justify-content: start;
  margin-top: 28px;
}

.home-demo-line,
.home-demo-target {
  margin: 0;
  font-size: 14px;
}

.home-demo-target {
  padding: 10px 12px;
  border: 1px solid var(--ui-line);
}

.home-demo-input {
  width: 100%;
  padding: 0 0 4px;
  border: 0;
  border-bottom: 1px solid var(--ui-line);
  background: none;
  color: var(--ui-fg);
  font: inherit;
}

.home-demo-paper {
  display: grid;
  place-items: center;
  width: 100%;
  min-height: 4.5rem;
  border: 1px solid var(--ui-line);
}

.home-demo-grid :deep(.ui-calendar),
.home-demo-grid :deep(.ui-range-calendar),
.home-demo-grid :deep(.ui-table),
.home-demo-grid :deep(.ui-code-block),
.home-demo-grid :deep(.ui-prose),
.home-demo-grid :deep(.ui-sidebar),
.home-demo-grid :deep(.ui-banner),
.home-demo-grid :deep(.ui-alert),
.home-demo-grid :deep(.ui-card),
.home-demo-grid :deep(.ui-empty-state),
.home-demo-grid :deep(.ui-file-upload),
.home-demo-grid :deep(.ui-slider),
.home-demo-grid :deep(.ui-progress) {
  width: 100%;
}
</style>
