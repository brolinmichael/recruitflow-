import styles from './reports.module.css';
import { Download, Calendar } from 'lucide-react';

export default function Reports() {
  const hiringVelocity = [
    { month: 'Jan', value: 45 },
    { month: 'Feb', value: 60 },
    { month: 'Mar', value: 35 },
    { month: 'Apr', value: 80 },
    { month: 'May', value: 55 },
    { month: 'Jun', value: 90 },
  ];

  return (
    <div className="animate-fade-in">
      <header className={styles.header}>
        <h1 className={styles.title}>Analytics & Reports</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-icon" style={{ padding: '0.5rem 1rem', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <Calendar size={16} /> Last 6 Months
          </button>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Download size={18} /> Export
          </button>
        </div>
      </header>

      <div className={styles.reportGrid}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Hiring Velocity (Hires per Month)</h3>
          </div>
          <div>
            <div className={styles.barChart}>
              {hiringVelocity.map((data, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div className={styles.bar} style={{ height: `${data.value}%` }} data-value={data.value}></div>
                  <div className={styles.barLabel}>{data.month}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Source of Hire</h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', flexGrow: 1 }}>
            <div className={styles.pieChart}></div>
            <div className={styles.legend}>
              <div className={styles.legendItem}>
                <div className={styles.dot} style={{ background: 'var(--accent-primary)' }}></div>
                LinkedIn (45%)
              </div>
              <div className={styles.legendItem}>
                <div className={styles.dot} style={{ background: 'var(--success)' }}></div>
                Direct (30%)
              </div>
              <div className={styles.legendItem}>
                <div className={styles.dot} style={{ background: 'var(--warning)' }}></div>
                Referral (15%)
              </div>
              <div className={styles.legendItem}>
                <div className={styles.dot} style={{ background: 'var(--danger)' }}></div>
                Agency (10%)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
