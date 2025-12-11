const prisma = require("../config/db.config");
const { z } = require("zod");

// PDF + Email
const { generateReceiptPdf } = require("../lib/pdf-generator");
const { sendPurchaseConfirmationEmail } = require("../lib/email");

// Validation schema
const topupSchema = z.object({
    items: z.array(
        z.object({
            slug: z.string(),
            tokens: z.number().int().positive(),
            price_gbp: z.number().positive(),
        })
    ),
    currency: z.string(),
    totalTokens: z.number().int().positive(),
});

// MAIN CONTROLLER
const processTopup = async (req, res) => {
    try {
        //
        // 1. AUTHENTICATION
        //
        const userId = parseInt(req.user?.id); // req.user підставляєш з middleware
        if (!userId) {
            console.error("[Topup API] Unauthorized");
            return res.status(401).json({ error: "Unauthorized" });
        }

        //
        // 2. VALIDATION
        //
        const validation = topupSchema.safeParse(req.body);
        if (!validation.success) {
            console.error("[Topup API] Validation error:", validation.error.errors);
            return res.status(400).json({
                error: "Invalid request data",
                details: validation.error.errors,
            });
        }

        const data = validation.data;

        //
        // 3. Validate items
        //
        const invalidItems = data.items.filter(
            (item) =>
                !item.slug.startsWith("token-pack-") &&
                !item.slug.startsWith("custom-top-up")
        );

        if (invalidItems.length > 0) {
            return res.status(400).json({
                error: "Invalid items: only token packs and custom top-up are allowed",
            });
        }

        //
        // 4. Token totals match?
        //
        const calculatedTotal = data.items.reduce((s, i) => s + i.tokens, 0);
        if (calculatedTotal !== data.totalTokens) {
            return res.status(400).json({
                error: "Token total mismatch",
                calculated: calculatedTotal,
                provided: data.totalTokens,
            });
        }

        //
        // 5. Get user balance
        //
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { balance: true },
        });

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        //
        // 6. Calculate GBP amount
        //
        const totalAmountGbp = data.items.reduce((sum, item) => {
            const price = Number(item.price_gbp);
            if (isNaN(price) || price < 0) {
                throw new Error(`Invalid price_gbp for ${item.slug}`);
            }
            return sum + price;
        }, 0);

        const roundedAmountGbp = Math.round(totalAmountGbp * 100) / 100;

        //
        // 7. Update user balance
        //
        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                balance: { increment: data.totalTokens },
            },
            select: { id: true, balance: true },
        });

        //
        // 8. Create top-up record
        //
        let topupRecord;
        try {
            topupRecord = await prisma.topup.create({
                data: {
                    user_id: userId,
                    amount: roundedAmountGbp,
                    tokens: data.totalTokens,
                },
                include: {
                    user: {
                        select: {
                            first_name: true,
                            last_name: true,
                            email: true,
                        },
                    },
                },
            });
        } catch (err) {
            console.error("[Topup API] Failed to create topup record:", err);
        }

        //
        // 9. Send confirmation email
        //
        if (topupRecord) {
            try {
                const invoiceNumber = `INV-${topupRecord.created_at.getFullYear()}-${topupRecord.id
                    .toString()
                    .padStart(6, "0")}`;

                const receiptData = {
                    id: `topup-${topupRecord.id}`,
                    type: "Top-up",
                    invoiceNumber,
                    date: topupRecord.created_at,
                    amount: Number(topupRecord.amount),
                    tokens: topupRecord.tokens,
                    description:
                        topupRecord.tokens > 0 ? "Token pack purchase" : "Custom top-up",
                    user: topupRecord.user,
                };

                const pdfBuffer = await generateReceiptPdf(receiptData);

                await sendPurchaseConfirmationEmail({
                    type: "topup",
                    transactionId: `topup-${topupRecord.id}`,
                    userEmail: topupRecord.user.email,
                    userName: `${topupRecord.user.first_name} ${topupRecord.user.last_name || ""}`.trim(),
                    locale: "en", // you can change this based on req.cookie
                    invoicePdfBuffer: pdfBuffer ?? undefined,
                    invoiceNumber,
                    tokens: topupRecord.tokens,
                    amountGbp: Number(topupRecord.amount),
                    newBalance: Number(updatedUser.balance),
                });
            } catch (emailError) {
                console.error("[Topup API] Email error:", emailError.message);
            }
        }

        //
        // 10. Return success
        //
        return res.json({
            success: true,
            message: "Tokens added successfully",
            newBalance: Number(updatedUser.balance),
            tokensAdded: data.totalTokens,
        });
    } catch (error) {
        console.error("[Topup API] Unexpected error:", error);
        return res.status(500).json({
            error: "Failed to process top-up",
            message: error.message,
        });
    }
};

module.exports = { processTopup };
