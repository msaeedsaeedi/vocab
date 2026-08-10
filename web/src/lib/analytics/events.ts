export type AnalyticsEventMap = {
  content_viewed: { page: string; section: string };
  research_response: {
    question: "problem_type" | "current_method" | "routine_fit" | "control_concern" | "evidence_wanted";
    answer: string;
  };
  interaction_started: { interaction: "recall_demo" };
  interaction_completed: { interaction: "recall_demo"; result: "correct" | "incorrect" | "unsure" };
  participation_intent: { type: "alpha" | "research" | "discussion" | "contribute" | "partner" };
  participation_form_started: Record<string, never>;
  participation_form_submitted: Record<string, never>;
  outbound_clicked: { destination: "github" };
};

export type AnalyticsEventName = keyof AnalyticsEventMap;

export type AnalyticsEvent<TName extends AnalyticsEventName = AnalyticsEventName> = {
  name: TName;
  properties: AnalyticsEventMap[TName];
};
