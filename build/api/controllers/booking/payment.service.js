"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentService = void 0;
// payment.service.ts
const axios_1 = __importDefault(require("axios"));
const tsyringe_1 = require("tsyringe");
const uuid_1 = require("uuid");
let PaymentService = class PaymentService {
    constructor() {
        // UPayments configuration
        this.UPAYMENTS_API_KEY = "78ca30058b3566683752810a93e7818d9218653a";
        this.UPAYMENTS_MERCHANT_ID = "60093";
        this.UPAYMENTS_API_URL = "https://sandboxapi.upayments.com/api/v1/charge";
        this.UPAYMENTS_TEST_TOKEN = "jtest123";
        this.DEFAULT_AMOUNT = 10; // Default amount in KWD
    }
    // Helper method to generate random codes
    generateRandomCode(length) {
        return (0, uuid_1.v4)().replace(/-/g, "").substring(0, length);
    }
    /**
     * Process payment through UPayments gateway
     */
    async processPayment({ totalAmount, user, items, successUrl, failureUrl, currency = "KWD", }) {
        // If amount is too small, use default amount of 10 KWD
        if (totalAmount < 0.001) {
            console.warn(`Amount ${totalAmount} is too small, using default of ${this.DEFAULT_AMOUNT} KWD`);
            totalAmount = this.DEFAULT_AMOUNT;
        }
        // Filter and validate items
        let validItems = items.filter((item) => item.price > 0 && item.quantity > 0);
        // If no valid items, create a default item
        if (validItems.length === 0) {
            console.warn("No valid items found, using default item");
            validItems = [
                {
                    name: "Default Program",
                    description: "Education and entertainment program",
                    price: totalAmount,
                    quantity: 1,
                },
            ];
        }
        // Generate unique IDs for order and reference
        const orderId = this.generateRandomCode(22);
        const referenceId = this.generateRandomCode(18);
        // Create the notification URL (required by UPayments)
        const baseUrl = successUrl.split("/api/")[0].replace("https://", "http://");
        const notificationUrl = `${baseUrl}/api/payments/notification`;
        // Convert success and failure URLs to use HTTP instead of HTTPS
        const successUrlHttp = successUrl.replace("https://", "http://");
        const failureUrlHttp = failureUrl.replace("https://", "http://");
        // Prepare payment request payload
        const paymentPayload = {
            order: {
                id: orderId,
                description: "Education and entertainment program booking",
                currency: currency,
                amount: totalAmount,
            },
            paymentGateway: {
                src: "knet", // Default to KNET, can be parameterized if needed
            },
            language: "en",
            reference: {
                id: referenceId,
            },
            customer: {
                name: user.name || "Customer",
                email: user.email || "customer@example.com",
            },
            returnUrl: successUrlHttp,
            cancelUrl: failureUrlHttp,
            notificationUrl: notificationUrl,
            products: validItems,
            // Removing extraMerchantData completely
        };
        console.log("Payment payload:", JSON.stringify(paymentPayload, null, 2));
        try {
            // Make API call to UPayments
            const response = await axios_1.default.post(this.UPAYMENTS_API_URL, paymentPayload, {
                headers: {
                    Authorization: `Bearer ${this.UPAYMENTS_TEST_TOKEN}`,
                    "Content-Type": "application/json",
                },
            });
            console.log("UPayments API response:", JSON.stringify(response.data, null, 2));
            // Check if the payment request was successful
            if (response.data.status) {
                return response.data.data.link; // Return payment link
            }
            else {
                throw new Error(response.data.message || "Payment initialization failed");
            }
        }
        catch (error) {
            if (axios_1.default.isAxiosError(error) && error.response) {
                console.error("UPayments API Error:", error.message);
                console.error("Response data:", JSON.stringify(error.response.data, null, 2));
                console.error("Response status:", error.response.status);
                // If there are specific error fields, log them for debugging
                if (error.response.data && error.response.data.errors) {
                    Object.entries(error.response.data.errors).forEach(([field, messages]) => {
                        console.error(`Error with ${field}:`, messages);
                    });
                }
                if (error.response.data && error.response.data.message) {
                    throw new Error(`Payment processing error: ${error.response.data.message}`);
                }
            }
            else {
                console.error("UPayments API Error:", error);
            }
            throw new Error("Failed to process payment. Please try again later.");
        }
    }
    // Utility method to ensure numeric values
    ensureNumeric(value) {
        const num = Number(value);
        return isNaN(num) ? 0 : num;
    }
};
exports.PaymentService = PaymentService;
exports.PaymentService = PaymentService = __decorate([
    (0, tsyringe_1.injectable)()
], PaymentService);
//# sourceMappingURL=payment.service.js.map