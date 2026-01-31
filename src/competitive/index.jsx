import { CompetitiveProvider, useCompetitive } from './context/CompetitiveContext.jsx';
import ProblemList from './components/ProblemList.jsx';
import AnalyticsSection from './components/AnalyticsSection.jsx';
import { CompetitiveSummaryCard, ConsistencyCard } from './components/DashboardWidgets.jsx';
import Toast from './components/Toast.jsx';
import './styles.css';

const DashboardContent = () => {
    const { notification, hideToast } = useCompetitive();
    return (
        <div className="cp-container">
            <Toast
                message={notification.message}
                visible={notification.visible}
                onClose={hideToast}
            />
            <header style={{ marginBottom: '2rem' }}>
                <h1 className="cp-heading" style={{ fontSize: '2rem' }}>Competitive Dashboard</h1>
                <p className="cp-text-sub">Track your progress and master algorithms.</p>
            </header>

            <div className="cp-grid">
                {/* Main Content Area */}
                <div>
                    {/* Summary Widgets Row */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                        <CompetitiveSummaryCard />
                        <ConsistencyCard />
                    </div>

                    {/* Problem List */}
                    <ProblemList />
                </div>

                {/* Sidebar / Analytics Area */}
                <div>
                    <AnalyticsSection />
                </div>
            </div>
        </div>
    );
};

const CompetitiveModule = () => {
    return (
        <CompetitiveProvider>
            <DashboardContent />
        </CompetitiveProvider>
    );
};

export default CompetitiveModule;
