import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import CreatorCard from '../components/CreatorCard';

const ViewCreator = () => {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCreator = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('creators').select('*').eq('id', id).single();
      if (!error) setCreator(data);
      setLoading(false);
    };
    fetchCreator();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this creator?')) {
      const { error } = await supabase.from('creators').delete().eq('id', id);
      if (!error) {
        navigate('/');
      } else {
        alert('Error deleting creator: ' + error.message);
      }
    }
  };

  if (loading) return <main className="container"><p aria-busy="true">Loading...</p></main>;
  if (!creator) return <main className="container"><p>Creator not found.</p></main>;

  return (
    <main className="container" style={{ marginTop: '2rem' }}>
      <div className="ViewCreator">
        <section className="creator-image">
          {creator.imageURL && (
            <img src={creator.imageURL} alt={creator.name} />
          )}
        </section>
        
        <section className="creator-content">
          <div className="creator-info">
            <h2>{creator.name}</h2>
            <p>{creator.description}</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {creator.youtube && (
                <a 
                  href={`https://www.youtube.com/@${creator.youtube}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-button"
                >
                  <i className="fa-brands fa-youtube" aria-hidden="true"></i>
                  @{creator.youtube}
                </a>
              )}
              {creator.twitter && (
                <a 
                  href={`https://twitter.com/${creator.twitter}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-button"
                >
                  <i className="fa-brands fa-twitter" aria-hidden="true"></i>
                  @{creator.twitter}
                </a>
              )}
              {creator.instagram && (
                <a 
                  href={`https://www.instagram.com/${creator.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-button"
                >
                  <i className="fa-brands fa-instagram" aria-hidden="true"></i>
                  @{creator.instagram}
                </a>
              )}
            </div>
          </div>
          
          <div className="modify-creator">
            <Link to={`/creators/${id}/edit`}>
              <button>Edit</button>
            </Link>
            <button className="delete-button" onClick={handleDelete}>Delete</button>
            <Link to="/">
              <button className="secondary">Back</button>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ViewCreator;
