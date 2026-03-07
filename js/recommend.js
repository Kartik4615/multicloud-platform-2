export default async function handler(req, res) {
  // Allow requests from your GitHub Pages site
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { budget, period, utype, catLabels, tasks } = req.body;

  if (!budget) return res.status(400).json({ error: "Budget is required" });

  const usdApprox = Math.round(Number(budget) / 83);

  const prompt = `You are a senior cloud architect helping Indian businesses choose cloud services.

User Type: ${utype || "startup"}
Budget: ₹${Number(budget).toLocaleString("en-IN")} ${period || "monthly"} (~$${usdApprox} USD ${period || "monthly"})
Task Categories: ${catLabels || "Not specified"}
Workload Description: ${tasks || "Not provided"}

Recommend the most cost-effective services from AWS, Azure, and GCP. Consider INR pricing and India-region availability.

Respond ONLY with valid JSON, no markdown fences, no preamble:
{
  "summary": "2 sentence summary of the user needs",
  "bestFit": "AWS",
  "bestFitReason": "short reason why this is the best overall fit",
  "providers": {
    "AWS": {
      "fitScore": 85,
      "estimatedCost": "₹8,500/month",
      "costNote": "short note about cost",
      "services": [
        { "name": "EC2 t3.small", "category": "Compute", "description": "Good for running scalable web apps", "monthlyEstimate": "₹2,100" }
      ],
      "pros": ["Strong India presence", "Mature ecosystem"],
      "cons": ["Can get pricey at scale"],
      "withinBudget": true
    },
    "Azure": {
      "fitScore": 72,
      "estimatedCost": "₹9,200/month",
      "costNote": "short note",
      "services": [
        { "name": "Azure App Service", "category": "Web", "description": "Easy PaaS for web apps", "monthlyEstimate": "₹2,800" }
      ],
      "pros": ["Great enterprise support"],
      "cons": ["Steeper learning curve"],
      "withinBudget": true
    },
    "GCP": {
      "fitScore": 78,
      "estimatedCost": "₹7,800/month",
      "costNote": "short note",
      "services": [
        { "name": "Cloud Run", "category": "Serverless", "description": "Auto-scaling container platform", "monthlyEstimate": "₹900" }
      ],
      "pros": ["Best AI/ML tooling", "Competitive pricing"],
      "cons": ["Smaller India ecosystem"],
      "withinBudget": true
    }
  },
  "tips": ["Tip 1 for cost savings", "Tip 2 for best practices", "Tip 3 for scaling"]
}`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1500,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data?.error?.message || "API error" });
    }

    const text = (data.content || []).map((b) => b.text || "").join("");
    const clean = text.replace(/```json|```/g, "").trim();
    const result = JSON.parse(clean);

    return res.status(200).json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to get recommendations. Please try again." });
  }
}
