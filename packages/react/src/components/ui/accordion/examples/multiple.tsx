import type { AccordionProps } from '@yaniverse/react/components'
import { Accordion } from '@yaniverse/react/components'

const items = [
  { value: 'a', title: '第一节标题', content: '第一节正文内容' },
  { value: 'b', title: '第二节标题', content: '第二节正文内容' },
]

export default function Example(props: AccordionProps) {
  return (
    <>
      <Accordion {...props} defaultValue={['a']} className="w-96">
        {items.map((item) => (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.ItemTrigger>
              {item.title}
              <Accordion.ItemIndicator>▾</Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent className="px-3 pb-3">{item.content}</Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion>
      <Accordion {...props} defaultValue={['a']} multiple className="w-96">
        {items.map((item) => (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.ItemTrigger>
              {item.title}
              <Accordion.ItemIndicator>▾</Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent className="px-3 pb-3">{item.content}</Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion>
      <Accordion {...props} defaultValue={['a']} collapsible className="w-96">
        {items.map((item) => (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.ItemTrigger>
              {item.title}
              <Accordion.ItemIndicator>▾</Accordion.ItemIndicator>
            </Accordion.ItemTrigger>
            <Accordion.ItemContent className="px-3 pb-3">{item.content}</Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion>
    </>
  )
}
