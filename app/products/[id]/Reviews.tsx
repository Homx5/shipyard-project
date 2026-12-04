// app/products/[id]/Reviews.tsx
export default function Reviews({ productId }: { productId: string }) {
    const sampleReviews = [
        { author: "Alex M.", rating: 5, text: "Great build quality and fast shipping." },
        { author: "Priya K.", rating: 4, text: "Worth the price—use it every single day." },
        { author: "Jordan R.", rating: 5, text: "Exceeded expectations right out of the box." },
    ];

    return (
        <section style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid #2a2a2a" }}>
            <h3>Customer Reviews ({productId})</h3>
            <ul style={{ listStyle: "none", marginTop: "1rem", display: "grid", gap: "1rem" }}>
                {sampleReviews.map((review, index) => (
                    <li key={index} style={{ padding: "1rem", borderRadius: "8px", background: "rgba(255,255,255,0.04)" }}>
                        <strong>{review.author}</strong> — {"★".repeat(review.rating)}
                        <p style={{ marginTop: "0.4rem", opacity: 0.85 }}>{review.text}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}