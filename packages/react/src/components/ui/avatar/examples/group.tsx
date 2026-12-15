import { Avatar, IconPlus, Ripple } from '@yaniverse/react/components'

const params = '?w=192&h=192&fit=crop'
const users = [
  { id: 'jane', label: 'Jane', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb' },
  { id: 'john', label: 'John', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d' },
  { id: 'alex', label: 'Alex', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330' },
  { id: 'tom', label: 'Tom', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e' },
  { id: 'sophia', label: 'Sophia', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80' },
] as const

export default function Example() {
  return (
    <div className="flex flex-col gap-6">
      <Avatar.Group>
        {users.map((user) => (
          <Avatar key={user.id} src={`${user.img}${params}`} fallback={user.label} />
        ))}
        <Avatar>
          <Avatar.Fallback onClick={() => alert()}>
            <IconPlus />
            <Ripple />
          </Avatar.Fallback>
        </Avatar>
      </Avatar.Group>
    </div>
  )
}
