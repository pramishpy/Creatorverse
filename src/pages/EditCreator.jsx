import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';

const EditCreator = () => {
  const { id } = useParams();
  const [form, setForm] = useState({ 
    name: '', 
    description: '', 
    imageURL: '', 
    youtube: '', 
    twitter: '', 
    instagram: '' 
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCreator = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('creators').select('*').eq('id', id).single();
      if (!error && data) setForm(data);
      setLoading(false);
    };
    fetchCreator();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate at least one social media link
    if (!form.youtube && !form.twitter && !form.instagram) {
      alert('Please provide at least one social media link (YouTube, Twitter, or Instagram)');
      return;
    }
    
    setLoading(true);
    const { id: _, ...updateData } = form;
    const { error } = await supabase.from('creators').update(updateData).eq('id', id);
    setLoading(false);
    
    if (error) {
      alert('Error updating creator: ' + error.message);
      return;
    }
    
    navigate(`/creators/${id}`);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this creator?')) {
      setLoading(true);
      await supabase.from('creators').delete().eq('id', id);
      setLoading(false);
      navigate('/');
    }
  };

  if (loading) return <main className="container"><p aria-busy="true">Loading...</p></main>;

  return (
    <main className="container">
      <article>
        <header>
          <h2>Edit Creator</h2>
        </header>
        <form onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" type="text" value={form.name} onChange={handleChange} required placeholder="Enter creator name" />
          </label>
          
          <label>
            Image
            <input name="imageURL" type="url" value={form.imageURL} onChange={handleChange} required placeholder="http://..." />
            <small>Provide a link to an image of your creator. Be sure to include the http://</small>
          </label>
          
          <label>
            Description
            <textarea name="description" value={form.description} onChange={handleChange} required placeholder="Who are they? What makes them interesting?" rows="4" />
            <small>Provide a description of the creator. Who are they? What makes them interesting?</small>
          </label>
          
          <fieldset>
            <legend>Social Media Links</legend>
            <small>Provide at least one of the creator's social media links.</small>
            
            <label>
              YouTube
              <input name="youtube" type="text" value={form.youtube || ''} onChange={handleChange} placeholder="The creator's YouTube handle (without the @)" />
            </label>
            
            <label>
              Twitter
              <input name="twitter" type="text" value={form.twitter || ''} onChange={handleChange} placeholder="The creator's Twitter handle (without the @)" />
            </label>
            
            <label>
              Instagram
              <input name="instagram" type="text" value={form.instagram || ''} onChange={handleChange} placeholder="The creator's Instagram handle (without the @)" />
            </label>
          </fieldset>
          
          <div className="grid">
            <button type="submit" disabled={loading} aria-busy={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
            <button type="button" onClick={handleDelete} className="secondary" disabled={loading}>
              Delete Creator
            </button>
          </div>
        </form>
      </article>
    </main>
  );
};

export default EditCreator;
