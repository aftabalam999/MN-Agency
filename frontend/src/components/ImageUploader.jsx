import { useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

const ImageUploader = ({ value, onChange, placeholder = "Image URL", required = true, id }) => {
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
        id={id}
        placeholder={placeholder} 
        required={required}
        value={value || ''} 
        onChange={e => onChange(e.target.value)} 
        className="adm-input flex-1 min-w-0" 
      />
      <div className="relative flex min-w-[120px] cursor-pointer items-center justify-center rounded-xl border-2 border-mnline bg-mnlav px-3 transition-colors hover:border-mnviolet">
        {uploading ? (
          <span className="text-sm font-semibold text-gray-500">Uploading...</span>
        ) : (
          <span className="text-sm font-bold text-mnviolet">Upload</span>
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
