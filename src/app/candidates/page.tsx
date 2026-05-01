"use client";

import { useState } from 'react';
import styles from './candidates.module.css';
import { MoreVertical, X, Sparkles, ChevronDown } from 'lucide-react';
import RadarChart from '@/components/RadarChart';

// Mock Data matching the image style
const mockCandidates = [
  { id: 1, name: 'Alice C.', title: 'Frontend Developer', skills: ['React', 'React js', 'AI'], radar: [70, 85, 60, 90, 80] },
  { id: 2, name: 'Carol E.', title: 'Backend Developer', skills: ['React', 'Node js', 'AI'], radar: [60, 90, 50, 70, 85] },
  { id: 3, name: 'Bob B.', title: 'Fullstack Engineer', skills: ['Vue', 'Node js', 'AI'], radar: [80, 70, 80, 60, 75] },
  { id: 4, name: 'Bob D.', title: 'Data Scientist', skills: ['Python', 'SQL', 'AI'], radar: [90, 60, 95, 50, 70] },
  { id: 5, name: 'David F.', title: 'DevOps Engineer', skills: ['AWS', 'Docker', 'AI'], radar: [50, 80, 70, 85, 90] },
  { id: 6, name: 'Eve A.', title: 'UI/UX Designer', skills: ['Figma', 'React', 'AI'], radar: [85, 60, 50, 90, 75] },
];

export default function CandidatesPage() {
  const [selectedCandidateId, setSelectedCandidateId] = useState<number>(1);
  const selectedCandidate = mockCandidates.find(c => c.id === selectedCandidateId) || mockCandidates[0];

  return (
    <div className={styles.container}>
      {/* Header Area */}
      <header className={styles.header}>
        <h1 className={styles.title}>Candidates</h1>
        <div className={styles.dateRange}>
          1 Jan 2014 - 11 Jan 2024 <ChevronDown size={14} />
        </div>
      </header>

      {/* Filters */}
      <div className={styles.filters}>
        <select className={styles.filterSelect}><option>Skills</option></select>
        <select className={styles.filterSelect}><option>Matching Score</option></select>
        <select className={styles.filterSelect}><option>Source</option></select>
        <select className={styles.filterSelect}><option>Stage</option></select>
      </div>

      {/* Subheader */}
      <div className={styles.subheader}>
        <div className={styles.applicantCount}>
          <input type="checkbox" defaultChecked />
          All applicants: (37)
        </div>
        <select className={styles.viewToggle}>
          <option>Kanban board</option>
          <option>List view</option>
        </select>
      </div>

      {/* Main Content Layout */}
      <div className={styles.mainLayout}>
        
        {/* Left Side: Cards Grid */}
        <div className={styles.gridSection}>
          <div className={styles.cardsGrid}>
            {mockCandidates.map((candidate) => (
              <div 
                key={candidate.id} 
                className={`${styles.candidateCard} ${selectedCandidateId === candidate.id ? styles.selected : ''}`}
                onClick={() => setSelectedCandidateId(candidate.id)}
              >
                <div className={styles.cardHeader}>
                  <div className={styles.avatar}>{candidate.name.charAt(0)}</div>
                  <div className={styles.cardNameInfo}>
                    <div className={styles.cardName}>{candidate.name}</div>
                  </div>
                  <button className={styles.optionsButton}><MoreVertical size={16} /></button>
                </div>
                
                <div className={styles.chartTitle}>Match Radar Chart</div>
                <RadarChart data={candidate.radar} size={85} />
                
                <div className={styles.skillsContainer}>
                  <div className={styles.skillsLabel}>Key Skills</div>
                  <div className={styles.skillsTags}>
                    {candidate.skills.map((skill, idx) => (
                      <span key={idx} className={`${styles.skillTag} ${idx === 1 ? styles.green : ''}`}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Action Bar */}
          <div className={styles.multiActionBar}>
            <div className={styles.actionGroups}>
              <div className={styles.actionBadge}>Multi select <X size={14} /></div>
              <div className={styles.actionBadge}>Multi action bar <X size={14} /></div>
            </div>
            <button className={styles.bulkActionButton}>Bulk action</button>
          </div>
        </div>

        {/* Right Side: Detail View */}
        <div className={styles.sidebarDetail}>
          <div className={styles.sidebarHeader}>
            <div className={styles.sidebarAvatar}>{selectedCandidate.name.charAt(0)}</div>
            <div>
              <div className={styles.sidebarName}>{selectedCandidate.name}</div>
              <div className={styles.sidebarTitle}>{selectedCandidate.title}</div>
            </div>
            <button className={styles.optionsButton} style={{ marginLeft: 'auto' }}><MoreVertical size={18} /></button>
          </div>

          <div>
            <div className={styles.sidebarName} style={{fontSize: '1.1rem'}}>{selectedCandidate.name}</div>
            <div className={styles.sidebarTitle}>{selectedCandidate.title}</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className={styles.chartTitle} style={{fontSize: '1rem', marginBottom: '1rem'}}>Skill</div>
            <RadarChart data={selectedCandidate.radar} size={160} />
          </div>

          <div className={styles.skillsContainer}>
            <div className={styles.skillsLabel}>Key Skills</div>
            <div className={styles.skillsTags}>
              {selectedCandidate.skills.map((skill, idx) => (
                <span key={idx} className={`${styles.skillTag} ${idx === 1 ? styles.green : ''}`} style={{ fontSize: '0.8rem', padding: '0.2rem 0.5rem' }}>{skill}</span>
              ))}
            </div>
          </div>

          <table className={styles.metricsTable}>
            <thead>
              <tr>
                <th>Interview</th>
                <th>1</th>
                <th>W</th>
                <th>A</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>HR Admin</td>
                <td>75</td>
                <td>95</td>
                <td>85</td>
              </tr>
              <tr>
                <td>Alice C.</td>
                <td>75</td>
                <td>95</td>
                <td>85</td>
              </tr>
              <tr>
                <td>Carol E.</td>
                <td>79</td>
                <td>95</td>
                <td>85</td>
              </tr>
            </tbody>
          </table>

          {/* Requested AI Action Button */}
          <button className={styles.aiActionsButton}>
            <Sparkles size={18} />
            AI Actions: Find Similar
          </button>
        </div>

      </div>
    </div>
  );
}
