import React, { useEffect, useState } from 'react';
import { supabase } from '../client';
import CreatorCard from '../components/CreatorCard';
import { Link } from 'react-router-dom';

const ShowCreators = () => {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCreators = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('creators')
        .select('*')
        .order('id', { ascending: true });
      if (error) {
        setCreators([]);
      } else {
        setCreators(data);
      }
      setLoading(false);
    };
    fetchCreators();
  }, []);

  return (
    <main className="container">
      <header style={{ textAlign: 'center', marginTop: '5rem',marginBottom: '2rem' }}>
        <h1>CREATORVERSE</h1>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          
          <Link to="/add" role="button">Add a Creator</Link>
        </div>
      </header>
      {loading ? (
        <p aria-busy="true">Loading creators...</p>
      ) : creators.length === 0 ? (
        <p>No creators found. Add your first creator!</p>
      ) : (
        <div className="grid">
          {creators.map((creator) => (
            <Link key={creator.id} to={`/creators/${creator.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <CreatorCard {...creator} />
            </Link>
          ))}
        </div>
      )}
    </main>
  );
};

export default ShowCreators;
