
const alasanAdventurePricing = {
    currency: "IDR",

    options: [
        {
            id: "single",
            name: "Single ATV",

            prices: [
                { pax: 1, price: 500000 },
                { pax: 2, price: 950000 },
                { pax: 3, price: 1350000 },
                { pax: 4, price: 1700000 },
                { pax: 5, price: 2000000 }, 
                // Tambahkan sampai pax 15
            ],
        },

        {
            id: "tandem",
            name: "Tandem ATV",

            prices: [
                { pax: 1, price: 700000 },
                { pax: 2, price: 700000 },
                { pax: 3, price: 1400000 },
                { pax: 4, price: 1400000 },
                { pax: 5, price: 2100000 },
                // Tambahkan sampai pax 15
            ],
        },
    ],
};

export default alasanAdventurePricing;
