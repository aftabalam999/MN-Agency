import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { PageHero, Band, LoadingGrid, btnMain } from '../components/ui';

// Pages made in Admin → Pages, shown at /p/<slug>.
const CustomPage = () => {
  const { slug } = useParams();
  const [state, setState] = useState({ slug: null, page: null });

  useEffect(() => {
    let live = true;
    api.get(`/pages/slug/${slug}`)
      .then(({ data }) => live && setState({ slug, page: data }))
      .catch(() => live && setState({ slug, page: null }));
    return () => { live = false; };
  }, [slug]);

  if (state.slug !== slug) return <Band><LoadingGrid count={1} className="" h="h-96" /></Band>;

  const { page } = state;
  if (!page || page.isVisible === false) {
    return (
      <PageHero pill="404" title="Page not found" subtitle="This page does not exist or has been hidden.">
        <Link to="/" className={`${btnMain} mt-8`}>Back to home</Link>
      </PageHero>
    );
  }

  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <PageHero title={page.title} />
      <Band>
        <div className="mn-prose max-w-3xl" dangerouslySetInnerHTML={{ __html: page.content }} />
      </Band>
    </div>
  );
};

export default CustomPage;
