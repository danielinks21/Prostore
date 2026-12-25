import Link from "next/link";
import {auth} from "@/auth";
import { signOutUser } from "@/lib/Actions/user.actions";
import { Button, buttonVariants } from "@/components/ui/button"
import { DropdownMenu,DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuLabel } from "@/components/ui/dropdown-menu";
import { UserIcon } from "lucide-react";
const Userbutton = async() => {
    const session = await  auth();

    if(!session) {
        return (
                <Link href='/sign-in' className={buttonVariants()}>
                <UserIcon/> sign in
                </Link>
        )
    }

    const firstInitial = session.user?.name?.charAt(0).toUpperCase() ?? 'U';

    return <div className="flex gap-2 items-center">
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant='ghost' className='relative w-8 h-8 rounded-full ml-2 items-center justify-center bg-gray-200'>
                    {firstInitial}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className= 'w-56' align="end">
                <DropdownMenuGroup>
                    <DropdownMenuLabel className='font-normal'>
                        <div className="flex flex-col space-y-1">
                            <div className="text-sm font-medium leading-none">
                                {session.user?.name}
                            </div>
                            <div className="text-sm font-muted-foreground leading-none">
                                {session.user?.email}
                            </div>
                        </div>
                    </DropdownMenuLabel>
                </DropdownMenuGroup>

<DropdownMenuItem>
    <Link className="w-full" href="/user/profile">
        User Profile
    </Link>
</DropdownMenuItem>
<DropdownMenuItem>
    <Link className="w-full" href="/user/orders">
        Order History
    </Link>
</DropdownMenuItem>
{session.user.role === 'admin' && (
<DropdownMenuItem>
    <Link className="w-full" href="/admin/overview">
        Admin
    </Link>
</DropdownMenuItem>
)}

<DropdownMenuItem>
    <form action = {signOutUser} className="w-full">
        <Button type='submit' className = 'w-full py-4 px-2 h-4 justify-start' variant = 'ghost'>
            Sign Out
        </Button>
    </form>
</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    </div>

     
};
 
export default Userbutton;