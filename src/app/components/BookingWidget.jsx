"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { FaChevronDown } from "react-icons/fa";

function formatPrice(amount, currency = "IDR") {
	return new Intl.NumberFormat("id-ID", {
		style: "currency",
		currency,
		maximumFractionDigits: 0,
	}).format(amount);
}

export default function BookingWidget({ product, pricing }) {
	const router = useRouter();

	const options = pricing?.options || [];
	const currency = pricing?.currency || "IDR";

	const [selectedDate, setSelectedDate] = useState("");
	const [selectedOptionId, setSelectedOptionId] = useState(
		options[0]?.id || ""
	);
	const [selectedPax, setSelectedPax] = useState("");

	const selectedOption = options.find(
		(option) => option.id === selectedOptionId
	);

	const availablePrices = selectedOption?.prices || [];

	const selectedPrice = availablePrices.find(
		(item) => item.pax === Number(selectedPax)
	);

	const totalPrice = selectedPrice?.price ?? null;

	const pricePerPax =
		totalPrice !== null && Number(selectedPax) > 0
		? totalPrice / Number(selectedPax)
		: null;

	const today = new Date().toLocaleDateString("en-CA");

	const paxOptions = useMemo(() => {
		return [...availablePrices]
		.filter(
			(item) =>
			Number.isInteger(item.pax) &&
			item.pax > 0 &&
			typeof item.price === "number" &&
			Number.isFinite(item.price) &&
			item.price >= 0
		)
		.sort((a, b) => a.pax - b.pax);
	}, [availablePrices]);

	const canContinue =
		Boolean(selectedDate) &&
		Boolean(selectedOption) &&
		Boolean(selectedPax) &&
		totalPrice !== null &&
		totalPrice > 0;

	function handleOptionChange(optionId) {
		setSelectedOptionId(optionId);
		setSelectedPax("");
	}

	function handleBooking(method) {
		if (!canContinue) return;

		const params = new URLSearchParams({
			product: product.slug,
			date: selectedDate,
			option: selectedOption.id,
			pax: String(selectedPax),
			method,
		});

		router.push(`/booking?${params.toString()}`);
	}

	return (
		<div className="mt-7 rounded-2xl border border-[#eae6e0] bg-white p-5 shadow-sm lg:sticky lg:top-28">
		<div className="mb-5">
			<h2 className="text-xl font-bold text-[#201f19]">
			Check Availability
			</h2>
			<p className="mt-1 text-sm text-[#777168]">
			Select your tour details to see the total price.
			</p>
		</div>

		{options.length === 0 ? (
			<div className="rounded-xl bg-[#f7f5f0] p-4">
			<p className="font-semibold text-[#201f19]">
				Pricing is being updated
			</p>
			<p className="mt-1 text-sm text-[#777168]">
				Please contact our team for the latest package options and prices.
			</p>
			</div>
		) : (
			<div className="space-y-5">
			{/* Tour Date */}
			<div>
				<label
				htmlFor="tour-date"
				className="mb-2.5 block text-sm font-semibold text-[#201f19]"
				>
				Tour Date
				</label>

				<input
				id="tour-date"
				type="date"
				min={today}
				value={selectedDate}
				onChange={(event) => setSelectedDate(event.target.value)}
				className="w-full rounded-xl border border-[#e5e1da] bg-white px-4 py-3 text-sm text-[#201f19] outline-none focus:border-[#34734c]"
				/>
			</div>

			{/* Package Option */}
			
			<div>
				<label
					htmlFor="package-option"
					className="mb-2.5 block text-sm font-semibold text-[#201f19]"
				>
					Package Option
				</label>

				<div className="relative">
					<select
					id="package-option"
					value={selectedOptionId}
					onChange={(event) =>
						handleOptionChange(event.target.value)
					}
					className="w-full h-[50px] appearance-none rounded-xl border border-[#e5e1da] bg-white pl-5 pr-12 text-sm text-[#201f19] outline-none focus:border-[#34734c] cursor-pointer"
					>
					{options.map((option) => (
						<option key={option.id} value={option.id}>
						{option.name}
						</option>
					))}
					</select>

					<FaChevronDown
					className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-xs text-[#514940]"
					/>
				</div>
			</div>


			{/* Number of Travelers */}
			<div>
				<label
					htmlFor="traveler-pax"
					className="mb-2.5 block text-sm font-semibold text-[#201f19]"
				>
					Number of Travelers
				</label>

				<div className="relative">
					<select
					id="traveler-pax"
					value={selectedPax}
					onChange={(event) => setSelectedPax(event.target.value)}
					className="w-full h-[50px] appearance-none rounded-xl border border-[#e5e1da] bg-white pl-5 pr-12 text-sm text-[#201f19] outline-none focus:border-[#34734c] cursor-pointer"
					>
					<option value="">
						Select number of travelers
					</option>

					{paxOptions.map((item) => (
						<option key={item.pax} value={item.pax}>
						{item.pax} {item.pax === 1 ? "Person" : "People"}
						</option>
					))}
					</select>

					<FaChevronDown
					className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-xs text-[#514940]"
					/>
				</div>
			</div>

			
			{/* Price Summary */}
			<div className="rounded-xl bg-[#f7f9f5] p-4">
				<div className="flex items-center justify-between gap-3">
					<span className="text-sm text-[#625e55]">
					Price per Pax
					</span>

					<strong className="text-sm text-[#201f19]">
					{formatPrice(pricePerPax ?? 0, currency)}
					</strong>
				</div>

				<div className="mt-3 flex items-center justify-between gap-3 border-t border-[#e4e9df] pt-3">
					<span className="font-semibold text-[#201f19]">
					Total Price
					</span>

					<strong className="text-xl font-extrabold text-[#34734c]">
					{formatPrice(totalPrice ?? 0, currency)}
					</strong>
				</div>

				<p className="mt-2 text-xs text-[#777168]">
					Price per pax is the average price calculated from the total.
				</p>
			</div>


			{/* Payment Buttons */}
			<div className="space-y-3">
				<button
				type="button"
				disabled={!canContinue}
				onClick={() => handleBooking("xendit")}
				className="w-full rounded-full bg-[#34734c] px-5 py-4 font-semibold text-white transition hover:bg-[#285c3c] disabled:cursor-not-allowed disabled:opacity-40"
				>
				Online Payment
				</button>

				<button
				type="button"
				disabled={!canContinue}
				onClick={() => handleBooking("pay_on_spot")}
				className="w-full rounded-full border border-[#34734c] px-5 py-4 font-semibold text-[#34734c] transition hover:bg-[#e8efe6] disabled:cursor-not-allowed disabled:opacity-40"
				>
				Pay on the Spot
				</button>
			</div>
			</div>
		)}
		</div>
	);
}
