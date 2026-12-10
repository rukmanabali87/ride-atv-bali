export default async function BookingSuccessPage({ searchParams }) {
    const params = await searchParams;

    return (
        <main className="min-h-screen bg-[#fbf9f6] px-5 pt-32">
        <div className="mx-auto max-w-lg rounded-2xl border bg-white p-8 text-center">
            <h1 className="text-2xl font-bold text-[#34734c]">
            Thank You!
            </h1>

            <p className="mt-3 text-[#777168]">
            You have returned from the payment page.
            We are checking your payment status.
            </p>

            <p className="mt-5 text-sm font-semibold">
            Booking ID: {params.bookingId || "-"}
            </p>

            <p className="mt-4 text-xs text-[#8a857c]">
            Your booking will only be confirmed after payment verification.
            </p>
        </div>
        </main>
    );
}