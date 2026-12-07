import NavbarClient from "@/app/components/navbar-client";
import {NavbarAuthSection} from "@/app/navbar-auth-section";

export default function Navbar() {


    return (
        <NavbarClient>
            <NavbarAuthSection />
        </NavbarClient>
    );
}