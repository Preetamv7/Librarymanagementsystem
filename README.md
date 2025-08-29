# Library Management System

A modern, responsive React TypeScript frontend application for managing library operations built with Vite.

## Features

- **📚 Book Management**: Add, edit, delete, and search books with detailed information
- **👥 User Management**: Manage librarians and library members
- **📖 Borrowing System**: Track book borrowing and returns with due dates
- **📊 Dashboard**: Real-time statistics and library overview
- **🔍 Advanced Search**: Filter books by title, author, genre, and availability
- **📱 Responsive Design**: Works seamlessly on desktop and mobile devices
- **🔔 Notifications**: User-friendly feedback system
- **💾 Local Storage**: Data persistence without backend dependency

## Tech Stack

- **React 19** - Modern UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons
- **Date-fns** - Date manipulation library
- **React Hook Form** - Form handling
- **CSS Modules** - Scoped styling

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd librarymanagement
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built application will be in the `dist` folder.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout wrapper
│   ├── Navigation.tsx  # Navigation sidebar
│   └── Notifications.tsx # Toast notifications
├── pages/              # Page components
│   ├── Dashboard.tsx   # Dashboard with statistics
│   ├── Books.tsx      # Book management page
│   └── Users.tsx      # User management page
├── context/            # React context providers
│   └── LibraryContext.tsx # Main application state
├── hooks/              # Custom React hooks
│   └── useLibrary.ts  # Library context hook
├── types/              # TypeScript type definitions
│   └── index.ts       # All interface definitions
├── utils/              # Utility functions
│   ├── storage.ts     # Local storage service
│   └── sampleData.ts  # Sample data for demo
└── App.tsx            # Main application component
```

## Usage

### Dashboard
- View library statistics and metrics
- See recent borrowing activity
- Track popular books
- Monitor overdue items

### Book Management
- Add new books with comprehensive details
- Search and filter books by various criteria
- Edit book information
- Delete books from the collection
- View availability status

### User Management
- Register new library members
- Manage librarian accounts
- View user borrowing history
- Update user information

### Borrowing System
- Check out books to members
- Track due dates and returns
- Handle book renewals
- Calculate overdue fines

## Data Storage

The application uses browser localStorage for data persistence. All data is stored locally and will persist between sessions. The application includes sample data for demonstration purposes.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Future Enhancements

- [ ] Backend API integration
- [ ] User authentication system
- [ ] Book reservation system
- [ ] Advanced reporting features
- [ ] Email notifications
- [ ] Barcode scanning support
- [ ] Multi-library support
- [ ] Book recommendations
- [ ] Fine payment system
- [ ] Export functionality

## Support

For support, please open an issue in the repository or contact the development team.
