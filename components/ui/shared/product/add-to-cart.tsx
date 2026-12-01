'use client';

import { Cart, CartItem } from "@/types";
import { addItemToCart, removeItemFromCart } from "@/lib/Actions/cart.actions";
import { useRouter } from "next/navigation";
import { Button } from "../../button";
import { toast } from "@/components/ui/toast";
import { Plus, Minus, Loader } from "lucide-react";
import { useTransition } from "react";

const AddToCart = ({ cart, item }: { cart?: Cart; item: CartItem }) => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const handleAddToCart = async () => {
        startTransition(async () => {
            const res = await addItemToCart(item);

            if (!res.success) {
                toast.add({
                    type: "error",
                    description: res.message,
                });
                return;
            }

            toast.add({
                type: "success",
                description: `${item.name} added to cart`,
                actionProps: {
                    children: "Go to cart",
                    className: "bg-primary text-white hover:bg-gray-800",
                    onClick: () => router.push("/cart"),
                },
            });
        });
    }

    const handleRemoveFromCart = async () => {
        startTransition(async () => {
            const res = await removeItemFromCart(item.productId);
            toast.add({
                type: res.success ? "success" : "error",
                description: res.message,
            });
        });
    };

    const existingItem =
        cart?.items.find((cartItem) => cartItem.productId === item.productId);

    return existingItem ? (
        <div className="flex items-center justify-center">
            <Button
                type="button"
                variant="outline"
                disabled={isPending}
                onClick={handleRemoveFromCart}
            >
                {isPending ? <Loader className="animate-spin" /> : <Minus />}
            </Button>
            <span className="px-3">{existingItem.qty}</span>
            <Button
                type="button"
                variant="outline"
                disabled={isPending}
                onClick={handleAddToCart}
            >
                {isPending ? <Loader className="animate-spin" /> : <Plus />}
            </Button>
        </div>
    ) : (
        <Button
            className="w-full"
            type="button"
            disabled={isPending}
            onClick={handleAddToCart}
        >
            {isPending ? <Loader className="animate-spin" /> : <Plus />}
            Add to CART
        </Button>
    );
};

export default AddToCart;

