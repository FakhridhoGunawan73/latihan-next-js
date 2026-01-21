export default function ProductCard({ product }) {

    return (
        <div className="border rounded-lg p-4 hover:shadow-lg transition">

            <img
                src={product.images[0]}
                alt={product.title}
                className="w-full h-48 object-cover rounded"
            />

            <h2 className="font-bold mt-2">{product.title}</h2>
            <p className="text-gray-500">{product.category.name}</p>
            <p className="text-blue-500">${product.price}</p>
            <p className="text-blue-500">{product.description}</p>
        </div>

    );
}
