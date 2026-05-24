import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: AI Travel Assistant Powered by Gemini
  app.post("/api/plan-trip", async (req: express.Request, res: express.Response) => {
    const { destination, days = "3", prompt = "" } = req.body;

    if (!destination || typeof destination !== "string") {
      return res.status(400).json({ error: "La destination est requise." });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      // Clean, majestic fallback to prevent any application startup crashes
      return res.json({
        success: true,
        itinerary: `### Programme de Voyage de Rêve : ${destination} (${days} Jours) ✨

Bienvenue sur votre itinéraire exclusif **Skywings AI**. En l'absence de clé de connexion active, voici notre sélection premium recommandée pour votre séjour :

- **Jour 1 : Inauguration & Immersion Urbaine**
  - Matinée : Arrivée à l'aéroport international et transfert vers votre hôtel. Cocktail de bienvenue.
  - Après-midi : Visite guidée des plus beaux quartiers historiques et découverte des trésors architecturaux locaux.
  - Soirée : Dîner gastronomique au coucher du soleil dans un restaurant panoramique recommandé par nos soins.

- **Jour 2 : Patrimoine & Découvertes Clés**
  - Matinée : Exploration des grands musées nationaux ou monuments incontournables de la ville.
  - Après-midi : Promenade détente dans les jardins botaniques ou sur la côte maritime, incluant une séance de photographie.
  - Soirée : Soirée culturelle libre pour admirer l'ambiance nocturne ou spectacle traditionnel local.

- **Jour 3 : Beauté Naturelle & Adieux**
  - Matinée : Randonnée légère ou excursion vers une crique cachée / point de vue spectaculaire en périphérie.
  - Après-midi : Pause shopping de produits artisanaux locaux de prestige et spécialités gourmandes.
  - Soirée : Embarquement immédiat de retour avec Skywings. Profitez de l'accès à notre salon d'affaires.`,
        budgetTips: "Privilégiez les vols réservés à l'avance en milieu de semaine (mardi/mercredi) via Skywings pour économiser jusqu'à 30%. Côté hébergement, les boutique-hôtels de charme offrent le meilleur rapport qualité/prix.",
        packingList: [
          "Passeport certifié et documents d'assurance",
          "Appareil photo de voyage à haute sensibilité",
          "Adaptateur de prise électrique universel",
          "Crème protectrice solaire et lunettes de soleil",
          "Vêtements légers et confortables"
        ],
        recommendedFlightMonths: "Idéal d'Avril à Juin ou de Septembre à Novembre (saisons intermédiaires douces et abordables)"
      });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const fullPrompt = `Planifie un superbe voyage personnalisé à "${destination}" pour une durée précise de ${days} jours. Voici mes préférences supplémentaires : "${prompt || 'Pas de préférence spécifique'}".
Génère une réponse structurée de manière très propre au format JSON contenant exactement ces quatre clés :
1. "itinerary" : (un texte au format markdown français de qualité éditoriale, détaillant l'itinéraire jour par jour avec des puces élégantes, des émojis sélectifs et des conseils précieux)
2. "budgetTips" : (une string française d'astuces de budget et d'adresses d'hébergement/nourriture typiques)
3. "packingList" : (un tableau Array de 5 éléments de chaînes de caractères avec les choses essentielles spécifiques à emporter)
4. "recommendedFlightMonths" : (une courte phrase indiquant la meilleure saison tarifaire/climatique)

Rend uniquement le JSON sans balises de code markdown ni délimiteurs textuels (génère un objet JSON brut).`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: fullPrompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const responseText = response.text || "";
      try {
        const parsed = JSON.parse(responseText.trim());
        res.json({
          success: true,
          itinerary: parsed.itinerary,
          budgetTips: parsed.budgetTips,
          packingList: parsed.packingList || [],
          recommendedFlightMonths: parsed.recommendedFlightMonths || "Toute l'année"
        });
      } catch (jsonErr) {
        // Fallback parsing if formatting has markup block issues
        res.json({
          success: true,
          itinerary: responseText,
          budgetTips: "Prévoyez d'utiliser des cartes bancaires sans frais de change et de loger près du réseau métropolitain.",
          packingList: ["Passeport", "Vêtements d'excursion", "Appareil photo", "Pharmacie essentielle", "Chargeur compact"],
          recommendedFlightMonths: "Mai à Septembre"
        });
      }
    } catch (error: any) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: error.message || "Erreur interne de génération d'itinéraire par l'IA." });
    }
  });

  // Serve static files / Vite middleware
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
    console.log(`[Skywings Server] Activité détectée sur le port ${PORT}`);
  });
}

startServer();
