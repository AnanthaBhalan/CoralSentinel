# Coral Sentinel AR

A hardware-free simulation MVP for coral bleaching prediction and underwater AR diver verification system.

## Concept

Coral Sentinel AR demonstrates a complete "Predict-to-Verify" workflow for coral reef conservation:

1. **Coral Sentinel** - AI-powered prediction engine that identifies high-risk coral bleaching zones
2. **Subsea AR** - Diver-facing underwater HUD that guides verification missions
3. **Mission Control** - Central dashboard for monitoring, planning, and analysis

The system predicts where coral bleaching may occur, sends divers to verify predictions, and compares observed vs expected outcomes to improve the AI model.

## Workflow

1. **Dashboard Analysis** - View reef zones with bleaching risk scores, environmental data, and alert levels
2. **Mission Deployment** - Select high-risk zones and deploy divers for field verification
3. **Underwater Navigation** - Diver uses AR HUD to navigate to coral hotspots and log observations
4. **Field Verification** - Inspect coral colonies and mark them as Healthy/Stressed/Bleached
5. **Data Sync** - Compare predicted vs observed outcomes and update the system

## What's Simulated vs Real

### ✅ Real (Functional)
- Complete user interface with smooth transitions
- Interactive reef zone selection and mission deployment
- Underwater AR HUD simulation with real-time telemetry
- Coral hotspot inspection and data logging
- Verification analysis and reporting
- Responsive design and animations

### 🎭 Simulated (Mock Data)
- All reef zones, coordinates, and environmental readings
- Coral bleaching predictions and risk assessments
- Diver telemetry (depth, heading, temperature, visibility)
- Mission data and verification results
- AI model accuracy and confidence scores

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom ocean-themed design
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React
- **Data**: Mock JSON data structures (no backend required)

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd coral-sentinel-ar
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   └── page.tsx              # Main application entry point
├── components/
│   ├── MissionControlDashboard.tsx  # Mission control interface
│   ├── DiverHUD.tsx          # Underwater AR simulation
│   └── VerificationPanel.tsx # Mission results and analysis
├── data/
│   └── mockData.ts           # Mock reef zones, missions, and hotspots
└── types/
    └── index.ts              # TypeScript type definitions
```

## Features

### Mission Control Dashboard
- Real-time reef zone monitoring with risk assessment
- Environmental data visualization (SST, salinity, chlorophyll, visibility)
- Active mission tracking and species threat alerts
- Interactive zone selection for mission deployment

### Diver HUD Simulation
- Full-screen underwater environment with particle effects
- Real-time telemetry display (depth, heading, temperature, visibility)
- AR-style coral hotspot markers with risk indicators
- Interactive inspection interface with condition logging
- Mission timer and progress tracking

### Verification & Feedback Panel
- Comprehensive mission analysis and reporting
- Predicted vs observed risk comparison
- Coral condition breakdown and validation confidence
- Actionable recommendations based on field data
- Export functionality for mission reports

## Design System

- **Colors**: Deep ocean blues, cyan accents, coral orange for alerts
- **Typography**: Clean, modern sans-serif for readability
- **Animations**: Subtle transitions and micro-interactions
- **Layout**: Responsive grid system with glassmorphism effects
- **Theme**: Dark mode optimized for underwater aesthetics

## Usage Guide

1. **Start at Dashboard**: Review reef zones and identify high-risk areas
2. **Select Zone**: Click on any reef zone to view mission details
3. **Deploy Diver**: Click "Deploy Diver" to enter underwater simulation
4. **Navigate**: Use the AR HUD to locate and inspect coral hotspots
5. **Log Data**: Click hotspots to record coral conditions
6. **Complete Mission**: Return to surface and view verification results
7. **Sync Data**: Review analysis and start new missions

## Customization

### Adding New Reef Zones
Edit `src/data/mockData.ts` to add new zones:
```typescript
{
  id: 'zone-new',
  name: 'Your Reef Name',
  latitude: 0.00,
  longitude: 0.00,
  bleachingRisk: 50,
  // ... other properties
}
```

### Modifying Risk Calculations
Update the risk assessment logic in `src/components/VerificationPanel.tsx` to change how observed risk is calculated from inspection data.

### Styling Changes
Modify Tailwind classes in component files or update `tailwind.config.js` for global theme changes.

## Deployment

### Vercel (Recommended)
1. Push code to GitHub repository
2. Connect repository to Vercel
3. Deploy automatically on push

### Other Platforms
```bash
npm run build
npm start
```

The built application will be in the `.next` folder.

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Marine conservation researchers and divers who inspired this concept
- Coral reef monitoring organizations worldwide
- Next.js team for the excellent framework
- Framer Motion for smooth animations
