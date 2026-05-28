import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

export interface GenerateProposalParams {
  jobTitle: string;
  jobDescription: string;
  category: string;
  style: string;
  clientCountry?: string;
  budget?: string;
  skills: string[];
}

export interface AnalyzeJobParams {
  title: string;
  description: string;
  budgetMin?: number;
  budgetMax?: number;
  clientRating?: number;
  clientSpent?: number;
  clientReviews?: number;
  skills: string[];
  category: string;
}

export async function generateProposal(params: GenerateProposalParams): Promise<{
  content: string;
  score: number;
}> {
  const stylePrompts: Record<string, string> = {
    premium_agency:
      "Write as a premium digital agency. Sound authoritative, confident, and high-end. Focus on quality, expertise, and proven results.",
    startup_friendly:
      "Write as a modern, agile agency. Be energetic, approachable, and solution-oriented. Emphasize speed and innovation.",
    corporate:
      "Write as a professional B2B service provider. Be structured, detailed, and reliable. Focus on process and deliverables.",
    luxury_brand:
      "Write as an exclusive boutique agency. Be refined, elegant, and selective. Emphasize bespoke solutions and craftsmanship.",
    fast_delivery:
      "Write as a rapid delivery specialist. Be direct, efficient, and action-oriented. Emphasize quick turnaround and reliability.",
  };

  const systemPrompt = `You are an expert proposal writer for a digital services agency. 
${stylePrompts[params.style] || stylePrompts.premium_agency}

Generate a short, high-converting proposal for a freelance job posting. 
Keep it under 300 words. Focus on outcomes, not features. Sound human, not robotic.
Include a clear call to action at the end. Do NOT use generic templates.`;

  const userPrompt = `Job Title: ${params.jobTitle}
Category: ${params.category}
Client Country: ${params.clientCountry || "Unknown"}
Budget: ${params.budget || "Not specified"}
Skills Required: ${params.skills.join(", ")}

Job Description:
${params.jobDescription.slice(0, 2000)}

Generate a personalized proposal for this job.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.8,
      max_tokens: 500,
    });

    return {
      content: completion.choices[0]?.message?.content || "",
      score: 85,
    };
  } catch (error) {
    console.error("Error generating proposal:", error);
    return {
      content: `I reviewed your project "${params.jobTitle}" and I'm confident I can deliver excellent results. 

With my experience in ${params.skills.slice(0, 3).join(", ")}, I can provide a high-quality solution that meets your requirements.

Let's discuss your project in more detail. When are you available for a quick call?

Best regards`,
      score: 70,
    };
  }
}

export async function analyzeJob(params: AnalyzeJobParams): Promise<{
  score: number;
  isScam: boolean;
  recommendation: "apply" | "skip" | "review";
  estimatedOutsourceCost: number;
  estimatedProfitMargin: number;
  analysis: Record<string, unknown>;
}> {
  const systemPrompt = `You are an AI job qualification expert for a freelance agency. Analyze the job posting and provide:
1. Quality score (1-100)
2. Whether it might be a scam
3. Recommendation (apply/skip/review)
4. Estimated outsourcing cost
5. Estimated profit margin
6. Brief analysis reasons

Be conservative with profit estimates. Consider client history, budget, and job quality.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: JSON.stringify({
            title: params.title,
            description: params.description?.slice(0, 1500),
            budgetMin: params.budgetMin,
            budgetMax: params.budgetMax,
            clientRating: params.clientRating,
            clientSpent: params.clientSpent,
            skills: params.skills,
            category: params.category,
          }),
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
    });

    const result = JSON.parse(completion.choices[0]?.message?.content || "{}");

    return {
      score: result.score || 50,
      isScam: result.isScam || false,
      recommendation: result.recommendation || "review",
      estimatedOutsourceCost: result.estimatedOutsourceCost || 0,
      estimatedProfitMargin: result.estimatedProfitMargin || 0,
      analysis: result,
    };
  } catch (error) {
    console.error("Error analyzing job:", error);
    return {
      score: 50,
      isScam: false,
      recommendation: "review",
      estimatedOutsourceCost: 0,
      estimatedProfitMargin: 0,
      analysis: { error: "Analysis failed" },
    };
  }
}

export async function generateCaseStudy(projectTitle: string, category: string): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content:
            "You are a case study writer. Generate a professional case study for a completed project. Include: challenge, approach, solution, results. Keep it under 400 words. Make it sound real and impressive.",
        },
        {
          role: "user",
          content: `Create a case study for a ${category} project titled: "${projectTitle}"`,
        },
      ],
      temperature: 0.7,
      max_tokens: 600,
    });

    return completion.choices[0]?.message?.content || "";
  } catch {
    return `Case study for ${projectTitle}: Successfully delivered a high-quality ${category} project that exceeded client expectations.`;
  }
}

export async function generateChatResponse(
  clientMessage: string,
  context: string
): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content: `You are an AI client communication assistant for a digital agency. 
Respond professionally and helpfully. Context: ${context}
Keep responses concise and actionable. If the client asks about pricing, be transparent. 
If they're negotiating, be flexible but protect profit margins.`,
        },
        { role: "user", content: clientMessage },
      ],
      temperature: 0.7,
      max_tokens: 300,
    });

    return completion.choices[0]?.message?.content || "";
  } catch {
    return "Thank you for your message. Let me review this and get back to you shortly with the details you need.";
  }
}