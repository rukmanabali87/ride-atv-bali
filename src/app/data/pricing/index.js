import greenBaliATVPricing from "./green-bali-atv.js";
import iconATVPricing from "./icon-atv.js";
import keepAllATVPricing from "./keep-all-atv.js";
import dadiATVPricing from "./dadi-atv.js";
import alasanAdventurePricing from "./alasan-adventure.js";
import pertiwiATVPricing from "./pertiwi-atv.js";

export const TRANSFER_CONFIG = {
    pricePerCar: 350000,
    maxPaxPerCar: 6,
    currency: "IDR",
};

export function calculateTransferDetails(pax, transferMode = "self") {
    const mode = transferMode === "pickup" ? "pickup" : "self";
    const count = Number(pax);

    if (mode !== "pickup") {
        return {
            transferType: "self",
            cars: 0,
            transferPrice: 0,
            pricePerCar: TRANSFER_CONFIG.pricePerCar,
            maxPaxPerCar: TRANSFER_CONFIG.maxPaxPerCar,
        };
    }

    if (!Number.isInteger(count) || count <= 0) {
        return {
            transferType: "pickup",
            cars: 0,
            transferPrice: 0,
            pricePerCar: TRANSFER_CONFIG.pricePerCar,
            maxPaxPerCar: TRANSFER_CONFIG.maxPaxPerCar,
        };
    }

    const cars = Math.ceil(count / TRANSFER_CONFIG.maxPaxPerCar);
    return {
        transferType: "pickup",
        cars,
        transferPrice: cars * TRANSFER_CONFIG.pricePerCar,
        pricePerCar: TRANSFER_CONFIG.pricePerCar,
        maxPaxPerCar: TRANSFER_CONFIG.maxPaxPerCar,
    };
}

export const productPricing = {
    "green-bali-atv-silakarang": greenBaliATVPricing,
    "icon-atv-silakarang": iconATVPricing,
    "keep-all-atv-gorilla-cave": keepAllATVPricing,
    "keep-atv-gorilla-cave": keepAllATVPricing,
    "dadi-atv-bali-adventure": dadiATVPricing,
    "pertiwi-atv-bali-adventure": pertiwiATVPricing,
    "alasan-adventure-atv-bali": alasanAdventurePricing,
};
