import { useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const ImageUploader = ({ value, onChange, placeholder = "Image URL" }) => {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    try {
      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onChange(data.url);
      toast.success('Image uploaded successfully');
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Failed to upload image');
    }
    setUploading(false);
  };

  return (
    <div className="flex gap-2 w-full">
      <input 
        type="text" 
        placeholder={placeholder} 
        required 
        value={value} 
        onChange={e => onChange(e.target.value)} 
        className="border p-3 rounded-lg flex-1 min-w-0" 
      />
      <div className="relative border p-3 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer flex items-center justify-center min-w-[120px] transition-colors">
        {uploading ? (
          <span className="text-sm font-semibold text-gray-500">Uploading...</span>
        ) : (
          <span className="text-sm font-semibold text-primary">Upload File</span>
        )}
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          disabled={uploading}
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full disabled:cursor-not-allowed"
        />
      </div>
    </div>
  );
};

export default ImageUploader;
