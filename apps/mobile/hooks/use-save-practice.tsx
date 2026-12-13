import { useEffect } from "react";
import api from "@/libs/axios";
import { Analytics } from "@/libs/analytics";
import {
  ApiErrorResponse,
  ApiResponseType,
} from "@/types/api-response.type";

import { useCustomMutation } from "@/hooks/use-custom-mutation";
import { addToOfflinePracticeQueue, getOfflinePracticeQueue, removeFromOfflinePracticeQueue } from "@/libs/mmkv";
import { useQueryClient } from "@tanstack/react-query";

export interface AnswerPayload {
  questionOrder: number;
  questionText: string;
  selectedAnswerIndex: number;
  selectedAnswerText: string;
  isCorrect: boolean;
}

export interface PracticeResultPayload {
  unitId: string;
  lessonId: string;
  practiceId: string;
  score: number;
  stars: number;
  xpEarned: number;
  answers: AnswerPayload[];
  date: Date;
}

type SavePracticeResponse = ApiResponseType<null>;

// Background sync function
export const syncOfflinePractices = async (queryClient?: any) => {
  const queue = getOfflinePracticeQueue();
  if (queue.length === 0) return;

  for (const item of queue) {
    try {
      await api.post("/practice-result/complete", item.payload);
      removeFromOfflinePracticeQueue(item.id);
    } catch (error) {
      console.error("Failed to sync offline practice", error);
      // Keep in queue for next try
    }
  }

  if (queryClient) {
    queryClient.invalidateQueries({ queryKey: ["unit"] });
    queryClient.invalidateQueries({ queryKey: ["dashboard-indicators"] });
    queryClient.invalidateQueries({ queryKey: ["user-profile"] });
  }
};

export function useSavePractice() {
  const queryClient = useQueryClient();

  // Run sync on mount/hook usage as background process
  useEffect(() => {
    syncOfflinePractices(queryClient);
  }, []);

  const mutation = useCustomMutation<
    SavePracticeResponse,
    ApiErrorResponse,
    PracticeResultPayload
  >({
    mutationFn: async (payload: PracticeResultPayload) => {
      // 1. Salvar na fila local primeiro (garantia offline)
      addToOfflinePracticeQueue(payload);

      // 2. Atualização Otimista (Optimistic Update)
      // Modifica o cache local do TanStack Query para que a interface destrave o próximo imediatamente
      queryClient.setQueriesData({ queryKey: ["unit"] }, (oldUnits: any) => {
        if (!oldUnits || !Array.isArray(oldUnits)) return oldUnits;

        return oldUnits.map((unit: any, index: number) => {
          const isPassed = payload.score >= 70;

          if (isPassed && (unit.id === payload.unitId || unit._id === payload.unitId)) {
            // Unidade atual concluída apenas se passou
            return {
              ...unit,
              status: "completed",
              stars: Math.max(unit.stars || 0, payload.stars),
              progress: 100, // Força 100% de progresso
            };
          }

          // Libera a próxima se ela estiver trancada E o usuário passou na atual
          const currentIndex = oldUnits.findIndex(
            (u: any) => u.id === payload.unitId || u._id === payload.unitId
          );
          if (isPassed && currentIndex !== -1 && index === currentIndex + 1 && unit.status === "locked") {
            return { ...unit, status: "available" };
          }

          return unit;
        });
      });

      try {
        const response = await api.post<SavePracticeResponse>(
          "/practice-result/complete",
          payload,
        );

        // 3. Se API deu certo, remove da fila
        const currentQueue = getOfflinePracticeQueue();
        const queuedItem = currentQueue.find(
          (q) => q.payload.lessonId === payload.lessonId
        );
        if (queuedItem) {
          removeFromOfflinePracticeQueue(queuedItem.id);
        }
        return response.data;
      } catch (error) {
        // Deixa estourar, a fila offline cuidará do sync depois
        throw error;
      }
    },
    queryKeysToInvalidate: [
      "unit",
      "dashboard-indicators",
      "user-activity-stats",
      "user-profile",
      "user-achievements",
      "leaderboard",
      "user-impulse",
    ],
    onSuccess: (_, payload: PracticeResultPayload) => {
      Analytics.logEvent("lesson_complete", {
        lesson_id: payload.lessonId,
        unit_id: payload.unitId,
        xp_earned: payload.xpEarned,
        score: payload.score,
      });
    },
  });

  return {
    ...mutation,
    mutateAsync: async (payload: PracticeResultPayload) => {
      // Background action triggers queue but we don't strictly wait for it for success state if we do optimistic
      return mutation.mutateAsync(payload);
    }
  };
}
