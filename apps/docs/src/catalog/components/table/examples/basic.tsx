import { Table } from '@yaniverse/react/components'

interface User {
  id: string
  name: string
  avatar: string
  email: string
  role: 'Admin' | 'Editor' | 'Viewer'
  status: 'Active' | 'Disabled' | 'Pending'
  department: string
  joinDate: string
  salary: number
}

export const mockUsers = [
  {
    id: 'u-001',
    name: 'Alice Johnson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    email: 'alice.johnson@example.com',
    role: 'Admin',
    status: 'Active',
    department: 'Engineering',
    joinDate: '2023-03-15',
    salary: 95000,
  },
  {
    id: 'u-002',
    name: 'Bob Smith',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    email: 'bob.smith@example.com',
    role: 'Editor',
    status: 'Active',
    department: 'Content',
    joinDate: '2023-06-01',
    salary: 72000,
  },
  {
    id: 'u-003',
    name: 'Carol Williams',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carol',
    email: 'carol.williams@example.com',
    role: 'Viewer',
    status: 'Pending',
    department: 'Marketing',
    joinDate: '2024-01-10',
    salary: 58000,
  },
  {
    id: 'u-004',
    name: 'David Brown',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    email: 'david.brown@example.com',
    role: 'Editor',
    status: 'Disabled',
    department: 'Content',
    joinDate: '2022-11-20',
    salary: 68000,
  },
  {
    id: 'u-005',
    name: 'Emma Davis',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma',
    email: 'emma.davis@example.com',
    role: 'Admin',
    status: 'Active',
    department: 'Engineering',
    joinDate: '2021-08-05',
    salary: 105000,
  },
  {
    id: 'u-006',
    name: 'Frank Miller',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Frank',
    email: 'frank.miller@example.com',
    role: 'Viewer',
    status: 'Active',
    department: 'Sales',
    joinDate: '2024-03-22',
    salary: 62000,
  },
  {
    id: 'u-007',
    name: 'Grace Wilson',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Grace',
    email: 'grace.wilson@example.com',
    role: 'Editor',
    status: 'Pending',
    department: 'Design',
    joinDate: '2023-09-18',
    salary: 70000,
  },
  {
    id: 'u-008',
    name: 'Henry Taylor',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Henry',
    email: 'henry.taylor@example.com',
    role: 'Admin',
    status: 'Disabled',
    department: 'Product',
    joinDate: '2022-05-30',
    salary: 98000,
  },
] as const satisfies User[]

const columns = [
  { key: 'id', title: 'ID' },
  { key: 'name', title: 'Name' },
  { key: 'role', title: 'Role' },
  { key: 'status', title: 'Status' },
  { key: 'joinDate', title: 'Join Date' },
] as const satisfies { key: keyof User; title: string }[]

export function Basic() {
  return (
    <Table>
      <Table.Content>
        <Table.Header>
          <Table.Row>
            {columns.map((column) => (
              <Table.ColumnHeader key={column.key}>
                <Table.ColumnHeaderContent>{column.title}</Table.ColumnHeaderContent>
              </Table.ColumnHeader>
            ))}
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {mockUsers.map((user) => (
            <Table.Row key={user.id}>
              <Table.Cell>{user.id}</Table.Cell>
              <Table.Cell>{user.name}</Table.Cell>
              <Table.Cell>{user.role}</Table.Cell>
              <Table.Cell>{user.status}</Table.Cell>
              <Table.Cell>{user.joinDate}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Content>
    </Table>
  )
}

export default Basic
