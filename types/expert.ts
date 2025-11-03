/**
 * Expert data structure from the database
 */
export interface Expert {
  id: number;
  name: string;
  category: string;
  bio: string;
  rating: number;
  location: string;
  tags: string[];
}

/**
 * Expert with AI-generated insight
 */
export interface ExpertWithInsight extends Expert {
  insight: string;
}

/**
 * API request payload for finding experts
 */
export interface FindExpertsRequest {
  topic: string;
}

/**
 * API response for finding experts
 */
export interface FindExpertsResponse {
  experts: ExpertWithInsight[];
}

/**
 * API error response
 */
export interface ApiErrorResponse {
  error: string;
  details?: string;
}
