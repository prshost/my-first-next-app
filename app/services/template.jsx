import Counter from "../components/Counter";

export default function template({children}) {

    return (
        <div className="page-enter">
            <Counter label="شمارنده Template" variant="template" />
            {children}
        </div>
    )
}