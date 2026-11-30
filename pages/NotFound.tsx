import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => (
  <section className="pt-40 pb-32 bg-slate-50">
    <div className="container mx-auto px-6 text-center max-w-2xl">
      <p className="text-mh-green font-bold tracking-wider uppercase mb-4">404</p>
      <h1 className="text-4xl md:text-5xl font-extrabold text-mh-dark mb-6">Page not found</h1>
      <p className="text-lg text-slate-600 mb-10">
        The page you were looking for has moved or no longer exists.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/" className="px-8 py-4 bg-mh-green text-mh-dark rounded-full font-bold">Back to home</Link>
        <Link to="/machinery" className="px-8 py-4 bg-white border border-slate-200 text-mh-dark rounded-full font-bold">View machinery</Link>
      </div>
    </div>
  </section>
);

export default NotFoundPage;
