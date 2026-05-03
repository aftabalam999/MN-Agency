import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

const CustomPage = () => {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const { data } = await api.get(`/pages/slug/${slug}`);
        setPage(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPage();
  }, [slug]);

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-primary">Loading...</div>;
  if (!page) return <div className="min-h-screen flex items-center justify-center font-bold text-red-500 text-2xl tracking-tighter uppercase">404 - Page Not Found</div>;

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <h1 className="text-5xl md:text-7xl font-black text-text-primary mb-12 tracking-tighter leading-none">{page.title}</h1>
        <div 
          className="prose prose-xl max-w-none text-text-secondary leading-relaxed"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </div>
    </div>
  );
};

export default CustomPage;
