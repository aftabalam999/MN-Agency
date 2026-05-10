import { useEffect, useState } from 'react';
import api from '../../services/api';
import Card from '../../components/Card';
import Button from '../../components/Button';
import ImageUploader from '../../components/ImageUploader';
import { toast } from 'react-hot-toast';

const SettingsAdmin = () => {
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

  if (loading) return <div className="p-8">Loading settings...</div>;

  return (
    <div className="space-y-12 pb-20">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-black text-text-primary">Website Customization</h1>
      </div>

      {/* Global Settings */}
      <Card>
        <h3 className="text-xl font-bold mb-6 border-b pb-2 text-primary">Global Brand Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold mb-1">Agency Name (Primary)</label>
            <input 
              className="w-full border p-3 rounded-lg" 
              value={settings.global?.name1 || ''} 
              onChange={e => handleChange('global', 'name1', e.target.value)}
              placeholder="e.g. MN"
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Agency Name (Secondary)</label>
            <input 
              className="w-full border p-3 rounded-lg" 
              value={settings.global?.name2 || ''} 
              onChange={e => handleChange('global', 'name2', e.target.value)}
              placeholder="e.g. Agency"
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">WhatsApp Number</label>
            <input 
              className="w-full border p-3 rounded-lg" 
              value={settings.global?.whatsapp || ''} 
              onChange={e => handleChange('global', 'whatsapp', e.target.value)}
              placeholder="e.g. 1234567890"
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Contact Email</label>
            <input 
              className="w-full border p-3 rounded-lg" 
              value={settings.global?.email || ''} 
              onChange={e => handleChange('global', 'email', e.target.value)}
              placeholder="contact@agency.com"
            />
          </div>
        </div>
        <div className="mt-6">
          <Button onClick={() => handleUpdate('global', settings.global)}>Save Global Settings</Button>
        </div>
      </Card>

      {/* Hero Section */}
      <Card>
        <h3 className="text-xl font-bold mb-6 border-b pb-2 text-primary">Hero Section</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-1">Pill Text (Top Small Text)</label>
            <input 
              className="w-full border p-3 rounded-lg" 
              value={settings.hero?.pill || ''} 
              onChange={e => handleChange('hero', 'pill', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Title (supports HTML tags)</label>
            <textarea 
              className="w-full border p-3 rounded-lg" 
              rows="2"
              value={settings.hero?.title || ''} 
              onChange={e => handleChange('hero', 'title', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Subtitle</label>
            <textarea 
              className="w-full border p-3 rounded-lg" 
              rows="2"
              value={settings.hero?.subtitle || ''} 
              onChange={e => handleChange('hero', 'subtitle', e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-1">CTA Button Text</label>
              <input className="w-full border p-3 rounded-lg" value={settings.hero?.ctaText || ''} onChange={e => handleChange('hero', 'ctaText', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Watch Demo Link</label>
              <input className="w-full border p-3 rounded-lg" value={settings.hero?.watchDemoUrl || ''} onChange={e => handleChange('hero', 'watchDemoUrl', e.target.value)} />
            </div>
          </div>
          <ImageUploader 
            value={settings.hero?.image || ''} 
            onChange={url => handleChange('hero', 'image', url)} 
            placeholder="Hero Image URL" 
          />
          
          <div className="border-t pt-4">
            <h4 className="font-bold mb-4">Floating Cards</h4>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase">Card 1 (Top Right)</label>
                <input placeholder="Value (e.g. 5k+)" className="w-full border p-2 rounded" value={settings.hero?.card1Value || ''} onChange={e => handleChange('hero', 'card1Value', e.target.value)} />
                <input placeholder="Label (e.g. Active Hosts)" className="w-full border p-2 rounded" value={settings.hero?.card1Label || ''} onChange={e => handleChange('hero', 'card1Label', e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase">Card 2 (Middle Left)</label>
                <input placeholder="Value (e.g. $25k)" className="w-full border p-2 rounded" value={settings.hero?.card2Value || ''} onChange={e => handleChange('hero', 'card2Value', e.target.value)} />
                <input placeholder="Label (e.g. Monthly Earnings)" className="w-full border p-2 rounded" value={settings.hero?.card2Label || ''} onChange={e => handleChange('hero', 'card2Label', e.target.value)} />
              </div>
            </div>
          </div>
          <Button onClick={() => handleUpdate('hero', settings.hero)}>Save Hero Section</Button>
        </div>
      </Card>

      {/* Logo Cloud */}
      <Card>
        <h3 className="text-xl font-bold mb-6 border-b pb-2 text-primary">Logo Cloud (Partners)</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-1">Partner Names (comma separated)</label>
            <textarea 
              className="w-full border p-3 rounded-lg" 
              rows="2"
              value={settings.logos?.list?.join(', ') || ''} 
              onChange={e => handleChange('logos', 'list', e.target.value.split(',').map(s => s.trim()))}
            />
          </div>
          <Button onClick={() => handleUpdate('logos', settings.logos)}>Save Logos</Button>
        </div>
      </Card>

      {/* Benefits Section */}
      <Card>
        <h3 className="text-xl font-bold mb-6 border-b pb-2 text-primary">Benefits Section</h3>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-1">Pill Text</label>
              <input className="w-full border p-3 rounded-lg" value={settings.benefits?.pill || ''} onChange={e => handleChange('benefits', 'pill', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Section Title (HTML)</label>
              <input className="w-full border p-3 rounded-lg" value={settings.benefits?.title || ''} onChange={e => handleChange('benefits', 'title', e.target.value)} />
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <ImageUploader 
                key={i}
                value={settings.benefits?.[`image${i}`] || ''} 
                onChange={url => handleChange('benefits', `image${i}`, url)} 
                placeholder={`Image ${i}`} 
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[0, 1, 2, 3].map(i => (
              <div key={i} className="p-4 border rounded-xl bg-gray-50">
                <h4 className="font-bold mb-2">Benefit {i + 1}</h4>
                <input 
                  placeholder="Title"
                  className="w-full border p-2 rounded mb-2" 
                  value={settings.benefits?.items?.[i]?.title || ''} 
                  onChange={e => {
                    const newItems = [...(settings.benefits?.items || [])];
                    newItems[i] = { ...newItems[i], title: e.target.value };
                    handleChange('benefits', 'items', newItems);
                  }}
                />
                <textarea 
                  placeholder="Description"
                  className="w-full border p-2 rounded" 
                  value={settings.benefits?.items?.[i]?.desc || ''} 
                  onChange={e => {
                    const newItems = [...(settings.benefits?.items || [])];
                    newItems[i] = { ...newItems[i], desc: e.target.value };
                    handleChange('benefits', 'items', newItems);
                  }}
                />
              </div>
            ))}
          </div>
          <Button onClick={() => handleUpdate('benefits', settings.benefits)}>Save Benefits</Button>
        </div>
      </Card>

      {/* Popular Section */}
      <Card>
        <h3 className="text-xl font-bold mb-6 border-b pb-2 text-primary">Popular/Courses Section</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-1">Pill Text</label>
              <input className="w-full border p-3 rounded-lg" value={settings.courses?.pill || ''} onChange={e => handleChange('courses', 'pill', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Title (HTML)</label>
              <input className="w-full border p-3 rounded-lg" value={settings.courses?.title || ''} onChange={e => handleChange('courses', 'title', e.target.value)} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Subtitle</label>
            <textarea className="w-full border p-3 rounded-lg" rows="2" value={settings.courses?.subtitle || ''} onChange={e => handleChange('courses', 'subtitle', e.target.value)} />
          </div>

          <div className="space-y-6 pt-4 border-t">
            <h4 className="font-bold text-gray-700 text-sm uppercase">Course Cards (Max 3)</h4>
            <div className="grid grid-cols-1 gap-6">
              {[0, 1, 2].map(i => (
                <div key={i} className="p-4 border rounded-xl bg-gray-50 space-y-4">
                  <div className="flex justify-between items-center border-b pb-2">
                    <h5 className="font-bold text-primary">Card {i + 1}</h5>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase text-gray-500">Course Title</label>
                      <input 
                        placeholder="e.g. Web Design & Development" 
                        className="w-full border p-2 rounded mt-1" 
                        value={settings.courses?.items?.[i]?.title || ''} 
                        onChange={e => {
                          const newItems = [...(settings.courses?.items || [])];
                          newItems[i] = { ...newItems[i], title: e.target.value };
                          handleChange('courses', 'items', newItems);
                        }} 
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase text-gray-500">Category</label>
                      <input 
                        placeholder="e.g. Coding" 
                        className="w-full border p-2 rounded mt-1" 
                        value={settings.courses?.items?.[i]?.category || ''} 
                        onChange={e => {
                          const newItems = [...(settings.courses?.items || [])];
                          newItems[i] = { ...newItems[i], category: e.target.value };
                          handleChange('courses', 'items', newItems);
                        }} 
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase text-gray-500">Earning Potential</label>
                      <input 
                        placeholder="e.g. $563.00" 
                        className="w-full border p-2 rounded mt-1" 
                        value={settings.courses?.items?.[i]?.price || ''} 
                        onChange={e => {
                          const newItems = [...(settings.courses?.items || [])];
                          newItems[i] = { ...newItems[i], price: e.target.value };
                          handleChange('courses', 'items', newItems);
                        }} 
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase text-gray-500">Active Hosts</label>
                      <input 
                        placeholder="e.g. 12.5k" 
                        className="w-full border p-2 rounded mt-1" 
                        value={settings.courses?.items?.[i]?.students || ''} 
                        onChange={e => {
                          const newItems = [...(settings.courses?.items || [])];
                          newItems[i] = { ...newItems[i], students: e.target.value };
                          handleChange('courses', 'items', newItems);
                        }} 
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase text-gray-500">Category Type</label>
                      <input 
                        placeholder="e.g. John Doe" 
                        className="w-full border p-2 rounded mt-1" 
                        value={settings.courses?.items?.[i]?.instructor || ''} 
                        onChange={e => {
                          const newItems = [...(settings.courses?.items || [])];
                          newItems[i] = { ...newItems[i], instructor: e.target.value };
                          handleChange('courses', 'items', newItems);
                        }} 
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase text-gray-500">Course Preview Image</label>
                      <ImageUploader 
                        value={settings.courses?.items?.[i]?.image || ''} 
                        onChange={url => {
                          const newItems = [...(settings.courses?.items || [])];
                          newItems[i] = { ...newItems[i], image: url };
                          handleChange('courses', 'items', newItems);
                        }} 
                        placeholder="Course Image URL" 
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase text-gray-500">Instructor Avatar</label>
                      <ImageUploader 
                        value={settings.courses?.items?.[i]?.instructorImage || ''} 
                        onChange={url => {
                          const newItems = [...(settings.courses?.items || [])];
                          newItems[i] = { ...newItems[i], instructorImage: url };
                          handleChange('courses', 'items', newItems);
                        }} 
                        placeholder="Instructor Image URL" 
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Button onClick={() => handleUpdate('courses', settings.courses)}>Save Courses Section</Button>
        </div>
      </Card>

      {/* CTA Section */}
      <Card>
        <h3 className="text-xl font-bold mb-6 border-b pb-2 text-primary">CTA Section (Join)</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-1">Title (HTML)</label>
              <textarea className="w-full border p-3 rounded-lg" rows="2" value={settings.cta?.title || ''} onChange={e => handleChange('cta', 'title', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Subtitle</label>
              <textarea className="w-full border p-3 rounded-lg" rows="2" value={settings.cta?.subtitle || ''} onChange={e => handleChange('cta', 'subtitle', e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-1">Button Text</label>
              <input className="w-full border p-3 rounded-lg" value={settings.cta?.btnText || ''} onChange={e => handleChange('cta', 'btnText', e.target.value)} />
            </div>
            <ImageUploader value={settings.cta?.image || ''} onChange={url => handleChange('cta', 'image', url)} placeholder="User Image" />
          </div>
          <Button onClick={() => handleUpdate('cta', settings.cta)}>Save CTA Section</Button>
        </div>
      </Card>

      {/* Testimonials */}
      <Card>
        <h3 className="text-xl font-bold mb-6 border-b pb-2 text-primary">Testimonials</h3>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-1">Pill Text</label>
              <input className="w-full border p-3 rounded-lg" value={settings.testimonials?.pill || ''} onChange={e => handleChange('testimonials', 'pill', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Section Title (HTML)</label>
              <input className="w-full border p-3 rounded-lg" value={settings.testimonials?.title || ''} onChange={e => handleChange('testimonials', 'title', e.target.value)} />
            </div>
          </div>
          <div className="space-y-4">
            {[0, 1, 2].map(i => (
              <div key={i} className="p-4 border rounded-xl bg-gray-50 space-y-3">
                <h4 className="font-bold">Testimonial {i + 1}</h4>
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="Name" className="w-full border p-2 rounded" value={settings.testimonials?.items?.[i]?.name || ''} onChange={e => {
                    const newItems = [...(settings.testimonials?.items || [])];
                    newItems[i] = { ...newItems[i], name: e.target.value };
                    handleChange('testimonials', 'items', newItems);
                  }} />
                  <input placeholder="Role" className="w-full border p-2 rounded" value={settings.testimonials?.items?.[i]?.role || ''} onChange={e => {
                    const newItems = [...(settings.testimonials?.items || [])];
                    newItems[i] = { ...newItems[i], role: e.target.value };
                    handleChange('testimonials', 'items', newItems);
                  }} />
                </div>
                <textarea placeholder="Comment" className="w-full border p-2 rounded" rows="2" value={settings.testimonials?.items?.[i]?.comment || ''} onChange={e => {
                  const newItems = [...(settings.testimonials?.items || [])];
                  newItems[i] = { ...newItems[i], comment: e.target.value };
                  handleChange('testimonials', 'items', newItems);
                }} />
              </div>
            ))}
          </div>
          <Button onClick={() => handleUpdate('testimonials', settings.testimonials)}>Save Testimonials</Button>
        </div>
      </Card>

      {/* Meetups Page Header */}
      <Card>
        <h3 className="text-xl font-bold mb-6 border-b pb-2 text-primary">Meetups Page Header</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-1">Pill Text</label>
              <input className="w-full border p-3 rounded-lg" value={settings.meetups?.pill || ''} onChange={e => handleChange('meetups', 'pill', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Section Title</label>
              <input className="w-full border p-3 rounded-lg" value={settings.meetups?.title || ''} onChange={e => handleChange('meetups', 'title', e.target.value)} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Subtitle</label>
            <textarea className="w-full border p-3 rounded-lg" rows="2" value={settings.meetups?.subtext || ''} onChange={e => handleChange('meetups', 'subtext', e.target.value)} />
          </div>
          <Button onClick={() => handleUpdate('meetups', settings.meetups)}>Save Meetups Header</Button>
        </div>
      </Card>

      {/* Footer Section */}
      <Card>
        <h3 className="text-xl font-bold mb-6 border-b pb-2 text-primary">Footer Section</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-1">About Text (Footer)</label>
            <textarea 
              className="w-full border p-3 rounded-lg" 
              rows="4"
              value={settings.footer?.about || ''} 
              onChange={e => handleChange('footer', 'about', e.target.value)}
            />
          </div>
          <Button onClick={() => handleUpdate('footer', settings.footer)}>Save Footer</Button>
        </div>
      </Card>
    </div>
  );
};

export default SettingsAdmin;
