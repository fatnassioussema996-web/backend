# Auto-nojumes — Aluminium Carports & Bin Shelters

Website for a company that designs, manufactures, and installs aluminium carports and bin shelters for Baltic and Nordic markets.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3.x
- **Animations:** Framer Motion
- **Font:** Inter (via next/font)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

If you encounter port conflicts or file permission errors:

```bash
# Clean build cache and restart
npm run dev:clean

# Or manually clean first
npm run clean
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser (or the port shown in terminal).

### Troubleshooting

#### Port 3000 is already in use

If port 3000 is occupied, Next.js will automatically use the next available port (3001, 3002, etc.).

To check what's using port 3000:
```powershell
.\scripts\check-port.ps1
```

To kill all Node.js processes:
```powershell
.\scripts\kill-node.ps1
```

Or on Windows (batch):
```cmd
scripts\kill-node.bat
```

#### EPERM Error (Permission denied on .next/trace)

This usually happens when:
- Previous Next.js process didn't exit cleanly
- File is locked by antivirus or Windows

Solutions:
1. Clean the `.next` folder:
   ```bash
   npm run clean
   ```

2. Kill all Node.js processes (see above)

3. If problem persists, try:
   ```bash
   npm run clean:all
   ```

4. Restart your terminal/IDE

### Build for Production

```bash
npm run build
npm start
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run dev:clean` - Clean cache and start dev server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run clean` - Remove `.next` folder
- `npm run clean:all` - Remove `.next` and cache folders

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── carports/           # Carports catalog & detail
│   ├── order/              # Order form page
│   └── contact/            # Contact form page
├── components/
│   ├── ui/                 # Base UI components
│   ├── animations/         # Animation components
│   ├── layout/              # Layout components (Header, Footer)
│   ├── home/                # Home page sections
│   └── carports/            # Carport-specific components
├── data/                   # Static data (carports, projects, etc.)
├── lib/                    # Utilities and helpers
├── scripts/                 # Utility scripts (kill processes, check ports)
└── types/                  # TypeScript type definitions
```

## Features

- ✅ Mobile-first responsive design
- ✅ Optimized images with next/image
- ✅ Smooth animations with Framer Motion
- ✅ Type-safe with TypeScript
- ✅ SEO-friendly with metadata API
- ✅ Performance optimized (Server Components by default)

## Design System

### Colors

- Background: `#FAFBFD`
- Text Primary: `#1E2328`
- Text Secondary: `#6A7280`
- Border: `#E5E9EF`
- Primary CTA: `#66C84E`

### Typography

- Font: Inter
- Sizes: Mobile-first, scales up for desktop

### Spacing

- 8pt spacing system (multiples of 4/8)

## Development

### Code Style

- TypeScript strict mode
- ESLint with Next.js config
- Prefer Server Components
- Use `'use client'` only when needed (animations, interactivity)

### Adding New Pages

1. Create a new folder in `app/`
2. Add `page.tsx` with metadata export
3. Use Server Components by default

### Adding New Components

1. Place in appropriate folder under `components/`
2. Use TypeScript interfaces for props
3. Mark with `'use client'` if using hooks or browser APIs

## Next Steps

- [ ] Implement Order form with React Hook Form
- [ ] Implement Contact form
- [ ] Add i18n support (next-intl)
- [ ] Add form validation and submission
- [ ] Add reCAPTCHA/hCaptcha
- [ ] Add analytics
- [ ] Add legal pages (Privacy, Terms, etc.)

## License

Private project.
