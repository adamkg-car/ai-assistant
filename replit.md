# AI Chat Assistant Portal

## Overview
An Angular-based web application portal for an AI chat assistant. The application provides a clean, minimalist interface for users to submit queries and receive intelligent responses in various formats including text, tables, and charts.

## Project Architecture

### Technology Stack
- **Frontend Framework**: Angular 17+ (Standalone Components)
- **Language**: TypeScript
- **Styling**: CSS with custom minimalist design
- **Charting**: Chart.js with ng2-charts
- **HTTP Client**: Angular HttpClient for API communication

### Project Structure
```
src/
├── app/
│   ├── components/
│   │   ├── query-input/          # User input component
│   │   ├── response-display/     # Main response orchestrator
│   │   ├── text-response/        # Text display component
│   │   ├── table-response/       # Table rendering component
│   │   └── chart-response/       # Chart visualization component
│   ├── services/
│   │   └── api.service.ts        # HTTP service for backend communication
│   ├── models/
│   │   └── response.model.ts     # TypeScript interfaces and types
│   ├── app.component.*           # Root component
│   ├── app.config.ts             # Application configuration
│   └── app.routes.ts             # Routing configuration
├── styles.css                     # Global styles
└── index.html                     # Main HTML file
```

## Features

### Current Implementation
1. **Query Input Interface**
   - Clean textarea for user queries
   - Submit button with loading states
   - Enter key to submit (Shift+Enter for new line)
   - Disabled state during processing

2. **Dynamic Response Rendering**
   - Automatic format detection based on backend response
   - Support for three response types: text, table, chart
   - Type badges for visual identification
   - Smooth animations and transitions

3. **Text Response**
   - Pre-formatted text display
   - Word wrapping for long content

4. **Table Response**
   - Dynamic headers and rows
   - Gradient header styling
   - Hover effects on rows
   - Responsive design

5. **Chart Visualization**
   - Bar charts and line charts
   - Customizable datasets
   - Interactive Chart.js integration
   - Configurable colors and labels

6. **Conversation History**
   - Previous query-response pairs
   - Chronological display
   - Visual separation from current response

7. **Error Handling**
   - User-friendly error messages
   - Shake animation for errors
   - Console logging for debugging

### API Integration
The application uses an HTTP service (`ApiService`) to communicate with the backend. Currently includes:
- Mock response generation for testing
- Real API endpoint configuration at `/api/query`
- Comprehensive error handling

### Response Format
The backend should return responses in this format:
```typescript
{
  type: 'text' | 'table' | 'chart',
  data: {
    // For text:
    content: string
    
    // For table:
    headers: string[],
    rows: any[][]
    
    // For chart:
    chartType: 'bar' | 'line',
    labels: string[],
    datasets: [{
      label: string,
      data: number[],
      backgroundColor?: string,
      borderColor?: string
    }],
    title?: string
  }
}
```

## Design Philosophy
- **Minimalist**: Clean interface with subtle gradients and animations
- **Intuitive**: Simple query/response flow without complex navigation
- **Responsive**: Adapts to different screen sizes
- **Accessible**: Proper contrast ratios and semantic HTML

## Development

### Running the Application
The Angular development server is configured to run on:
- Host: 0.0.0.0
- Port: 5000
- Command: `npm start`

### Key Configuration
- `angular.json`: Angular workspace configuration with dev server settings
- `tsconfig.json`: TypeScript compiler options with strict mode
- `package.json`: Dependencies and build scripts

## Recent Changes
- **2025-10-23**: Initial project setup and implementation
  - Created Angular project structure with standalone components
  - Implemented all core components (query input, response display, text, table, chart)
  - Integrated Chart.js for visualizations
  - Applied minimalist styling with gradient header
  - Configured development server with proper host settings
  - Added mock API service for testing

## Notes
- The application currently uses mock data for testing
- To connect to a real backend, update the `apiUrl` in `api.service.ts`
- The dev server is configured to accept connections from all hosts for Replit compatibility
