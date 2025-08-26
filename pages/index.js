import { useState, useEffect } from 'react'
import Head from 'next/head'
import styles from '../styles/Dashboard.module.css'

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [filters, setFilters] = useState({
    petType: 'All Types',
    ageRange: 10,
    vaccinationStatus: 'All',
    healthCondition: 'All'
  })

  useEffect(() => {
    // Fetch dashboard data from API
    fetch('/api/dashboard-data')
      .then(res => res.json())
      .then(data => setDashboardData(data))
      .catch(err => console.error('Error fetching data:', err))
  }, [])

  if (!dashboardData) {
    return <div className={styles.loading}>Loading Dashboard...</div>
  }

  return (
    <>
      <Head>
        <title>Premium Pet Adoption Analytics Dashboard</title>
        <meta name="description" content="Advanced Data Analytics for Pet Adoption Success" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h1>🐾 Premium Pet Adoption Analytics Dashboard</h1>
          <p>Advanced Data Analytics for Pet Adoption Success</p>
        </div>
        
        {/* Filter Panel */}
        <div className={styles.filterPanel}>
          <div className={styles.filterRow}>
            <div className={styles.filterItem}>
              <label className={styles.filterLabel}>PET TYPE</label>
              <select 
                className={styles.filterInput}
                value={filters.petType}
                onChange={(e) => setFilters({...filters, petType: e.target.value})}
              >
                <option>All Types</option>
                <option>Dog</option>
                <option>Cat</option>
                <option>Bird</option>
                <option>Rabbit</option>
              </select>
            </div>
            
            <div className={styles.filterItem}>
              <label className={styles.filterLabel}>AGE RANGE (YEARS)</label>
              <input 
                type="range" 
                className={styles.filterInput}
                min="0" 
                max="20" 
                value={filters.ageRange}
                onChange={(e) => setFilters({...filters, ageRange: e.target.value})}
              />
              <span className={styles.rangeValue}>{filters.ageRange} years</span>
            </div>
            
            <div className={styles.filterItem}>
              <label className={styles.filterLabel}>VACCINATION STATUS</label>
              <select 
                className={styles.filterInput}
                value={filters.vaccinationStatus}
                onChange={(e) => setFilters({...filters, vaccinationStatus: e.target.value})}
              >
                <option>All</option>
                <option>Vaccinated</option>
                <option>Not Vaccinated</option>
              </select>
            </div>
            
            <div className={styles.filterItem}>
              <label className={styles.filterLabel}>HEALTH CONDITION</label>
              <select 
                className={styles.filterInput}
                value={filters.healthCondition}
                onChange={(e) => setFilters({...filters, healthCondition: e.target.value})}
              >
                <option>All</option>
                <option>Healthy</option>
                <option>Health Issues</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* Tabs */}
        <div className={styles.tabs}>
          <ul className={styles.tabList}>
            <li 
              className={`${styles.tabItem} ${activeTab === 'overview' ? styles.active : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              📊 Overview
            </li>
            <li 
              className={`${styles.tabItem} ${activeTab === 'adoption-rates' ? styles.active : ''}`}
              onClick={() => setActiveTab('adoption-rates')}
            >
              🏆 Adoption Rates
            </li>
            <li 
              className={`${styles.tabItem} ${activeTab === 'trends' ? styles.active : ''}`}
              onClick={() => setActiveTab('trends')}
            >
              📈 Trends
            </li>
            <li 
              className={`${styles.tabItem} ${activeTab === 'insights' ? styles.active : ''}`}
              onClick={() => setActiveTab('insights')}
            >
              💡 Insights
            </li>
          </ul>
        </div>
        
        {/* Tab Content */}
        <div className={styles.tabContent}>
          {activeTab === 'overview' && (
            <div className={styles.overviewTab}>
              {/* Key Metrics */}
              <div className={styles.metricsGrid}>
                <div className={styles.metricCard}>
                  <div className={styles.metricIcon}>🐾</div>
                  <div className={styles.metricValue}>{dashboardData.metrics.totalPets.toLocaleString()}</div>
                  <div className={styles.metricLabel}>Total Pets</div>
                </div>
                
                <div className={styles.metricCard}>
                  <div className={styles.metricIcon}>❤️</div>
                  <div className={styles.metricValue}>{dashboardData.metrics.adoptionRate}%</div>
                  <div className={styles.metricLabel}>Adoption Rate</div>
                </div>
                
                <div className={styles.metricCard}>
                  <div className={styles.metricIcon}>💉</div>
                  <div className={styles.metricValue}>{dashboardData.metrics.vaccinationRate}%</div>
                  <div className={styles.metricLabel}>Vaccination Rate</div>
                </div>
                
                <div className={styles.metricCard}>
                  <div className={styles.metricIcon}>💰</div>
                  <div className={styles.metricValue}>${dashboardData.metrics.avgAdoptionFee}</div>
                  <div className={styles.metricLabel}>Avg. Adoption Fee</div>
                </div>
              </div>
              
              {/* Charts */}
              <div className={styles.chartsGrid}>
                <div className={styles.chartContainer}>
                  <div className={styles.chartTitle}>
                    <span className={styles.chartIcon}>🏆</span>
                    Pet Type vs Adoption Rate
                  </div>
                  <div className={styles.chartPlaceholder}>
                    Interactive Chart: Pet Type vs Adoption Rate
                  </div>
                </div>
                
                <div className={styles.chartContainer}>
                  <div className={styles.chartTitle}>
                    <span className={styles.chartIcon}>💉</span>
                    Vaccination vs Adoption Rate
                  </div>
                  <div className={styles.chartPlaceholder}>
                    Interactive Chart: Vaccination vs Adoption Rate
                  </div>
                </div>
                
                <div className={styles.chartContainer}>
                  <div className={styles.chartTitle}>
                    <span className={styles.chartIcon}>🏥</span>
                    Health vs Adoption Rate
                  </div>
                  <div className={styles.chartPlaceholder}>
                    Interactive Chart: Health vs Adoption Rate
                  </div>
                </div>
              </div>
              
              {/* Insights Section */}
              <div className={styles.insightsSection}>
                <div className={styles.insightsTitle}>
                  <span>💡</span>
                  Key Insights & Recommendations
                </div>
                
                <div className={styles.insightsGrid}>
                  {dashboardData.insights.map((insight, index) => (
                    <div key={index} className={styles.insightCard}>
                      <div className={styles.insightCardTitle}>
                        <span>{insight.icon}</span>
                        {insight.title}
                      </div>
                      <div className={styles.insightText}>
                        {insight.text.replace(insight.highlight, '')}
                        <span className={styles.insightHighlight}>{insight.highlight}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'adoption-rates' && (
            <div className={styles.adoptionRatesTab}>
              <h2>Adoption Rates Analysis</h2>
              <p>This tab will contain detailed adoption rate charts and analysis.</p>
            </div>
          )}
          
          {activeTab === 'trends' && (
            <div className={styles.trendsTab}>
              <h2>Trends Analysis</h2>
              <p>This tab will contain trend analysis and factor combination charts.</p>
            </div>
          )}
          
          {activeTab === 'insights' && (
            <div className={styles.insightsTab}>
              <h2>Detailed Insights</h2>
              <p>This tab will contain comprehensive insights and recommendations.</p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
