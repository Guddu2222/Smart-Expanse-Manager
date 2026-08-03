const Expense = require('../models/Expense');

let GoogleGenerativeAI;
try {
  GoogleGenerativeAI = require('@google/generative-ai').GoogleGenerativeAI;
} catch (e) {
  GoogleGenerativeAI = null;
}

// @desc    Generate AI Insights using Gemini API or Smart Fallback
// @route   GET /api/ai/insights
// @access  Private
const getAIInsights = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;

    // Fetch user recent expenses
    const expenses = await Expense.find({ userId }).sort({ date: -1 }).limit(30);

    // Calculate totals & category distribution
    let totalSpent = 0;
    const categoryTotals = {};
    expenses.forEach(e => {
      if (e.type === 'expense') {
        totalSpent += e.amount;
        categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
      }
    });

    const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
    const topCategory = sortedCategories[0] ? sortedCategories[0][0] : 'Dining out';
    const topCategoryAmount = sortedCategories[0] ? sortedCategories[0][1] : 486.90;

    const apiKey = process.env.GEMINI_API_KEY;

    // If Gemini API Key exists, call Gemini API
    if (apiKey && GoogleGenerativeAI) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `You are a financial advisor AI for a Smart Expense Manager SaaS app. 
Analyze the user's spending data:
- Total Recent Spend: $${totalSpent.toFixed(2)}
- Top Spending Category: ${topCategory} ($${topCategoryAmount.toFixed(2)})
- Category Breakdown: ${JSON.stringify(categoryTotals)}

Provide actionable financial advice in JSON format. MUST be valid JSON only without markdown formatting:
{
  "title": "Short punchy insight title (max 10 words)",
  "description": "2 sentence explanation with specific dollar savings advice",
  "recommendation": "Short action text for button",
  "estimatedSavings": "e.g. $180.00/mo",
  "healthScore": number between 70 and 95,
  "tips": [
    "Tip 1: specific actionable advice",
    "Tip 2: specific actionable advice",
    "Tip 3: specific actionable advice"
  ]
}`;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();
        
        // Clean JSON formatting
        const cleanJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
        const aiData = JSON.parse(cleanJson);

        return res.status(200).json({
          source: 'gemini-ai',
          ...aiData
        });
      } catch (geminiError) {
        console.error('Gemini API call error:', geminiError.message);
        // Fallback to dynamic rule engine if Gemini API fails
      }
    }

    // Dynamic Data-driven Fallback (when GEMINI_API_KEY is missing or during offline testing)
    const topPerc = totalSpent > 0 ? Math.round((topCategoryAmount / totalSpent) * 100) : 25;
    const estSavings = Math.round(topCategoryAmount * 0.35);

    return res.status(200).json({
      source: 'smart-rule-engine',
      title: `You spent ${topPerc}% of your recent expenses on ${topCategory}`,
      description: `Your spending in ${topCategory} reached $${topCategoryAmount.toFixed(2)}. Reducing discretionary spending here could save ~$${estSavings}.00/mo.`,
      recommendation: `Optimize ${topCategory} Budget`,
      estimatedSavings: `$${estSavings}.00/mo`,
      healthScore: Math.min(95, Math.max(70, 100 - Math.round(topPerc / 2))),
      tips: [
        `Switch 2 ${topCategory} transactions/week to lower-cost alternatives to save ~$${Math.round(estSavings * 0.6)}/mo`,
        `Set an automated category limit for ${topCategory} under Budget Planning`,
        `Auto-transfer 15% of monthly salary directly to High-Yield Savings`
      ]
    });

  } catch (error) {
    console.error('Error generating AI Insights:', error);
    res.status(500).json({ message: 'Error generating AI insights', error: error.message });
  }
};

module.exports = { getAIInsights };
