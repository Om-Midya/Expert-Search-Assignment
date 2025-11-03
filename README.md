# Smart Expert Discovery Platform

A Next.js application that helps users discover relevant experts based on their topics of interest, powered by AI-generated insights.

## Features

- **Smart Search**: Find experts by entering any topic or skill
- **AI Insights**: Get AI-generated explanations for why each expert matches your search
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Results**: Fast API responses with optimized search algorithm
- **Error Handling**: Graceful error states and loading indicators
- **Type-Safe**: Built with TypeScript for better development experience

## Tech Stack

- **Frontend**: Next.js 16, React, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Data**: JSON file-based storage

## Project Structure

```text
expert-discovery/
├── app/
│   ├── api/
│   │   └── experts/
│   │       └── route.ts          # API endpoint for expert search
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Main page with search UI
├── components/
│   ├── ExpertCard.tsx             # Expert card component
│   ├── LoadingSpinner.tsx         # Loading state component
│   ├── ErrorMessage.tsx           # Error state component
│   └── EmptyState.tsx             # Empty state component
├── types/
│   └── expert.ts                  # TypeScript type definitions
├── data.json                      # Expert database
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
cd expert-discovery
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## API Documentation

### POST /api/experts

Finds relevant experts based on the provided topic.

**Request Body:**

```json
{
  "topic": "fitness"
}
```

**Success Response (200):**

```json
{
  "experts": [
    {
      "id": 2,
      "name": "Priya Sharma",
      "category": "Fitness Trainer",
      "bio": "Certified fitness trainer specializing in yoga, strength training, and nutrition.",
      "rating": 4.9,
      "location": "Mumbai, India",
      "tags": ["fitness", "yoga", "health", "nutrition", "wellness"],
      "insight": "Priya Sharma specializes in fitness, making them perfect for fitness."
    }
  ]
}
```

**Error Response (400):**

```json
{
  "error": "Invalid request",
  "details": "Topic is required and must be a string"
}
```

## Key Features Explained

### 1. Smart Relevance Algorithm

The API uses a sophisticated scoring system to find the most relevant experts:

- **Tag Matching**: Exact and partial matches with expert tags
- **Category Matching**: Checks if the topic relates to the expert's category
- **Bio Analysis**: Searches for topic keywords in expert descriptions
- **Rating-based Sorting**: When scores are equal, higher-rated experts appear first
- **Empty Results**: Returns empty array when no experts match (better UX than showing random experts)

### 2. AI Insight Generation

Each expert result includes an AI-generated insight explaining why they're relevant to your search. This is currently a mock implementation that generates contextual insights based on expert data.

### 3. Component Architecture

The application follows React best practices:

- **Separation of Concerns**: UI components are isolated and reusable
- **Type Safety**: All components use TypeScript interfaces
- **State Management**: Clean useState hooks for managing application state
- **Error Boundaries**: Proper error handling and user feedback

### 4. Responsive Design

Built with Tailwind CSS for a mobile-first, responsive experience:

- Fluid typography and spacing
- Adaptive grid layouts
- Touch-friendly interactive elements

## Development Best Practices Used

1. **TypeScript**: Full type safety across the application
2. **API Validation**: Input validation and error handling
3. **Component Reusability**: Modular, reusable UI components
4. **Clean Code**: Well-documented functions with JSDoc comments
5. **Loading States**: User feedback during async operations
6. **Error Handling**: Graceful error messages with retry options
7. **Accessibility**: Semantic HTML and ARIA-friendly components

## Testing the Application

### Manual Testing Checklist

- ✅ Search for "fitness" - should return fitness trainers and nutrition experts
- ✅ Search for "career growth" - should return career coaches and business consultants
- ✅ Search for "astrology" - should return astrologers
- ✅ Empty search - should show validation error
- ✅ Loading state - should display spinner during API call
- ✅ Mobile responsiveness - should work on all screen sizes

### Example Test Commands

```bash
# Test fitness search
curl -X POST http://localhost:3000/api/experts \
  -H "Content-Type: application/json" \
  -d '{"topic": "fitness"}'

# Test career growth search
curl -X POST http://localhost:3000/api/experts \
  -H "Content-Type: application/json" \
  -d '{"topic": "career growth"}'

# Test error handling (empty topic)
curl -X POST http://localhost:3000/api/experts \
  -H "Content-Type: application/json" \
  -d '{"topic": ""}'
```

## Future Enhancements

- Integration with real GenAI models (OpenAI, Anthropic Claude)
- User authentication and personalized recommendations
- Expert profiles with detailed information
- Booking/consultation scheduling
- User reviews and ratings
- Advanced filtering (location, rating, price)
- Database integration (PostgreSQL, MongoDB)
- Search history and saved experts
- Real-time chat with experts

## License

MIT

## Author

Built with Next.js and best practices in mind.
