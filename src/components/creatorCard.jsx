import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

const CreatorCard = ({ id, name, description, imageURL, youtube, twitter, instagram }) => {
  return (
    <article className="creator-card-horizontal">
      <div className="card-image-container">
        {imageURL && (
          <img
            src={imageURL}
            alt={name}
            className="card-image"
          />
        )}
        <div className="card-icons">
          <Link 
            to={`/creators/${id}`} 
            className="icon-button"
            title="View Creator"
          >
            <i className="fa-solid fa-circle-info" aria-hidden="true"></i>
          </Link>
          <Link 
            to={`/creators/${id}/edit`} 
            className="icon-button"
            title="Edit Creator"
          >
            <i className="fa-solid fa-pen" aria-hidden="true"></i>
          </Link>
        </div>
      </div>
      <div className="card-content">
        <header>
          <h3>{name}</h3>
        </header>
        <p className="card-description">{description}</p>
        <footer style={{ display: 'flex', gap: '12px', justifyContent: 'center', alignItems: 'center', fontSize: '28px' }}>
        {youtube && (
          <a 
            href={`https://www.youtube.com/@${youtube}`} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ textDecoration: 'none', color: '#FF0000' }}
            title="YouTube"
          >
            <i className="fa-brands fa-youtube" aria-hidden="true"></i>
          </a>
        )}
        {twitter && (
          <a 
            href={`https://twitter.com/${twitter}`} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ textDecoration: 'none', color: '#1DA1F2' }}
            title="Twitter"
          >
            <i className="fa-brands fa-twitter" aria-hidden="true"></i>
          </a>
        )}
        {instagram && (
          <a 
            href={`https://www.instagram.com/${instagram}`} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ textDecoration: 'none', color: '#E4405F' }}
            title="Instagram"
          >
            <i className="fa-brands fa-instagram" aria-hidden="true"></i>
          </a>
        )}
      </footer>
      </div>
    </article>
  );
};

CreatorCard.propTypes = {
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  imageURL: PropTypes.string,
  youtube: PropTypes.string,
  twitter: PropTypes.string,
  instagram: PropTypes.string,
};

export default CreatorCard;
