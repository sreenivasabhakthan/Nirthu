import { useEffect } from 'react';
import PropTypes from 'prop-types';

const InterventionController = ({ grayscaleAndMuteActive, lockActive }) => {
  useEffect(() => {
    const mediaElements = document.querySelectorAll('video, audio');
    mediaElements.forEach((element) => {
      element.muted = grayscaleAndMuteActive;
    });
  }, [grayscaleAndMuteActive]);

  useEffect(() => {
    document.body.style.filter = grayscaleAndMuteActive ? 'grayscale(100%)' : 'none';

    return () => {
      document.body.style.filter = 'none';
    };
  }, [grayscaleAndMuteActive]);

  useEffect(() => {
    document.body.style.overflow = lockActive ? 'hidden' : 'auto';

    const preventScroll = (event) => {
      if (lockActive) {
        event.preventDefault();
      }
    };

    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
    };
  }, [lockActive]);

  if (!grayscaleAndMuteActive && !lockActive) {
    return null;
  }

  return (
    <div className="overlay" role="status" aria-live="polite">
      <h2>Intervention Active</h2>
      {grayscaleAndMuteActive && <p>Grayscale + media mute is active after 30 minutes.</p>}
      {lockActive && <p>App locked due to daily limit or zero points.</p>}
    </div>
  );
};

InterventionController.propTypes = {
  grayscaleAndMuteActive: PropTypes.bool.isRequired,
  lockActive: PropTypes.bool.isRequired
};

export default InterventionController;
