import PropTypes from 'prop-types';

const Dashboard = ({ usageMinutes, dailyLimitMinutes, points, dailyPoints, usagePercentage }) => {
  return (
    <section>
      <h1>NIRTHU</h1>
      <p>Current Session: {usageMinutes} / {dailyLimitMinutes} minutes</p>
      <p>Points Remaining: {points} / {dailyPoints}</p>
      <progress max="100" value={usagePercentage} />
    </section>
  );
};

Dashboard.propTypes = {
  usageMinutes: PropTypes.number.isRequired,
  dailyLimitMinutes: PropTypes.number.isRequired,
  points: PropTypes.number.isRequired,
  dailyPoints: PropTypes.number.isRequired,
  usagePercentage: PropTypes.number.isRequired
};

export default Dashboard;
