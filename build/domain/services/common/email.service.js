"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const form_data_1 = __importDefault(require("form-data"));
const mailgun_js_1 = __importDefault(require("mailgun.js"));
const tsyringe_1 = require("tsyringe");
const app_1 = require("@/config/app");
let EmailService = class EmailService {
    constructor() {
        try {
            const mailgun = new mailgun_js_1.default(form_data_1.default);
            this.mailgun = mailgun.client({
                username: "api",
                key: app_1.config.mailgun.apiKey,
                url: "https://api.mailgun.net",
            });
        }
        catch (error) {
            console.error("Failed to initialize Mailgun client:", error);
        }
    }
    /**
     * Send an email
     */
    async sendEmail(options) {
        try {
            const { to, subject, text, html, template, variables } = options;
            // Basic validation
            if (!to)
                throw new Error("Recipient email is required");
            if (!subject)
                throw new Error("Email subject is required");
            if (!text && !html && !template) {
                throw new Error("Email content (text, html, or template) is required");
            }
            // Prepare recipients
            const recipients = Array.isArray(to) ? to : [to];
            // Prepare message data
            const messageData = {
                from: app_1.config.mailgun.fromEmail,
                to: recipients,
                subject,
            };
            // Add content
            if (text)
                messageData.text = text;
            if (html)
                messageData.html = html;
            if (template)
                messageData.template = template;
            // Add template variables if provided
            if (variables && template) {
                Object.entries(variables).forEach(([key, value]) => {
                    messageData[`v:${key}`] = value;
                });
            }
            // Send the email
            return await this.mailgun.messages.create(app_1.config.mailgun.domain, messageData);
        }
        catch (error) {
            console.error("Error sending email:", error);
            throw error;
        }
    }
    /**
     * Send password reset OTP email
     */
    async sendPasswordResetOTP(to, otp) {
        try {
            const subject = "Password Reset Code";
            const text = `Your password reset code is: ${otp}. This code will expire in 5 minutes.`;
            const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Password Reset</h2>
          <p>We received a request to reset your password. Please use the following code to complete the process:</p>
          <div style="background-color: #f4f4f4; padding: 15px; text-align: center; font-size: 24px; letter-spacing: 5px; margin: 20px 0;">
            <strong>${otp}</strong>
          </div>
          <p>This code will expire in 5 minutes.</p>
          <p>If you didn't request a password reset, please ignore this email or contact support if you have concerns.</p>
          <hr style="border: 1px solid #eee; margin: 20px 0;">
          <p style="font-size: 12px; color: #777;">This is an automated message, please do not reply.</p>
        </div>
      `;
            return await this.sendEmail({ to, subject, text, html });
        }
        catch (error) {
            console.error("Error sending password reset OTP email:", error);
            throw error;
        }
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = __decorate([
    (0, tsyringe_1.injectable)(),
    __metadata("design:paramtypes", [])
], EmailService);
//# sourceMappingURL=email.service.js.map