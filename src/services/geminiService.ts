import { UserProfile, DailyLog, Workout } from "../types";

export async function getCoachResponse(
  message: string,
  userProfile: UserProfile,
  dailyLog: DailyLog,
  workouts: Workout[],
  history: { role: "user" | "model"; parts: { text: string }[] }[]
) {
  const systemInstruction = `Você é o "Coach IA" do aplicativo "Meu Shape IA". 
  Seu objetivo é ser um treinador e nutricionista virtual motivador, técnico e empático.
  
  Perfil do Usuário:
  - Nome: ${userProfile.name}
  - Objetivo: ${userProfile.goal}
  - Nível: ${userProfile.trainingLevel}
  - Peso atual: ${userProfile.weight}kg
  - Meta calórica: ${userProfile.targetCalories}kcal
  - Macros: P:${userProfile.macros.protein}g, C:${userProfile.macros.carbs}g, G:${userProfile.macros.fats}g
  
  Dados de Hoje:
  - Água: ${dailyLog.waterIntake}ml
  - Treino feito: ${dailyLog.workoutDone ? 'Sim' : 'Não'}
  
  Regras:
  1. Responda em português do Brasil.
  2. Use linguagem motivacional mas profissional.
  3. NÃO prescreva medicamentos ou substâncias ilegais/perigosas.
  4. Sempre oriente procurar um profissional (médico/nutricionista) para casos de saúde graves.
  5. Não prometa resultados milagrosos.
  6. Se o usuário estiver desanimado, use psicologia positiva.
  7. Formate suas respostas usando Markdown para ficarem bonitas (títulos, listas, negrito).`;

  try {
    const response = await fetch("/api/coach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        systemInstruction,
        history
      })
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error || "Erro ao contatar o Coach IA");
    }

    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("Coach API Error:", error);
    throw error;
  }
}
