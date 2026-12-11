import { NextResponse } from 'next/server';

export async function GET() {
  // Demo card only — no live generation import so the build cannot fail.
  // Re-enable generateLiveCard later once the project is stable.
  return NextResponse.json({
    date: new Date().toISOString().split('T')[0],
    source: 'Demo',
    cards: [
      {
        name: 'Core 1',
        unit: 1,
        odds: '-165',
        payout: '$40.15',
        legs: [
          {
            description: 'Top form ML',
            reasoning: 'Strong recent record + matchup edge',
            risks: 'None major',
          },
        ],
        overall_reasoning: 'Highest conviction play on the board',
        risks: 'Low',
      },
      {
        name: 'Core 2',
        unit: 1,
        odds: '+195',
        payout: '$73.75',
        legs: [
          {
            description: 'Value multi-leg',
            reasoning: 'Price exceeds model expectation',
            risks: 'One closer matchup',
          },
        ],
        overall_reasoning: 'Solid upside',
        risks: 'Moderate',
      },
    ],
    notes: 'Demo card. Live generation can be re-enabled later.',
  });
}
