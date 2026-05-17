import { useEffect, useState } from 'react';
import api from '../../services/api';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { toast } from 'react-hot-toast';

const CareerAdmin = () => {
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await api.get('/settings');
        setSettings(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleUpdate = async (key, value) => {
    try {
      await api.post('/settings', { key, value });
      toast.success(`${key} updated successfully`);
    } catch (error) {
      console.error(error);
      toast.error(`Failed to update ${key}`);
    }
  };

  const handleChange = (section, field, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleAddPerk = () => {
    const currentPerks = settings.career?.perks || [];
    handleChange('career', 'perks', [...currentPerks, { icon: '', title: '', desc: '' }]);
  };

  const handleRemovePerk = (index) => {
    const currentPerks = settings.career?.perks || [];
    handleChange('career', 'perks', currentPerks.filter((_, i) => i !== index));
  };

  const handleAddJob = () => {
    const currentJobs = settings.career?.jobs || [];
    handleChange('career', 'jobs', [...currentJobs, { title: '', department: '', location: '', type: '', description: '' }]);
  };

  const handleRemoveJob = (index) => {
    const currentJobs = settings.career?.jobs || [];
    handleChange('career', 'jobs', currentJobs.filter((_, i) => i !== index));
  };

  if (loading) return <div className="p-8">Loading settings...</div>;

  const perksArray = settings.career?.perks || [];
  const jobsArray = settings.career?.jobs || [];

  return (
    <div className="space-y-12 pb-20">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-black text-text-primary">Career Customization</h1>
      </div>

      {/* Career Page Customization */}
      <Card>
        <h3 className="text-xl font-bold mb-6 border-b pb-2 text-primary">Career Page Configuration</h3>
        
        {/* Career Hero */}
        <div className="space-y-4 mb-8">
          <h4 className="font-bold text-gray-700">Hero Section</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-1">Pill Text</label>
              <input className="w-full border p-3 rounded-lg" value={settings.career?.hero?.pill || ''} onChange={e => handleChange('career', 'hero', { ...settings.career?.hero, pill: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Title (HTML)</label>
              <input className="w-full border p-3 rounded-lg" value={settings.career?.hero?.title || ''} onChange={e => handleChange('career', 'hero', { ...settings.career?.hero, title: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Subtitle</label>
            <textarea className="w-full border p-3 rounded-lg" rows="2" value={settings.career?.hero?.subtitle || ''} onChange={e => handleChange('career', 'hero', { ...settings.career?.hero, subtitle: e.target.value })} />
          </div>
        </div>

        {/* Perks */}
        <div className="space-y-4 mb-8 border-t pt-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-gray-700">Perks Section</h4>
            <Button onClick={handleAddPerk} className="text-sm px-4 py-2 bg-green-500 hover:bg-green-600 text-white">+ Add Perk</Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-bold mb-1">Pill Text</label>
              <input className="w-full border p-3 rounded-lg" value={settings.career?.perksHeader?.pill || ''} onChange={e => handleChange('career', 'perksHeader', { ...settings.career?.perksHeader, pill: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Title</label>
              <input className="w-full border p-3 rounded-lg" value={settings.career?.perksHeader?.title || ''} onChange={e => handleChange('career', 'perksHeader', { ...settings.career?.perksHeader, title: e.target.value })} />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {perksArray.map((perk, i) => (
              <div key={i} className="p-4 border rounded-xl bg-gray-50 relative">
                <div className="flex justify-between items-center mb-2">
                  <h5 className="font-bold">Perk {i + 1}</h5>
                  <button onClick={() => handleRemovePerk(i)} className="text-red-500 text-sm font-bold hover:underline">Remove</button>
                </div>
                <input placeholder="Emoji/Icon (e.g. 🌍)" className="w-full border p-2 rounded mb-2" value={perk.icon || ''} onChange={e => {
                  const newPerks = [...perksArray];
                  newPerks[i] = { ...newPerks[i], icon: e.target.value };
                  handleChange('career', 'perks', newPerks);
                }} />
                <input placeholder="Title" className="w-full border p-2 rounded mb-2" value={perk.title || ''} onChange={e => {
                  const newPerks = [...perksArray];
                  newPerks[i] = { ...newPerks[i], title: e.target.value };
                  handleChange('career', 'perks', newPerks);
                }} />
                <textarea placeholder="Description" className="w-full border p-2 rounded" value={perk.desc || ''} onChange={e => {
                  const newPerks = [...perksArray];
                  newPerks[i] = { ...newPerks[i], desc: e.target.value };
                  handleChange('career', 'perks', newPerks);
                }} />
              </div>
            ))}
          </div>
        </div>

        {/* Jobs List */}
        <div className="space-y-4 border-t pt-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-gray-700">Open Positions Section</h4>
            <Button onClick={handleAddJob} className="text-sm px-4 py-2 bg-green-500 hover:bg-green-600 text-white">+ Add Job</Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-bold mb-1">Pill Text</label>
              <input className="w-full border p-3 rounded-lg" value={settings.career?.jobsHeader?.pill || ''} onChange={e => handleChange('career', 'jobsHeader', { ...settings.career?.jobsHeader, pill: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Title</label>
              <input className="w-full border p-3 rounded-lg" value={settings.career?.jobsHeader?.title || ''} onChange={e => handleChange('career', 'jobsHeader', { ...settings.career?.jobsHeader, title: e.target.value })} />
            </div>
          </div>

          <div className="space-y-4">
            {jobsArray.map((job, i) => (
              <div key={i} className="p-4 border rounded-xl bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-4 relative">
                <div className="col-span-full flex justify-between items-center">
                  <span className="font-bold">Job {i + 1}</span>
                  <button onClick={() => handleRemoveJob(i)} className="text-red-500 text-sm font-bold hover:underline">Remove Job</button>
                </div>
                <input placeholder="Job Title" className="w-full border p-2 rounded" value={job.title || ''} onChange={e => {
                  const newJobs = [...jobsArray];
                  newJobs[i] = { ...newJobs[i], title: e.target.value };
                  handleChange('career', 'jobs', newJobs);
                }} />
                <input placeholder="Department" className="w-full border p-2 rounded" value={job.department || ''} onChange={e => {
                  const newJobs = [...jobsArray];
                  newJobs[i] = { ...newJobs[i], department: e.target.value };
                  handleChange('career', 'jobs', newJobs);
                }} />
                <input placeholder="Location" className="w-full border p-2 rounded" value={job.location || ''} onChange={e => {
                  const newJobs = [...jobsArray];
                  newJobs[i] = { ...newJobs[i], location: e.target.value };
                  handleChange('career', 'jobs', newJobs);
                }} />
                <input placeholder="Type (Full-Time, Contract...)" className="w-full border p-2 rounded" value={job.type || ''} onChange={e => {
                  const newJobs = [...jobsArray];
                  newJobs[i] = { ...newJobs[i], type: e.target.value };
                  handleChange('career', 'jobs', newJobs);
                }} />
                <textarea placeholder="Job Description" className="w-full border p-2 rounded col-span-full" value={job.description || ''} onChange={e => {
                  const newJobs = [...jobsArray];
                  newJobs[i] = { ...newJobs[i], description: e.target.value };
                  handleChange('career', 'jobs', newJobs);
                }} />
              </div>
            ))}
          </div>
          
          <Button className="mt-6" onClick={() => handleUpdate('career', settings.career)}>Save Career Settings</Button>
        </div>
      </Card>
    </div>
  );
};

export default CareerAdmin;
