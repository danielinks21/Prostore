import Link from 'next/link';
import { Metadata } from 'next';
import DeleteDialog from '@/components/shared/delete-dialog';
import Pagination from '@/components/shared/pagination';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getAllUsers, deleteUser } from '@/lib/Actions/user.actions';
import { requireAdmin } from '@/lib/auth-guard';
import { formatId } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Admin Users',
};

const AdminUsersPage = async (props: {
  searchParams: Promise<{ page?: string; query?: string }>;
}) => {
  await requireAdmin();
  const { page = '1', query: searchText = '' } = await props.searchParams;
  const currentPage = Number(page) || 1;

  const users = await getAllUsers({
    page: currentPage,
    query: searchText,
  });

  return (
    <div className='space-y-4'>
      <div className='flex items-center gap-3'>
        <h1 className='h2-bold'>Users</h1>
        {searchText && (
          <div>
            Filtered by <i>&quot;{searchText}&quot;</i>{' '}
            <Button nativeButton={false} variant='outline' size='sm' render={<Link href='/admin/users' />}>
              Remove Filter
            </Button>
          </div>
        )}
      </div>
      <div className='overflow-x-auto'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>NAME</TableHead>
              <TableHead>EMAIL</TableHead>
              <TableHead>ROLE</TableHead>
              <TableHead>ACTIONS</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.data.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{formatId(user.id)}</TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>
                  <div className='flex gap-1'>
                    <Button nativeButton={false} variant='outline' size='sm' render={<Link href={`/admin/users/${user.id}`} />}>
                      Edit
                    </Button>
                    <DeleteDialog id={user.id} action={deleteUser} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {users.totalPages > 1 && (
          <Pagination
            page={currentPage}
            totalPages={users.totalPages}
          />
        )}
      </div>
    </div>
  );
};

export default AdminUsersPage;
