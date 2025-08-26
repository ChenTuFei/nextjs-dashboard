// API route for dashboard data

export default function handler(req, res) {
  // Sample data for the dashboard
  const dashboardData = {
    metrics: {
      totalPets: 2007,
      adoptionRate: 32.1,
      vaccinationRate: 78.3,
      avgAdoptionFee: 245
    },
    petTypeData: [
      { type: 'Dog', adoptionRate: 46.4 },
      { type: 'Bird', adoptionRate: 30.2 },
      { type: 'Cat', adoptionRate: 28.7 },
      { type: 'Rabbit', adoptionRate: 25.4 }
    ],
    vaccinationData: [
      { status: 'Vaccinated', adoptionRate: 42.1 },
      { status: 'Not Vaccinated', adoptionRate: 11.2 }
    ],
    healthData: [
      { condition: 'Healthy', adoptionRate: 38.5 },
      { condition: 'Health Issues', adoptionRate: 9.6 }
    ],
    insights: [
      {
        title: 'Vaccination Impact',
        icon: '🏥',
        text: 'Vaccinated pets have 42.1% higher adoption rate than non-vaccinated pets.',
        highlight: '42.1%'
      },
      {
        title: 'Pet Type Preference',
        icon: '🐕',
        text: 'Dogs show highest adoption rate at 46.4%, while rabbits have lowest at 25.4%.',
        highlight: '46.4%'
      },
      {
        title: 'Age Factor',
        icon: '📊',
        text: 'Young pets (under 1 year) have 44.9% higher adoption rate than senior pets.',
        highlight: '44.9%'
      }
    ]
  }

  res.status(200).json(dashboardData)
}
