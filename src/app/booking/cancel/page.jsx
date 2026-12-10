export default async function BookingCancelPage({ searchParams }) {
    const params = await searchParams;

    return (
        <main className="min-h-screen bg-[#fbf9f6] px-5 pt-32">
        <div className="mx-auto max-w-lg rounded-2xl border bg-white p-8 text-center">
            <h1 className="text-2xl font-bold text-[#201f19]">
            Payment Not Completed
            </h1>

            <p className="mt-3 text-[#777168]">
            Your payment was not completed.
            Please contact our team for assistance.
            </p>

            <p className="mt-5 text-sm font-semibold">
            Booking ID: {params.bookingId || "-"}
            </p>
        </div>
        </main>
    );
}