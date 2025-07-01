import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHome, 
  faEnvelope, 
  faPaperPlane,
  faEllipsisV,
  faTimes
} from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faGithub, faGitlab } from '@fortawesome/free-brands-svg-icons';
import { faCode } from '@fortawesome/free-solid-svg-icons';
import './sidebar.css';

function Sidebar() {
  const [width, setWidth] = useState(200);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleResize = (e) => {
    const newWidth = e.clientX;
    if (newWidth > 120 && newWidth < 300) {
      setWidth(newWidth);
    }
  };

  const startResize = (e) => {
    document.addEventListener('mousemove', handleResize);
    document.addEventListener('mouseup', () => {
      document.removeEventListener('mousemove', handleResize);
    }, { once: true });
  };

  const handleExpand = () => setIsCollapsed(false);
  const handleMinimize = () => setIsCollapsed(true);

  return (
    <div 
      className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}
      style={{ width: isCollapsed ? '50px' : `${width}px` }}
    >
      <div className="sidebar-controls">
        {isCollapsed ? (
          <button onClick={handleExpand}>
            <FontAwesomeIcon icon={faEllipsisV} />
          </button>
        ) : (
          <button onClick={handleMinimize}>
            <FontAwesomeIcon icon={faTimes} />
          </button>
        )}
      </div>

      <div className="sidebar-content">
        <div className="nav-links">
          <Link to="/" className="nav-item">
            <FontAwesomeIcon icon={faHome} />
            <span>Home</span>
          </Link>
          <Link to="/about" className="nav-item">
            <FontAwesomeIcon icon={faCode} className="content-icon" />
            <span>About</span>
          </Link>
        </div>

        <div className="contact-email">
          <FontAwesomeIcon icon={faEnvelope} />
          <span>bezawitalemetsubneh@gmail.com</span>
        </div>

        <div className="social-links">
          <a href="https://www.linkedin.com/in/bezawit-etsubneh-3168aa301/" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faGithub} />
          </a>
          <a href="https://gitlab.com/dashboard/projects" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faGitlab} />
          </a>
        </div>
      </div>

      {!isCollapsed && (
        <div 
          className="sidebar-resizer" 
          onMouseDown={startResize}
        />
      )}
    </div>
  );
}

export default Sidebar;