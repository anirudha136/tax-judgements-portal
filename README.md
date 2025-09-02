# Tax Judgements Portal

A modern web application for managing and browsing tax law judgements. This portal provides a comprehensive platform for legal professionals, researchers, and students to access, search, and manage tax-related court judgements.

## Features

### 🔍 **Search & Filter**
- **Text Search**: Search across judgement titles, summaries, and legal provisions
- **Tag-based Filtering**: Filter judgements by relevant tags (GST, Input Tax Credit, etc.)
- **Real-time Results**: Instant filtering and search results

### 📚 **Judgement Management**
- **Comprehensive Details**: Each judgement includes:
  - Title and summary
  - Question of law
  - Legal implications
  - Relevant provisions
  - Tags for categorization
  - External links to full judgements
- **Date-based Sorting**: Latest judgements appear first

### 👨‍💼 **Admin Dashboard**
- **Add/Edit/Delete**: Full CRUD operations for judgement entries
- **Import/Export**: JSON-based data import and export functionality
- **Secure Access**: Protected admin routes with authentication

### 🎨 **Modern UI**
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Clean Interface**: Intuitive and user-friendly design
- **Card-based Layout**: Easy-to-scan judgement cards

## Technology Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Styling**: CSS with modern grid layouts
- **Data Storage**: Local Storage (client-side)
- **Authentication**: Simple session-based auth
- **Deployment**: GitHub Pages

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/anirudha136/tax-judgements-portal.git
   cd tax-judgements-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run deploy` - Deploy to GitHub Pages

## Usage

### For Users
1. **Browse Judgements**: Visit the home page to see all available judgements
2. **Search**: Use the search bar to find specific judgements by keywords
3. **Filter**: Click on tags to filter judgements by category
4. **View Details**: Click on any judgement card to see full details

### For Administrators
1. **Login**: Navigate to `/login` and use admin credentials
2. **Access Dashboard**: Go to `/admin` to manage judgements
3. **Add New Judgement**: Fill out the form with judgement details
4. **Edit/Delete**: Use the action buttons on existing entries
5. **Import/Export**: Use the JSON import/export features for bulk operations

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── FilterBar.tsx   # Search and filter interface
│   ├── JudgementCard.tsx # Individual judgement display
│   └── Navbar.tsx      # Navigation component
├── pages/              # Main application pages
│   ├── Home.tsx        # Judgement listing and search
│   ├── Login.tsx       # Authentication page
│   └── Admin.tsx       # Admin dashboard
├── utils/              # Utility functions
│   ├── auth.ts         # Authentication logic
│   └── storage.ts      # Data persistence
├── types.ts            # TypeScript type definitions
└── App.tsx             # Main application component
```

## Data Model

Each judgement entry contains:
- **id**: Unique identifier
- **title**: Judgement title
- **link**: Optional external link to full judgement
- **summary**: Brief summary of the case
- **questionOfLaw**: Legal question addressed
- **implications**: Practical implications
- **tags**: Array of relevant tags
- **provision**: Specific legal provision
- **date**: Date of judgement or entry

## Deployment

The application is configured for deployment on GitHub Pages:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to GitHub Pages**
   ```bash
   npm run deploy
   ```

The live application is available at: [https://anirudha136.github.io/tax-judgements-portal](https://anirudha136.github.io/tax-judgements-portal)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support, email your-email@example.com or create an issue in the repository.

---

**Built with ❤️ for the legal community**