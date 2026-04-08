import Button from '../components/Button';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="ui-section flex flex-col items-center text-center justify-center min-h-[70vh] py-20">
      <h1 className="text-5xl md:text-7xl font-extrabold text-text-primary mb-6 tracking-tight leading-tight">
        Next-Gen Talent <span className="text-primary">Agency</span>
      </h1>
      <p className="text-lg md:text-2xl text-text-secondary max-w-3xl mb-10 leading-relaxed">
        Empowering creators and hosts around the world. Expand your reach, monetize your passion, and join the leading live streaming community.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/hosts">
          <Button variant="primary" className="w-full sm:w-auto">View Popular Hosts</Button>
        </Link>
        <Link to="/contact">
          <Button variant="outline" className="w-full sm:w-auto">Become a Host</Button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
