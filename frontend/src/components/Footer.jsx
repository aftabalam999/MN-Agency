const Footer = () => {
  return (
    <footer className="bg-text-primary text-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">MN Agency</h3>
          {/* Brand/Content specific block */}
        </div>
        <div>
          {/* Navigation/Quick Links List */}
        </div>
        <div>
          {/* Direct Support/Contact Box */}
        </div>
      </div>
      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-text-secondary">
        &copy; {new Date().getFullYear()} MN Agency. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
