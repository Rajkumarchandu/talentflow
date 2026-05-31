import { NextRequest, NextResponse } from "next/server";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

export async function POST(req: NextRequest) {
  const { type, job, userSkills, userExperience } = await req.json();
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: "Groq API key not configured" }, { status: 500 });
  }

  let prompt = "";

  if (type === "match") {
    prompt = `You are a career advisor. Analyze how well this candidate matches the job.

Job: ${job.title} at ${job.company}
Required Skills: ${job.skills.join(", ")}
Requirements: ${job.requirements.join(", ")}
Experience needed: ${job.experience}
Candidate Skills: ${userSkills}
Candidate Experience: ${userExperience}

Respond with ONLY a valid JSON object, no markdown, no explanation:
{"score":85,"verdict":"Great Match","strengths":["strength1","strength2","strength3"],"gaps":["gap1"],"tip":"one actionable tip"}`;
  }

  if (type === "cover_letter") {
    prompt = `Write a short professional cover letter.

Job: ${job.title} at ${job.company}
Description: ${job.description.slice(0, 200)}
Skills needed: ${job.skills.join(", ")}
Candidate Skills: ${userSkills}
Candidate Experience: ${userExperience}

Write 3 paragraphs, start with "Dear Hiring Team,", keep under 200 words. Be specific and enthusiastic. Return plain text only.`;
  }

  if (type === "interview_prep") {
    prompt = `Generate interview questions for this role.

Job: ${job.title} at ${job.company}
Skills: ${job.skills.join(", ")}

Respond with ONLY a valid JSON object, no markdown, no explanation:
{"technical":["question1","question2","question3"],"behavioral":["question1","question2","question3"],"tips":["tip1","tip2","tip3"]}`;
  }

  if (type === "skill_gap") {
    prompt = `Analyze skill gaps for this candidate.

Job: ${job.title} at ${job.company}
Required Skills: ${job.skills.join(", ")}
Candidate Skills: ${userSkills}

Respond with ONLY a valid JSON object, no markdown, no explanation:
{"has":["skill1","skill2"],"missing":["skill1","skill2"],"priority":["top skill"],"resources":[{"skill":"skill1","resource":"free resource","time":"2 weeks"}],"readyIn":"3 months"}`;
  }

  if (type === "salary") {
    prompt = `Predict salary for this candidate.

Job: ${job.title} at ${job.company}
Location: ${job.location}
Listed Range: ${job.salary}
Candidate Skills: ${userSkills}
Candidate Experience: ${userExperience}

Respond with ONLY a valid JSON object, no markdown, no explanation:
{"estimate":"$120k-$150k","marketMin":120000,"marketMax":150000,"negotiationTip":"one specific tip","factors":["factor1","factor2","factor3"]}`;
  }

  try {
    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        max_tokens: 1024,
        temperature: 0.3,
        messages: [
          {
            role: "system",
            content: "You are a helpful career advisor AI. Always respond exactly as instructed. For JSON requests, return ONLY the JSON object with no extra text.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Groq API error:", response.status, errText);
      return NextResponse.json({ error: `Groq API error: ${response.status}` }, { status: 500 });
    }

    const data = await response.json();
    const text = (data.choices?.[0]?.message?.content || "").trim();

    if (!text) {
      return NextResponse.json({ error: "Empty response from AI" }, { status: 500 });
    }

    // Cover letter — return raw text
    if (type === "cover_letter") {
      return NextResponse.json({ result: text });
    }

    // For JSON responses — robustly extract JSON
    try {
      let clean = text
        .replace(/```json\s*/gi, "")
        .replace(/```\s*/gi, "")
        .trim();

      // Extract just the JSON object
      const jsonMatch = clean.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("No JSON found");
      clean = jsonMatch[0];

      const parsed = JSON.parse(clean);
      return NextResponse.json({ result: parsed });
    } catch (parseErr) {
      console.error("JSON parse error. Raw text:", text);
      return NextResponse.json(
        { error: "AI returned invalid format. Please try again." },
        { status: 500 }
      );
    }

  } catch (err) {
    console.error("AI route error:", err);
    return NextResponse.json({ error: "AI request failed" }, { status: 500 });
  }
}
