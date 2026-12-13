const formatMessage = (level: string, args: unknown[]) => {
  const timestamp = new Date().toISOString();
  return [`[${timestamp}] [${level}]`, ...args];
};

export const logger = {
  info: (...args: unknown[]) => {
    console.info(...formatMessage("INFO", args));
  },
  error: (...args: unknown[]) => {
    console.error(...formatMessage("ERROR", args));
  },
};
