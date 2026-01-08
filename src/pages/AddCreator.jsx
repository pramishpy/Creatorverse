import React, { useState } from 'react';
import { supabase } from '../client';
import { useNavigate } from 'react-router-dom';

const AddCreator = () => {
  const [form, setForm] = useState({ 
    name: '', 
    description: '', 
    imageURL: '', 
    youtube: '', 
    twitter: '', 
    instagram: '' 
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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
    const { error } = await supabase.from('creators').insert([form]);
    setLoading(false);
    if (error) {
      alert('Error adding creator: ' + error.message);
    } else {
      setForm({ 
        name: '', 
        description: '', 
        imageURL: '', 
        youtube: '', 
        twitter: '', 
        instagram: '' 
      });
      window.location.href = '/'; // Reload to show new creator
    }
  };

  return (
    <main className="container">
      <article>
        <header>
          <h2>Add a New Creator</h2>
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
              <input name="youtube" type="text" value={form.youtube} onChange={handleChange} placeholder="The creator's YouTube handle (without the @)" />
            </label>
            
            <label>
              Twitter
              <input name="twitter" type="text" value={form.twitter} onChange={handleChange} placeholder="The creator's Twitter handle (without the @)" />
            </label>
            
            <label>
              Instagram
              <input name="instagram" type="text" value={form.instagram} onChange={handleChange} placeholder="The creator's Instagram handle (without the @)" />
            </label>
          </fieldset>
          
          <button type="submit" disabled={loading} aria-busy={loading}>
            {loading ? 'Adding...' : 'Add Creator'}
          </button>
        </form>
      </article>
    </main>
  );
};

export default AddCreator;
