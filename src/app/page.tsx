import styles from './page.module.css';
import { Briefcase, Users, UserPlus, Clock, ArrowUpRight, ArrowDownRight, MoreHorizontal } from 'lucide-react';

export default function Dashboard() {
  const metrics = [
    { title: 'Total Active Jobs', value: '24', trend: '+12%', isUp: true, icon: Briefcase },
    { title: 'New Candidates', value: '142', trend: '+8%', isUp: true, icon: Users },
    { title: 'Interviews Scheduled', value: '18', trend: '-2%', isUp: false, icon: Clock },
    { title: 'Avg Time-to-Hire', value: '18d', trend: '-4d', isUp: true, icon: UserPlus },
  ];

  const activities = [
    { text: 'Sarah Connor applied for Senior React Developer', time: '10 mins ago', icon: UserPlus },
    { text: 'Interview scheduled with John Smith', time: '1 hour ago', icon: Clock },
    { text: 'New job posting: Product Designer', time: '3 hours ago', icon: Briefcase },
    { text: 'Alex Johnson moved to Offer stage', time: '5 hours ago', icon: Users },
  ];

  return (
    <div className="animate-fade-in">
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Welcome back, Alex</h1>
          <p className={styles.date}>Here's what's happening with your recruitment pipeline today.</p>
        </div>
        <button className="btn-primary">Create New Job</button>
      </header>

      <section className={styles.metricsGrid}>
        {metrics.map((metric, i) => (
          <div key={i} className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <span>{metric.title}</span>
              <metric.icon size={18} />
            </div>
            <div className={styles.metricValue}>{metric.value}</div>
            <div className={`${styles.metricTrend} ${metric.isUp ? styles.trendUp : styles.trendDown}`}>
              {metric.isUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
              <span>{metric.trend} from last month</span>
            </div>
          </div>
        ))}
      </section>

      <div className={styles.contentGrid}>
        <section className={styles.section}>
          <div className={styles.sectionTitle}>
            <h3>Pipeline Overview</h3>
            <button className="btn-icon"><MoreHorizontal size={20} /></button>
          </div>
          {/* Placeholder for a chart component */}
          <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
            <div style={{ flex: 1, background: 'var(--accent-primary)', height: '100%', borderRadius: '4px 4px 0 0', opacity: 0.8 }}></div>
            <div style={{ flex: 1, background: 'var(--accent-primary)', height: '70%', borderRadius: '4px 4px 0 0', opacity: 0.6 }}></div>
            <div style={{ flex: 1, background: 'var(--accent-primary)', height: '40%', borderRadius: '4px 4px 0 0', opacity: 0.4 }}></div>
            <div style={{ flex: 1, background: 'var(--success)', height: '20%', borderRadius: '4px 4px 0 0', opacity: 0.8 }}></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <span style={{ flex: 1, textAlign: 'center' }}>Applied</span>
            <span style={{ flex: 1, textAlign: 'center' }}>Screening</span>
            <span style={{ flex: 1, textAlign: 'center' }}>Interview</span>
            <span style={{ flex: 1, textAlign: 'center' }}>Hired</span>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionTitle}>
            <h3>Recent Activity</h3>
            <span className="badge badge-success">Live</span>
          </div>
          <div className={styles.activityList}>
            {activities.map((activity, i) => (
              <div key={i} className={styles.activityItem}>
                <div className={styles.activityIcon}>
                  <activity.icon size={16} />
                </div>
                <div className={styles.activityContent}>
                  <p className={styles.activityText}>{activity.text}</p>
                  <span className={styles.activityTime}>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
