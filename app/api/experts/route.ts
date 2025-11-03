import { NextRequest, NextResponse } from 'next/server';
import expertsData from '@/data.json';
import {
  Expert,
  ExpertWithInsight,
  FindExpertsRequest,
  FindExpertsResponse,
  ApiErrorResponse,
} from '@/types/expert';

/**
 * Calculates relevance score for an expert based on topic
 * Uses tag matching and text similarity
 */
function calculateRelevanceScore(expert: Expert, topic: string): number {
  const normalizedTopic = topic.toLowerCase().trim();
  const topicWords = normalizedTopic.split(/\s+/);

  let score = 0;

  // Check tags for exact or partial matches
  expert.tags.forEach((tag) => {
    const normalizedTag = tag.toLowerCase();

    // Exact match with topic
    if (normalizedTag === normalizedTopic) {
      score += 10;
    }

    // Tag contains topic or topic contains tag
    if (normalizedTag.includes(normalizedTopic) || normalizedTopic.includes(normalizedTag)) {
      score += 7;
    }

    // Check individual words
    topicWords.forEach((word) => {
      if (word.length > 2 && normalizedTag.includes(word)) { // Filters out tiny words like "a", "is", "to" that don't add meaning
        score += 3;
      }
    });
  });

  // Check category
  const normalizedCategory = expert.category.toLowerCase();
  if (normalizedCategory.includes(normalizedTopic) || normalizedTopic.includes(normalizedCategory)) {
    score += 5;
  }

  // Check bio
  const normalizedBio = expert.bio.toLowerCase();
  topicWords.forEach((word) => {
    if (word.length > 2 && normalizedBio.includes(word)) {
      score += 1;
    }
  });

  return score;
}

/**
 * Generates AI insight for why an expert is relevant to the topic
 * This is a mock implementation - in production, we would call a real AI model
 */
function generateAIInsight(expert: Expert, topic: string): string {
  const normalizedTopic = topic.toLowerCase().trim();
  const { category, name, tags, bio } = expert;

  // Find relevant tags
  const relevantTags = tags.filter((tag) =>
    normalizedTopic.includes(tag.toLowerCase()) ||
    tag.toLowerCase().includes(normalizedTopic)
  );

  // Generate contextual insights based on matching
  const insights: string[] = [
    `${name}'s expertise as a ${category} aligns perfectly with ${topic}.`,
    `With a strong background in ${category.toLowerCase()}, ${name} is ideal for ${topic} guidance.`,
    `${name} specializes in ${relevantTags.slice(0, 2).join(' and ')}, making them perfect for ${topic}.`,
    `As a ${category}, ${name} brings valuable insights to ${topic} seekers.`,
    `${name}'s ${expert.rating}★ rating reflects proven success in ${topic}-related areas.`,
    `With expertise in ${relevantTags[0] || category.toLowerCase()}, ${name} is highly recommended for ${topic}.`,
  ];

  // Select insight based on expert ID for consistency
  const insightIndex = expert.id % insights.length;
  return insights[insightIndex];
}

/**
 * POST /api/experts
 * Finds relevant experts based on the provided topic
 */
export async function POST(request: NextRequest): Promise<NextResponse<FindExpertsResponse | ApiErrorResponse>> {
  try {
    // Parse request body
    const body = await request.json() as FindExpertsRequest;

    // Validate input
    if (!body.topic || typeof body.topic !== 'string') {
      return NextResponse.json(
        { error: 'Invalid request', details: 'Topic is required and must be a string' },
        { status: 400 }
      );
    }

    const topic = body.topic.trim();

    if (topic.length === 0) {
      return NextResponse.json(
        { error: 'Invalid request', details: 'Topic cannot be empty' },
        { status: 400 }
      );
    }

    if (topic.length > 100) {
      return NextResponse.json(
        { error: 'Invalid request', details: 'Topic must be less than 100 characters' },
        { status: 400 }
      );
    }

    // Calculate relevance scores for all experts
    const scoredExperts = expertsData.experts.map((expert) => ({
      expert,
      score: calculateRelevanceScore(expert, topic),
    }));

    // Filter experts with score > 0 and sort by score (descending), then by rating
    const relevantExperts = scoredExperts
      .filter(({ score }) => score > 0)
      .sort((a, b) => {
        if (b.score !== a.score) {
          return b.score - a.score;
        }
        return b.expert.rating - a.expert.rating;
      })
      .slice(0, 5) // Return top 5 experts
      .map(({ expert }) => expert);

    // If no relevant experts found, return empty array
    if (relevantExperts.length === 0) {
      return NextResponse.json(
        { experts: [] },
        { status: 200 }
      );
    }

    // Generate AI insights for each expert
    const expertsWithInsights: ExpertWithInsight[] = relevantExperts.map((expert) => ({
      ...expert,
      insight: generateAIInsight(expert, topic),
    }));

    // Return response
    return NextResponse.json(
      { experts: expertsWithInsights },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error processing request:', error);

    return NextResponse.json(
      {
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
