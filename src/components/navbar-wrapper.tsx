import { getUserFromSupabase } from "@/DB-Access/userData";
import Navbar from "./navbar";
import CartNav from "./cart-nav";
import { ScrollProgress } from "./scroll-progress";

export const NavbarWrapper = async () => {
    const user = await getUserFromSupabase();

    return (
        <>
            <ScrollProgress />
            <Navbar user={user} />
            <CartNav />
        </>
    )
}