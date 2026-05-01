import styles from './jobs.module.css';
import { MapPin, Briefcase, Clock, Plus } from 'lucide-react';

export default function Jobs() {
  const stages = [
    { id: 'draft', name: 'Draft/Internal', count: 2 },
    { id: 'open', name: 'Open Requisitions', count: 5 },
    { id: 'interviewing', name: 'Interviewing', count: 3 },
    { id: 'offered', name: 'Offer Stage', count: 1 },
  ];

  const jobs = [
    { id: 1, title: 'Senior Frontend Developer', stage: 'open', location: 'Remote', type: 'Full-time', candidates: 45, daysOpen: 12 },
    { id: 2, title: 'Product Manager', stage: 'interviewing', location: 'New York', type: 'Full-time', candidates: 128, daysOpen: 24 },
    { id: 3, title: 'DevOps Engineer', stage: 'open', location: 'Remote', type: 'Contract', candidates: 12, daysOpen: 3 },
    { id: 4, title: 'UX Designer', stage: 'draft', location: 'London', type: 'Full-time', candidates: 0, daysOpen: 0 },
    { id: 5, title: 'Marketing Director', stage: 'offered', location: 'San Francisco', type: 'Full-time', candidates: 84, daysOpen: 45 },
  ];

  return (
    <div className="animate-fade-in">
      <header className={styles.header}>
        <h1 className={styles.title}>Jobs Pipeline</h1>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={18} /> New Job
        </button>
      </header>

      <div className={styles.kanbanBoard}>
        {stages.map(stage => (
          <div key={stage.id} className={styles.column}>
            <div className={styles.columnHeader}>
              <span>{stage.name}</span>
              <span className={styles.columnCount}>{jobs.filter(j => j.stage === stage.id).length}</span>
            </div>
            
            <div className={styles.columnContent}>
              {jobs.filter(j => j.stage === stage.id).map(job => (
                <div key={job.id} className={styles.jobCard}>
                  <h4 className={styles.jobTitle}>{job.title}</h4>
                  
                  <div className={styles.jobMeta}>
                    <MapPin size={14} /> {job.location}
                  </div>
                  <div className={styles.jobMeta}>
                    <Briefcase size={14} /> {job.type}
                  </div>
                  
                  <div className={styles.jobFooter}>
                    <div className="badge badge-success" style={{ fontSize: '0.65rem' }}>
                      {job.candidates} Candidates
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <Clock size={12} style={{ display: 'inline', marginBottom: '-2px' }}/> {job.daysOpen}d
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
