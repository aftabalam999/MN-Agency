/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState, useCallback } from 'react';
import api from '../../services/api';
import Card from '../../components/Card';
import Button from '../../components/Button';
import ImageUploader from '../../components/ImageUploader';
import { toast } from 'react-hot-toast';

const MeetupsAdmin = () => {
  const [meetups, setMeetups] = useState([]);
  const [formData, setFormData] = useState({ 
    title: '', 
    image: '', 
    description: '', 
    date: '', 
    section: '' 
  });
  const [editingId, setEditingId] = useState(null);
  const [pageSections, setPageSections] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [meetupsRes, settingsRes] = await Promise.all([
        api.get('/meetups'),
        api.get('/settings')
      ]);
      setMeetups(Array.isArray(meetupsRes.data) ? meetupsRes.data : []);
      if (settingsRes.data && settingsRes.data.meetup_sections) {
        setPageSections(Array.isArray(settingsRes.data.meetup_sections) ? settingsRes.data.meetup_sections : []);
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Manual validation to bypass browser bubbles and provide custom feedback
    if (!formData.section) {
      toast.error('Please assign this meetup to a Page Section Title');
      return;
    }

    try {
      if (!formData.title || !formData.date || !formData.section) {
        toast.error('Please provide a Title, Date, and Page Section');
        return;
      }

      const payload = {
        title: (formData.title || '').trim(),
        image: formData.image || '',
        description: formData.description || 'No description provided',
        date: formData.date || '',
        section: (formData.section || '').trim()
      };

      if (editingId) {
        await api.put(`/meetups/${editingId}`, payload);
        toast.success('Meetup updated successfully');
      } else {
        await api.post('/meetups', payload);
        toast.success('Meetup scheduled successfully');
      }
      
      // Reset form and refresh with a small delay to ensure DB consistency
      setFormData({ title: '', image: '', description: '', date: '', section: '' });
      setEditingId(null);
      setTimeout(() => {
        fetchData();
      }, 500);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleSectionsSubmit = async () => {
    try {
      await api.post('/settings', { key: 'meetup_sections', value: pageSections });
      toast.success('Page sections saved successfully');
      fetchData(); // Refresh to ensure everything is in sync
    } catch (err) {
      toast.error('Failed to save sections');
    }
  };

  const addSection = () => {
    setPageSections([...pageSections, { pill: '', title: '', subtext: '', image: '' }]);
  };

  const removeSection = (index) => {
    const newSections = pageSections.filter((_, i) => i !== index);
    setPageSections(newSections);
  };

  const updateSection = (index, field, value) => {
    const newSections = [...pageSections];
    newSections[index] = { ...newSections[index], [field]: value };
    setPageSections(newSections);
  };

  const handleEdit = (meetup) => {
    // Explicitly populate every field to handle legacy data with missing values
    setFormData({
      title: meetup.title || '',
      image: meetup.image || '',
      description: meetup.description || '',
      date: meetup.date || '',
      section: meetup.section || ''
    });
    setEditingId(meetup._id);
    
    // Smooth scroll to the form
    const formElement = document.getElementById('meetup-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this meetup?')) {
      try {
        await api.delete(`/meetups/${id}`);
        toast.success('Meetup deleted');
        fetchData();
      } catch (err) {
        toast.error('Delete failed');
      }
    }
  };

  if (loading) return <div className="p-8 animate-pulse text-primary font-bold">Loading Management Console...</div>;

  return (
    <div className="space-y-12 pb-24">
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-3xl font-black text-text-primary tracking-tight">Meetups CMS</h1>
          <p className="text-text-secondary text-sm">Manage your page titles, sections, and events.</p>
        </div>
        <Button onClick={handleSectionsSubmit} className="shadow-lg shadow-primary/20">Save All Page Sections</Button>
      </div>

      {/* STEP 1: SECTION BUILDER */}
      <div className="space-y-6">
        <div className="flex justify-between items-end px-2">
          <div>
            <h2 className="text-2xl font-black text-text-primary tracking-tight">Step 1: Page Section Builder</h2>
            <p className="text-text-secondary text-sm">Create the titles and headers for your meetups page.</p>
          </div>
          <button onClick={addSection} className="bg-primary/10 text-primary px-4 py-2 rounded-xl font-bold hover:bg-primary/20 transition-colors">
            + Add New Section
          </button>
        </div>
        
        <div className="grid grid-cols-1 gap-6">
          {pageSections.length === 0 && (
            <div className="text-center py-12 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 text-gray-400 font-medium">
              No sections created yet. Click "+ Add New Section" to start.
            </div>
          )}
          {(pageSections || []).map((section, index) => {
            if (!section) return null;
            return (
            <Card key={index} className="relative group border-2 border-transparent hover:border-primary/20 transition-all overflow-visible">
              <button 
                onClick={() => removeSection(index)}
                className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center hover:scale-110 z-10"
              >
                ×
              </button>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest">Pill Text</label>
                      <input 
                        className="w-full border-gray-200 border p-3 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                        value={section.pill} 
                        onChange={e => updateSection(index, 'pill', e.target.value)}
                        placeholder="e.g. EVENTS"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest">Section Title</label>
                      <input 
                        className="w-full border-gray-200 border p-3 rounded-xl font-bold focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                        value={section.title} 
                        onChange={e => updateSection(index, 'title', e.target.value)}
                        placeholder="e.g. Tikko Meetup"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest">Description / Subtext</label>
                    <textarea 
                      className="w-full border-gray-200 border p-3 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                      rows="2"
                      value={section.subtext} 
                      onChange={e => updateSection(index, 'subtext', e.target.value)}
                      placeholder="Write a catchy subtext for this section..."
                    />
                  </div>
                </div>
                <div className="lg:col-span-1">
                  <label className="block text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest text-center">Section Header Image</label>
                  <ImageUploader 
                    value={section.image || ''} 
                    onChange={url => updateSection(index, 'image', url)} 
                    placeholder="Add header picture"
                  />
                </div>
              </div>
            </Card>
            );
          })}
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* STEP 2: MEETUP FORM */}
      <div id="meetup-form" className={`transition-all duration-500 ${editingId ? 'scale-[1.02]' : ''}`}>
        <Card className={`${editingId ? 'ring-4 ring-primary/20 border-primary shadow-2xl shadow-primary/10' : ''}`}>
          <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
            <h3 className="text-2xl font-black text-text-primary tracking-tight">
              Step 2: {editingId ? 'Edit Existing Meetup' : 'Schedule New Event'}
            </h3>
            {editingId && (
              <span className="bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest animate-pulse">
                Editing Mode
              </span>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
              <label className="block text-sm font-black text-primary mb-2 uppercase tracking-wide">
                Assign to Section Title
              </label>
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <select 
                  className="flex-grow border-2 border-white p-4 rounded-xl font-bold bg-white shadow-sm outline-none focus:border-primary transition-all text-lg"
                  value={formData.section}
                  onChange={e => setFormData({...formData, section: e.target.value})}
                >
                  <option value="">-- Choose which Title this belongs to --</option>
                  {(pageSections || []).filter(s => s && s.title).map((s, i) => (
                    <option key={i} value={s.title}>{s.title}</option>
                  ))}
                </select>
                {formData.section ? (
                  <div className="bg-green-500 text-white px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap shadow-lg shadow-green-500/20">
                    ✓ Assigned to: {formData.section}
                  </div>
                ) : (
                  <div className="bg-red-50 text-red-500 px-4 py-2 rounded-xl font-bold text-xs border border-red-100 animate-bounce">
                    Selection Required!
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-black uppercase text-gray-400 mb-1">Meetup Title</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Community Lunch" 
                    required 
                    value={formData.title} 
                    onChange={e => setFormData({...formData, title: e.target.value})} 
                    className="w-full border-gray-200 border p-4 rounded-xl font-bold focus:ring-2 focus:ring-primary/20 outline-none" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase text-gray-400 mb-1">Event Date (Select from Calendar)</label>
                  <input 
                    type="date" 
                    required 
                    value={formData.date} 
                    onChange={e => setFormData({...formData, date: e.target.value})} 
                    className="w-full border-gray-200 border p-4 rounded-xl font-bold focus:ring-2 focus:ring-primary/20 outline-none" 
                  />
                  <p className="text-[10px] text-primary font-bold mt-1 uppercase">Click the icon to open calendar</p>
                </div>
              </div>
              <div>
                <label className="block text-xs font-black uppercase text-gray-400 mb-1">Meetup Card Picture</label>
                <ImageUploader 
                  value={formData.image} 
                  onChange={(url) => setFormData({...formData, image: url})} 
                  placeholder="Upload Card Picture" 
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-gray-400 mb-1">Full Event Details</label>
              <textarea 
                placeholder="What is this meetup about? Mention location, time, etc." 
                rows="4" 
                required 
                value={formData.description} 
                onChange={e => setFormData({...formData, description: e.target.value})} 
                className="w-full border-gray-200 border p-4 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none"
              ></textarea>
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="submit" className={`flex-grow h-16 text-lg shadow-xl ${editingId ? '!bg-secondary shadow-secondary/20' : 'shadow-primary/20'}`}>
                {editingId ? 'Save Changes to Meetup' : 'Schedule This Meetup'}
              </Button>
              {editingId && (
                <button 
                  type="button"
                  onClick={() => { setEditingId(null); setFormData({ title: '', image: '', description: '', date: '', section: '' }); }}
                  className="bg-gray-100 text-gray-500 px-8 rounded-2xl font-bold hover:bg-gray-200 transition-all"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </Card>
      </div>

      {/* MEETUPS LIST */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black text-text-primary tracking-tight px-2">Manage Scheduled Meetups</h2>
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100 text-[10px] font-black uppercase text-gray-400 tracking-widest">
                <th className="p-6">Title</th>
                <th className="p-6">Assigned Under</th>
                <th className="p-6">Date</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {meetups.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-20 text-center text-gray-300 font-medium italic">No meetups scheduled yet.</td>
                </tr>
              )}
              {(meetups || []).map(meetup => {
                if (!meetup) return null;
                return (
                <tr key={meetup._id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="p-6">
                    <div className="font-bold text-text-primary group-hover:text-primary transition-colors">{meetup.title}</div>
                  </td>
                  <td className="p-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${meetup.section ? 'bg-primary/10 text-primary' : 'bg-red-50 text-red-400'}`}>
                      {meetup.section || 'NOT ASSIGNED'}
                    </span>
                  </td>
                  <td className="p-6 text-sm font-medium text-text-secondary">{meetup.date}</td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEdit(meetup)} className="w-10 h-10 rounded-full bg-primary/5 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                      </button>
                      <button onClick={() => handleDelete(meetup._id)} className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MeetupsAdmin;
