import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getUserById } from '@/lib/Actions/user.actions';
import { requireAdmin } from '@/lib/auth-guard';
import UpdateUserForm from './update-user-form';

export const metadata: Metadata = {
  title: 'Update user',
};

const UpdateUserPage = async (props: {
  params: Promise<{ id: string }>;
}) => {
  await requireAdmin();
  const { id } = await props.params;

  let user;
  try {
    user = await getUserById(id);
  } catch {
    return notFound();
  }

  return (
    <div className='space-y-8 max-w-lg mx-auto'>
      <h1 className='h2-bold'>Update User</h1>
      <UpdateUserForm
        user={{
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        }}
      />
    </div>
  );
};

export default UpdateUserPage;
