import { useEffect, useState } from 'react';

import api from '../services/api';

const Results = () => {

  const [results, setResults] = useState([]);
  const [groupResults, setGroupResults] = useState([]);

  useEffect(() => {

    // Fetch individual results
    api.get('/results').then(res => setResults(res.data || []))
      .catch(err => console.error('Failed to fetch individual results:', err));

    // Fetch group results
    api.get('/results/groups').then(res => setGroupResults(res.data || []))
      .catch(err => console.error('Failed to fetch group results:', err));

  }, []);

  // Combine and group all results by year
  const allResults = [...results, ...groupResults];
  const groupedResults = allResults.reduce((acc, result) => {
    const year = result.year || 'Unknown';
    if (!acc[year]) {
      acc[year] = {
        individual: [],
        groups: []
      };
    }
    
    // Check if it's a group result (has teamName and members array)
    if (result.teamName && result.members) {
      acc[year].groups.push(result);
    } else {
      acc[year].individual.push(result);
    }
    return acc;
  }, {});

  return (

    <div style={{ 
      padding: '2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif'
    }}>

      <h1 style={{ 
        fontSize: '2.5rem', 
        marginBottom: '2rem',
        color: '#2c3e50',
        textAlign: 'center',
        fontWeight: 'bold'
      }}>
        🏆 Sports Results
      </h1>

      {Object.keys(groupedResults).length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '3rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '10px',
          color: '#6c757d'
        }}>
          <h3>No Results Available</h3>
          <p>Results will be displayed here once they are added by the administrator.</p>
        </div>
      ) : (
        Object.entries(groupedResults)
          .sort(([a], [b]) => b - a) // Sort years in descending order
          .map(([year, yearResults]) => (
            <div key={year} style={{ marginBottom: '3rem' }}>
              <h2 style={{ 
                fontSize: '1.8rem',
                marginBottom: '1rem',
                color: '#0f3b2e',
                borderBottom: '3px solid #0f3b2e',
                paddingBottom: '0.5rem'
              }}>
                Year: {year}
              </h2>

              {/* Individual Results */}
              {yearResults.individual.length > 0 && (
                <div style={{ marginBottom: '2rem' }}>
                  <h3 style={{ 
                    fontSize: '1.3rem',
                    marginBottom: '1rem',
                    color: '#2c3e50',
                    fontWeight: '600'
                  }}>
                    🏅 Individual Results
                  </h3>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '1.5rem'
                  }}>
                    {yearResults.individual.map(result => (
                      <div 
                        key={result._id}
                        style={{
                          backgroundColor: '#fff',
                          border: '2px solid #e9ecef',
                          borderRadius: '12px',
                          padding: '1.5rem',
                          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                          transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.transform = 'translateY(-5px)';
                          e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
                        }}
                      >
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          marginBottom: '1rem'
                        }}>
                          <span style={{
                            fontSize: '2rem',
                            marginRight: '1rem'
                          }}>
                            {result.medal === 'Gold' ? '🥇' : result.medal === 'Silver' ? '🥈' : '🥉'}
                          </span>
                          <div>
                            <h3 style={{
                              margin: 0,
                              fontSize: '1.2rem',
                              fontWeight: 'bold',
                              color: '#2c3e50'
                            }}>
                              {result.name}
                            </h3>
                            <p style={{
                              margin: '0.25rem 0',
                              color: '#6c757d',
                              fontSize: '0.9rem'
                            }}>
                              {result.event}
                            </p>
                          </div>
                        </div>
                        
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          paddingTop: '1rem',
                          borderTop: '1px solid #e9ecef'
                        }}>
                          <span style={{
                            background: result.medal === 'Gold' ? '#ffd700' : 
                                       result.medal === 'Silver' ? '#c0c0c0' : '#cd7f32',
                            color: '#fff',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '20px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                          }}>
                            {result.medal} Medal
                          </span>
                          
                          {result.imageUrl && (
                            <a 
                              href={result.imageUrl} 
                              target="_blank" 
                              rel="noreferrer"
                              style={{
                                color: '#007bff',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '500'
                              }}
                            >
                              📷 View Photo
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Group Results */}
              {yearResults.groups.length > 0 && (
                <div>
                  <h3 style={{ 
                    fontSize: '1.3rem',
                    marginBottom: '1rem',
                    color: '#2c3e50',
                    fontWeight: '600'
                  }}>
                    🧑‍🤝‍🧑 Team Results
                  </h3>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                    gap: '1.5rem'
                  }}>
                    {yearResults.groups.map(result => (
                      <div 
                        key={result._id}
                        style={{
                          backgroundColor: '#fff',
                          border: '2px solid #e9ecef',
                          borderRadius: '12px',
                          padding: '1.5rem',
                          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                          transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.transform = 'translateY(-5px)';
                          e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
                        }}
                      >
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          marginBottom: '1rem'
                        }}>
                          <span style={{
                            fontSize: '2rem',
                            marginRight: '1rem'
                          }}>
                            {result.medal === 'Gold' ? '🥇' : result.medal === 'Silver' ? '🥈' : '🥉'}
                          </span>
                          <div>
                            <h3 style={{
                              margin: 0,
                              fontSize: '1.2rem',
                              fontWeight: 'bold',
                              color: '#2c3e50'
                            }}>
                              🏆 {result.teamName}
                            </h3>
                            <p style={{
                              margin: '0.25rem 0',
                              color: '#6c757d',
                              fontSize: '0.9rem'
                            }}>
                              {result.event}
                            </p>
                          </div>
                        </div>

                        <div style={{
                          marginBottom: '1rem',
                          padding: '0.75rem',
                          backgroundColor: '#f8f9fa',
                          borderRadius: '8px'
                        }}>
                          <p style={{
                            margin: '0 0 0.5rem 0',
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            color: '#495057'
                          }}>
                            Team Members:
                          </p>
                          <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '0.5rem'
                          }}>
                            {result.members && result.members.map((member, i) => (
                              <span key={i} style={{
                                background: '#007bff',
                                color: '#fff',
                                padding: '0.25rem 0.5rem',
                                borderRadius: '12px',
                                fontSize: '0.8rem',
                                fontWeight: '500'
                              }}>
                                {member}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          paddingTop: '1rem',
                          borderTop: '1px solid #e9ecef'
                        }}>
                          <span style={{
                            background: result.medal === 'Gold' ? '#ffd700' : 
                                       result.medal === 'Silver' ? '#c0c0c0' : '#cd7f32',
                            color: '#fff',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '20px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                          }}>
                            {result.medal} Medal
                          </span>
                          
                          {result.imageUrl && (
                            <a 
                              href={result.imageUrl} 
                              target="_blank" 
                              rel="noreferrer"
                              style={{
                                color: '#007bff',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '500'
                              }}
                            >
                              📷 View Photo
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
      )}

    </div>

  );

};

export default Results;