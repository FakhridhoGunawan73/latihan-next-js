export default function ProductGrid({ children }) {

    return (
        <main className="p-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">{children}</div>
        </main>
    );
}