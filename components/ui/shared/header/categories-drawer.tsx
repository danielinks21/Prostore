import Link from 'next/link';
import { MenuIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { getAllCategories } from '@/lib/Actions/product.action';

const CategoriesDrawer = async () => {
  const categories = await getAllCategories();

  return (
    <Drawer swipeDirection='right'>
      <DrawerTrigger
        render={<Button variant='outline' size='icon-sm' />}
      >
        <MenuIcon />
        <span className='sr-only'>Open categories</span>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Select a category</DrawerTitle>
          <div className='mt-4 space-y-1'>
            {categories.map((item) => (
              <DrawerClose
                key={item.category}
                render={<Button variant='ghost' className='w-full justify-start' />}
              >
                <Link href={`/search?category=${encodeURIComponent(item.category)}`}>
                  {item.category} ({item._count._all})
                </Link>
              </DrawerClose>
            ))}
          </div>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  );
};

export default CategoriesDrawer;
