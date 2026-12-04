import ServicesSidebar from "./_components/ServiceSideBar";
import Counter from "../components/Counter";

export default function layout({children}) {

    return (
        <div className="mx-auto flex flex-col max-w-5xl md:flex-row gap-6 p-4 md:p-8">
            <ServicesSidebar />
            <div className="flex-1 p-5">
                <Counter label="شمارنده Layout" variant="layout"/>
                {children}
            </div>
        </div>
    )
}