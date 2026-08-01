import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Google GenAI client
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is missing from environment. AI features will fallback to smart mock algorithms.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "dummy-key",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// 1. AI Gift Recommendation Endpoint
app.post("/api/ai/recommend", async (req, res) => {
  try {
    const { recipient, relationship, ageGroup, gender, occasion, budgetMin, budgetMax, interests, location } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Intelligent fallback recommendation
      return res.json({
        headline: `Aegis Curated Collection for your ${relationship || recipient}`,
        summary: `Hand-selected luxury gifts matching ${occasion} for budget ₹${budgetMin || 500} - ₹${budgetMax || 10000}.`,
        matchingProductIds: ["prod-1", "prod-2", "prod-5"],
        reasoningMap: {
          "prod-1": `Exquisite gold chronograph watch - timeless expression of prestige for a ${relationship}.`,
          "prod-2": `Custom illuminated 3D crystal cube - captures your favorite memory together.`,
          "prod-5": `Preserved forever gold rose - classic symbol of lasting affection for ${occasion}.`
        },
        aiGeneratedMessage: `Dear ${recipient || "Loved One"},\n\nMay this gift bring as much light and happiness into your life as you bring into mine. Happy ${occasion || "Special Day"}!`,
        curatedBundleAdvice: "Pair with a personalized velvet gift box and custom satin ribbon for a royal presentation."
      });
    }

    const ai = getAiClient();
    const prompt = `You are AegisGift's master AI Gifting Concierge. Generate a hyper-personalized gift recommendation for:
- Recipient: ${recipient || 'Loved One'}
- Relationship: ${relationship || 'Special Person'}
- Age Group: ${ageGroup || 'Adult'}
- Gender: ${gender || 'Any'}
- Occasion: ${occasion || 'Celebration'}
- Budget Range: ₹${budgetMin || 500} to ₹${budgetMax || 10000}
- Recipient Interests: ${Array.isArray(interests) ? interests.join(', ') : (interests || 'General')}
- Location: ${location || 'India'}

Available AegisGift Product Catalog IDs:
- prod-1: Aegis Royal Gold Chronograph Watch Set (₹4999) - Luxury, Watch, Engraved Box
- prod-2: Custom Illuminated Crystal Photo Cube (₹1899) - Personalized 3D Laser Crystal with RGB Base
- prod-3: Artisan Gourmet Chocolate & Dried Fruit Hamper (₹999) - Belgian Cocoa, Festival, Sweets
- prod-4: Personalized Stainless Steel Travel Tumbler Set (₹499) - Thermal Flask with Engraved Name
- prod-5: Handcrafted Forever Gold Rose in Glass Dome (₹1299) - Preserved 24K Rose, Romantic
- prod-6: Handmade Aromatherapy Soy Wax Candle Trio (₹450) - Spa, Soothing Fragrance
- prod-7: Executive Monogrammed Leather Wallet & Pen Box (₹1499) - Italian Leather Wallet & Parker Pen
- prod-8: Custom Musical Memory Keychain (₹349) - Spotify Code Acrylic Photo Keychain
- prod-9: Aegis Sapphire Champagne & Crystal Flute Gift Trunk (₹8999) - Ultra Luxury Wedding Trunk
- prod-10: Personalized Wooden Birthday Music Box (₹799) - Hand-Carved Windup Music Box

Analyze and pick 2-4 best product IDs. Provide reasoning for each, a catch headline, summary, a beautifully written greeting card message, and bundle advice.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            summary: { type: Type.STRING },
            matchingProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            reasoningMap: {
              type: Type.OBJECT,
              description: "Key value pairs of productId to specific reasoning string"
            },
            aiGeneratedMessage: { type: Type.STRING },
            curatedBundleAdvice: { type: Type.STRING }
          },
          required: ["headline", "summary", "matchingProductIds", "aiGeneratedMessage"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return res.json(result);
  } catch (err: any) {
    console.error("Error in /api/ai/recommend:", err);
    return res.status(500).json({ error: "Failed to generate AI gift recommendations", details: err.message });
  }
});

// 2. AI Shopping Concierge Assistant Endpoint
app.post("/api/ai/assistant", async (req, res) => {
  try {
    const { messages, userContext } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.json({
        reply: "I am Aegis AI Concierge! I can help you pick the perfect gift, generate handwritten greeting notes, or arrange express 2-hour delivery. How can I assist you today?"
      });
    }

    const ai = getAiClient();
    const systemInstruction = `You are Aegis AI, the premier luxury gifting assistant for AegisGift.
You speak with warmth, elegance, and expert gift-giving etiquette inspired by Apple and luxury concierges.
Key rules:
- Recommend items from AegisGift (Chronograph Watch Set, 3D Crystal Cube, Belgian Chocolates, Forever Gold Rose, Custom Spotify Keychain, Executive Leather Sets).
- Help write romantic, corporate, or humorous card messages.
- Support multi-language requests (Hindi, English, French, Spanish, etc.).
- Keep responses concise, helpful, and beautifully formatted.`;

    const conversationPrompt = messages.map((m: any) => `${m.role === 'user' ? 'Customer' : 'Aegis AI'}: ${m.content}`).join("\n");

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `${systemInstruction}\n\nCustomer Context: ${JSON.stringify(userContext || {})}\n\nConversation:\n${conversationPrompt}\n\nAegis AI:`
    });

    return res.json({ reply: response.text });
  } catch (err: any) {
    console.error("Error in /api/ai/assistant:", err);
    return res.status(500).json({ error: "Assistant request failed", details: err.message });
  }
});

// 3. AI Card Message Generator
app.post("/api/ai/generate-card-message", async (req, res) => {
  try {
    const { recipient, occasion, tone, relationship, customNote } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.json({
        cardMessage: `Dearest ${recipient || "Friend"},\n\nOn this wonderful ${occasion || "special occasion"}, sending you warm wishes filled with love and joy. May this gift remind you how truly special you are!\n\nWith love,\nAegisGift`
      });
    }

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Write a poetic, heartfelt greeting card message for:
- Recipient: ${recipient || 'Loved One'}
- Occasion: ${occasion || 'Celebration'}
- Tone: ${tone || 'Heartfelt & Elegant'} (e.g. Heartfelt, Humorous, Poetic, Professional)
- Relationship: ${relationship || 'Friend'}
- Additional Notes: ${customNote || 'None'}

Return ONLY the greeting card message body text, max 4-6 lines, beautifully formatted.`
    });

    return res.json({ cardMessage: response.text?.trim() });
  } catch (err: any) {
    console.error("Error in card message generator:", err);
    return res.status(500).json({ error: "Failed to generate message", details: err.message });
  }
});

// 4. AI "Surprise Me!" Creative Recommendation Endpoint
app.post("/api/ai/surprise-me", async (req, res) => {
  try {
    const { relationship, occasion, vibe, budgetMax } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // High-quality surprise fallback pool
      const surprisePool = [
        {
          headline: "The Unconventional Memory Capsule",
          surpriseIdeaTitle: "3D Hologram Crystal Cube + Secret QR Audio Message",
          unconventionalReasoning: "Instead of a generic frame or flowers, this crystal cube uses laser-etched 3D holographic rendering of your favorite moment, complete with an engraved QR code linking to a private voice recording or video compilation.",
          surpriseScore: 99,
          creativePresentationTip: "Hide the small velvet box inside an empty pizza box or oversized package for a dramatic plot twist unboxing!",
          matchingProductId: "prod-2",
          suggestedTwistOrCustomization: "Engrave GPS coordinates of where you first met along the bottom crystal edge.",
          aiGeneratedMessage: "They say the best gifts are the ones you never saw coming. Here’s a little piece of frozen time, crafted just for you.",
          additionalMatchedProductIds: ["prod-8", "prod-10"]
        },
        {
          headline: "The Midnight Royal Starlight Trunk",
          surpriseIdeaTitle: "Preserved 24K Gold Rose in Glass Dome + Custom Windup Music Box",
          unconventionalReasoning: "Moves away from traditional perishable bouquets into a timeless fairytale centerpiece that glows in the dark and plays a hand-tuned melody upon opening.",
          surpriseScore: 97,
          creativePresentationTip: "Deliver at exactly 12:00 midnight with ambient fairy lights turned on inside the gift bag.",
          matchingProductId: "prod-5",
          suggestedTwistOrCustomization: "Add custom engraved brass plate on the wooden base: 'Forever & Always'.",
          aiGeneratedMessage: "Real flowers fade in days, but true affection should last forever. Open this when you need a reminder of how bright you shine.",
          additionalMatchedProductIds: ["prod-10", "prod-3"]
        },
        {
          headline: "The Ultimate VIP Executive Surprise Trunk",
          surpriseIdeaTitle: "Aegis Royal Gold Chronograph + Monogrammed Italian Leather Set",
          unconventionalReasoning: "Combines high-fashion horology with personalized Italian leathercraft in a sealed wax-stamped wooden trunk for an untouchable sense of prestige.",
          surpriseScore: 96,
          creativePresentationTip: "Present with a custom wax-sealed invitation card labeled 'CONFIDENTIAL: OPEN IMMEDIATELY'.",
          matchingProductId: "prod-1",
          suggestedTwistOrCustomization: "Monogram initials in 24k gold foil on the inner leather flap.",
          aiGeneratedMessage: "Time flies, but moments like this stand still. Wear this with pride and remember how far you've come.",
          additionalMatchedProductIds: ["prod-7", "prod-9"]
        }
      ];

      const randomIndex = Math.floor(Math.random() * surprisePool.length);
      return res.json(surprisePool[randomIndex]);
    }

    const ai = getAiClient();
    const prompt = `You are AegisGift's Creative AI Genius & Chief Surprise Officer.
Your job is to generate a highly unexpected, out-of-the-box, creative gift recommendation that goes WAY beyond typical boring choices.

Customer Request:
- Recipient Relationship: ${relationship || 'Special Someone'}
- Occasion: ${occasion || 'Just Because'}
- Desired Vibe: ${vibe || 'Whimsical & Unexpected'}
- Maximum Budget: ₹${budgetMax || 10000}

Available AegisGift Product Catalog:
- prod-1: Aegis Royal Gold Chronograph Watch Set (₹4999) - Luxury Watch & Engraved Mahogany Box
- prod-2: Custom Illuminated Crystal Photo Cube (₹1899) - Personalized 3D Laser Crystal with RGB Base
- prod-3: Artisan Gourmet Chocolate & Dried Fruit Hamper (₹999) - Belgian Cocoa & Exotic Nuts
- prod-4: Personalized Stainless Steel Travel Tumbler Set (₹499) - Thermal Flask with Custom Name
- prod-5: Handcrafted Forever Gold Rose in Glass Dome (₹1299) - Preserved 24K Gold Plated Rose
- prod-6: Handmade Aromatherapy Soy Wax Candle Trio (₹450) - Spa Relaxation Candles
- prod-7: Executive Monogrammed Leather Wallet & Pen Box (₹1499) - Italian Leather Wallet & Parker Pen
- prod-8: Custom Musical Memory Keychain (₹349) - Spotify Code Acrylic Photo Keychain
- prod-9: Aegis Sapphire Champagne & Crystal Flute Gift Trunk (₹8999) - Ultra Luxury Trunk
- prod-10: Personalized Wooden Birthday Music Box (₹799) - Hand-Carved Windup Box

Requirements:
1. Select 1 primary product ID (matchingProductId) that best fits as the base.
2. Formulate a wildly imaginative twist/customization or pairing (suggestedTwistOrCustomization) that turns this from a standard item into an unforgettable "Plot Twist" gift experience.
3. Explain the unconventional reasoning behind why this choice is a genius surprise (unconventionalReasoning).
4. Provide a creative presentation/unboxing trick (creativePresentationTip) to maximize the surprise factor.
5. Provide a surpriseScore (a number between 92 and 100).
6. Provide a witty, heartfelt, or whimsical greeting card message (aiGeneratedMessage).
7. Select 1-2 additional secondary product IDs (additionalMatchedProductIds) to complete the surprise bundle.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            surpriseIdeaTitle: { type: Type.STRING },
            unconventionalReasoning: { type: Type.STRING },
            surpriseScore: { type: Type.NUMBER },
            creativePresentationTip: { type: Type.STRING },
            matchingProductId: { type: Type.STRING },
            suggestedTwistOrCustomization: { type: Type.STRING },
            aiGeneratedMessage: { type: Type.STRING },
            additionalMatchedProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: [
            "headline",
            "surpriseIdeaTitle",
            "unconventionalReasoning",
            "surpriseScore",
            "creativePresentationTip",
            "matchingProductId",
            "suggestedTwistOrCustomization",
            "aiGeneratedMessage"
          ]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return res.json(result);
  } catch (err: any) {
    console.error("Error in /api/ai/surprise-me:", err);
    return res.status(500).json({ error: "Failed to generate surprise gift recommendation", details: err.message });
  }
});

// Start Server & Integrate Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AegisGift Full-Stack Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
