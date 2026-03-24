import { createMMKV } from "react-native-mmkv";

export const storage = createMMKV();

export const mmkvKeys = {
  PRACTICE_OFFLINE_QUEUE: "practice_offline_queue",
};

export interface OfflinePracticeItem {
  id: string;
  payload: any; // PracticeResultPayload
  timestamp: string;
}

export const getOfflinePracticeQueue = (): OfflinePracticeItem[] => {
  const data = storage.getString(mmkvKeys.PRACTICE_OFFLINE_QUEUE);
  return data ? JSON.parse(data) : [];
};

export const addToOfflinePracticeQueue = (payload: any) => {
  const queue = getOfflinePracticeQueue();
  const newItem: OfflinePracticeItem = {
    id: Math.random().toString(36).substring(7),
    payload,
    timestamp: new Date().toISOString(),
  };
  queue.push(newItem);
  storage.set(mmkvKeys.PRACTICE_OFFLINE_QUEUE, JSON.stringify(queue));
};

export const removeFromOfflinePracticeQueue = (id: string) => {
  const queue = getOfflinePracticeQueue();
  const filtered = queue.filter((item) => item.id !== id);
  if (filtered.length === 0) {
    storage.remove(mmkvKeys.PRACTICE_OFFLINE_QUEUE);
  } else {
    storage.set(mmkvKeys.PRACTICE_OFFLINE_QUEUE, JSON.stringify(filtered));
  }
};
