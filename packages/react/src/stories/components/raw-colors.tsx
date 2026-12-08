import type { OklchTuple, ScaleName } from '@yaniverse/design/colors'
import { SCALE_NAMES, toOklchString } from '@yaniverse/design/colors'
import {
  amberLight,
  blueLight,
  bronzeLight,
  brownLight,
  crimsonLight,
  cyanLight,
  goldLight,
  grassLight,
  grayLight,
  greenLight,
  indigoLight,
  irisLight,
  jadeLight,
  limeLight,
  mauveLight,
  mintLight,
  oliveLight,
  orangeLight,
  pinkLight,
  plumLight,
  purpleLight,
  redLight,
  rubyLight,
  sageLight,
  sandLight,
  skyLight,
  slateLight,
  tealLight,
  tomatoLight,
  violetLight,
  yellowLight,
} from '@yaniverse/design/colors/scales'
import { capitalize } from '@yaniverse/toolkit/string'

const SPAN_CLASSES = ['col-span-2', 'col-span-3', 'col-span-3', 'col-span-2', 'col-span-2'] as const
const PALETTE_STEPS = 12

const LIGHT_SCALES = {
  gray: grayLight,
  mauve: mauveLight,
  slate: slateLight,
  sage: sageLight,
  olive: oliveLight,
  sand: sandLight,
  amber: amberLight,
  blue: blueLight,
  bronze: bronzeLight,
  brown: brownLight,
  crimson: crimsonLight,
  cyan: cyanLight,
  gold: goldLight,
  grass: grassLight,
  green: greenLight,
  indigo: indigoLight,
  iris: irisLight,
  jade: jadeLight,
  lime: limeLight,
  mint: mintLight,
  orange: orangeLight,
  pink: pinkLight,
  plum: plumLight,
  purple: purpleLight,
  red: redLight,
  ruby: rubyLight,
  sky: skyLight,
  teal: tealLight,
  tomato: tomatoLight,
  violet: violetLight,
  yellow: yellowLight,
} as const satisfies Record<ScaleName, readonly OklchTuple[]>

function GroupHeader({ groups }: { groups: string[] }) {
  return (
    <>
      <div />
      {groups.map((group, index) => (
        <div key={group} className={`h-7 text-center ${SPAN_CLASSES[index]}`}>
          {group}
        </div>
      ))}
    </>
  )
}

function GroupSeparator({ groups }: { groups: string[] }) {
  return (
    <>
      <div />
      {groups.map((_, index) => (
        <div
          key={index}
          className={`box-border block h-px bg-linear-to-r from-transparent from-5% via-ink-dim to-transparent to-95% text-center ${SPAN_CLASSES[index]}`}
        />
      ))}
    </>
  )
}

function StepNumbers() {
  return (
    <>
      <div />
      {Array.from({ length: PALETTE_STEPS }, (_, i) => i + 1).map((step) => (
        <div key={step} className="flex h-7 items-center justify-center text-xs text-ink-dim">
          {step}
        </div>
      ))}
    </>
  )
}

function _SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="col-span-13 mt-4 h-7 text-center">{children}</div>
      <div className="col-span-13 mb-4 box-border block h-px bg-linear-to-r from-transparent from-20% via-ink-dim to-transparent to-80% text-center" />
    </>
  )
}

function SolidSwatchRow({ palette }: { palette: ScaleName }) {
  const colors = LIGHT_SCALES[palette].map(toOklchString)
  return (
    <>
      <div className="col-span-1 flex items-center justify-start">{capitalize(palette)}</div>
      <div className="col-span-12 grid h-9 grid-cols-12 gap-1">
        {colors.map((color, index) => (
          <div
            key={index}
            title={color}
            className="h-full w-full rounded border-2 border-transparent bg-clip-padding -outline-offset-2 hover:outline-2"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </>
  )
}

export function RawColors() {
  const groups = ['背景', '交互式组件', '边框与分隔符', '实色', '文本']

  return (
    <div className="grid grid-cols-13 gap-1 text-sm">
      <GroupHeader groups={groups} />
      <GroupSeparator groups={groups} />
      <StepNumbers />

      {SCALE_NAMES.map((palette) => (
        <SolidSwatchRow key={palette} palette={palette} />
      ))}
    </div>
  )
}
