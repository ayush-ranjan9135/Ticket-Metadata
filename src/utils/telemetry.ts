export const trackAction = (actionName: string, metadata?: Record<string, unknown>) => {
  if (typeof window !== "undefined") {
    console.log(`[Analytics] User interacted with: ${actionName}`, metadata || "");
  }
};
